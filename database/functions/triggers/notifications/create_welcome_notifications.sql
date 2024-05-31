DROP FUNCTION IF EXISTS public.create_welcome_notifications;

CREATE OR REPLACE FUNCTION create_welcome_notifications ()
RETURNS trigger LANGUAGE plpgsql AS $create_welcome_notifications$
BEGIN
  IF (new.type = 'owner') THEN
    INSERT INTO notifications(
        profile_id,
        notification_type,
        title,
        content
    ) VALUES (
        new.profile_id,
        'welcome',
        'Bienvenue',
        'Félicitations, vous êtes maintenant propriétaire sur Dreamkeys'
    );
  ELSEIF (new.type = 'tenant') THEN
    INSERT INTO notifications(
        profile_id,
        notification_type,
        title,
        content
    ) VALUES (
        new.profile_id,
        'welcome',
        'Bienvenue',
        'Félicitations, vous êtes maintenant locataire sur Dreamkeys'
    );
  ELSE
    INSERT INTO notifications(
        profile_id,
        notification_type,
        title,
        content
    ) VALUES (
        new.profile_id,
        'welcome',
        'Bienvenue',
        'Félicitations'
    );
  END IF;
END;
$create_welcome_notifications$;

CREATE TRIGGER create_welcome_notifications_trigger
AFTER INSERT ON profiles FOR EACH ROW
EXECUTE FUNCTION create_welcome_notifications ();
