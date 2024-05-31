DROP FUNCTION IF EXISTS public.create_owner_new_application_notifications;

CREATE OR REPLACE FUNCTION create_owner_new_application_notifications ()
RETURNS trigger LANGUAGE plpgsql AS $create_owner_new_application_notifications$
DECLARE
  v_application_id int;
  v_property_id int;
  v_owner_id uuid;
  v_tenant_id uuid;
  v_tenant_file_id int;
BEGIN
  -- Fetch relevant details from the related tables
  SELECT
      NEW.application_id,
      properties.property_id,
      owner.profile_id,
      tenant.profile_id,
      tenant_files.tenant_file_id
  INTO
      v_application_id,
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

  -- SEND NOTIFICATION TO TENANT - Application correctly created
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
      v_application_id,
      v_property_id,
      v_tenant_file_id,
      '/user/tenant/applications',
      'application_tenant',
      'Candidature effectué',
      'Votre candidature à bien été prise en compte.'
  );

  -- SEND NOTIFICATION TO OWNER - New application for one of his properties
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
      v_application_id,
      v_property_id,
      v_tenant_file_id,
      CONCAT('/user/owner/tenant-search/', v_property_id),
      'application_owner',
      'Nouvelle candidature',
      'Vous avez reçu une nouvelle candidature'
  );

  RETURN NEW;
END;
$create_owner_new_application_notifications$;

-- Create trigger to call the function after an insert on applications table
DROP TRIGGER IF EXISTS create_owner_new_application_notifications_trigger ON applications;

CREATE TRIGGER create_owner_new_application_notifications_trigger
AFTER INSERT ON applications
FOR EACH ROW
EXECUTE FUNCTION create_owner_new_application_notifications ();