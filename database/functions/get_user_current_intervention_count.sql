DROP FUNCTION IF EXISTS public.get_user_current_intervention_count;

CREATE OR REPLACE FUNCTION public.get_user_current_intervention_count(
	  p_user_id uuid
)
RETURNS INTEGER
AS $get_user_current_intervention_count$
BEGIN
    RETURN (
        SELECT
            COUNT(interventions.intervention_id)
        FROM
            interventions
        INNER JOIN properties
            ON properties.property_id = interventions.property_id
            AND properties.owner_id = p_user_id
        WHERE
            COALESCE(
                (
                    interventions.quotation_status = TRUE
                    AND interventions.quotation_owner_validation IS NULL
                )
                OR (
                    interventions.intervention_bill_status = TRUE
                    AND interventions.intervention_bill_owner_validation IS NULL
                )
                , FALSE
            ) = TRUE
    );
END;
$get_user_current_intervention_count$ LANGUAGE plpgsql SECURITY DEFINER;
