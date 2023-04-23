DROP FUNCTION IF EXISTS public.get_user_properties_payments_by_month;

CREATE OR REPLACE FUNCTION public.get_user_properties_payments_by_month(
	  p_user_id uuid
	, p_month TIMESTAMP
)
RETURNS TABLE (
      total_amount FLOAT
    , "date" TIMESTAMP
    , payment_type TEXT
)
AS $get_user_properties_payments_by_month$
BEGIN
    RETURN QUERY (
        SELECT
              sum(amount) AS total_amount
            , date_trunc('month', payments."date"::TIMESTAMP) AS date
            , payments."type" AS payment_type
        FROM
            payments
        INNER JOIN properties
            ON properties.property_id = payments.property_id
        INNER JOIN profiles
            ON profiles.profile_id = properties.owner_id
            AND profile_id = p_user_id
        WHERE
            date_trunc('month', payments."date"::TIMESTAMP) = date_trunc('month', p_month::TIMESTAMP)
        GROUP BY
              payments.property_id
            , payments."date"
            , payments."type"
        );
END;
$get_user_properties_payments_by_month$ LANGUAGE plpgsql SECURITY DEFINER;