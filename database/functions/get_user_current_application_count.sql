DROP FUNCTION IF EXISTS public.get_user_current_application_count;

CREATE OR REPLACE FUNCTION public.get_user_current_application_count(
	  p_user_id uuid
)
RETURNS INTEGER
AS $get_user_current_application_count$
BEGIN
    RETURN (
        WITH property_not_yet_validated AS (
            SELECT
                applications.property_id
                , COUNT(applications.property_id) application_count
            FROM
                applications
            INNER JOIN properties
                ON properties.property_id = applications.property_id
            WHERE
                properties.owner_id = '38d256d4-5622-4dc6-ae9c-e9ee802458a0'
                AND applications.status = 'PENDING'
            GROUP BY
                applications.property_id
        )
        SELECT
            SUM(property_not_yet_validated.application_count)
        FROM
            property_not_yet_validated
    );
END;
$get_user_current_application_count$ LANGUAGE plpgsql SECURITY DEFINER;
