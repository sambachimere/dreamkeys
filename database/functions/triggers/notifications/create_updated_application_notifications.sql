DROP FUNCTION IF EXISTS public.create_updated_application_notifications;

CREATE OR REPLACE FUNCTION create_updated_application_notifications()
RETURNS trigger LANGUAGE plpgsql AS $create_updated_application_notifications$
DECLARE
  v_property_id int;
  v_owner_id uuid;
  v_tenant_id uuid;
  v_tenant_file_id int;
  v_application_status text;
  v_rental_start_date timestamp with time zone;
BEGIN
  IF (NEW.status = OLD.status) THEN
    RETURN NEW;
  END IF;

  -- Fetch relevant details from the related tables
  SELECT
      properties.property_id,
      owner.profile_id,
      tenant.profile_id,
      tenant_files.tenant_file_id
  INTO
      v_property_id,
      v_owner_id,
      v_tenant_id,
      v_tenant_file_id
  FROM applications
  INNER JOIN properties
    ON applications.property_id = properties.property_id
  INNER JOIN profiles as owner
    ON properties.owner_id = owner.profile_id
  INNER JOIN tenant_files
    ON applications.tenant_file_id = tenant_files.tenant_file_id
  INNER JOIN profiles as tenant
    ON tenant_files.user_id = tenant.profile_id
  WHERE applications.application_id = NEW.application_id;

  v_application_status := NEW.status;
  v_rental_start_date := NEW.rental_start_date;

  IF (
    v_application_status = 'REFUSED'
    OR v_application_status = 'VALIDATED'
    OR v_application_status = 'CONFIRMED'
    OR v_application_status = 'CANCELED'
  ) THEN
    -- SEND NOTIFICATION TO TENANT
    INSERT INTO notifications(
        profile_id,
        application_id,
        property_id,
        tenant_file_id,
        redirection_url,
        notification_type,
        title,
        content
    ) VALUES (
        v_tenant_id,
        NEW.application_id,
        v_property_id,
        v_tenant_file_id,
        '/user/tenant/applications',
        'application_tenant_update',
        CASE
          WHEN v_application_status = 'REFUSED' THEN 'Candidature refusée'
          WHEN v_application_status = 'VALIDATED' THEN 'Candidature approuvée'
          WHEN v_application_status = 'CONFIRMED' THEN 'Candidature complétée'
          WHEN v_application_status = 'CANCELED' THEN 'Candidature annulée'
          ELSE NULL
        END,
        CASE
          WHEN v_application_status = 'REFUSED' THEN 'Votre candidature a été refusée.'
          WHEN v_application_status = 'VALIDATED' THEN 'Votre candidature a été approuvée et en attente de votre signature.'
          WHEN v_application_status = 'CONFIRMED' THEN 'Félicitation ! Votre candidature a été confirmée.'
          WHEN v_application_status = 'CANCELED' THEN 'Votre candidature a été annulée.'
          ELSE NULL
        END
    );
  END IF;

  IF (v_application_status = 'CONFIRMED') THEN
    -- SEND NOTIFICATION TO OWNER
    INSERT INTO notifications(
        profile_id,
        application_id,
        property_id,
        tenant_file_id,
        redirection_url,
        notification_type,
        title,
        content
    ) VALUES (
        v_owner_id,
        NEW.application_id,
        v_property_id,
        v_tenant_file_id,
        CONCAT('/user/owner/tenant-search/', v_property_id),
        'application_owner_update',
        'Nouvelle candidature confirmée',
        CONCAT('Une candidature a été confirmée pour votre propriété. Le locataire emménagera le', to_char(v_rental_start_date, 'DD/MM/YYYY'))
    );
  END IF;

  RETURN NEW;
END;
$create_updated_application_notifications$;

-- Create trigger to call the function after an update on applications table
DROP TRIGGER IF EXISTS create_updated_application_notifications_trigger ON applications;

CREATE TRIGGER create_updated_application_notifications_trigger
AFTER UPDATE ON applications
FOR EACH ROW
EXECUTE FUNCTION create_updated_application_notifications();