DROP FUNCTION IF EXISTS public.get_user_monthly_profit_by_property;

CREATE OR REPLACE FUNCTION public.get_user_monthly_profit_by_property(
	  p_user_id uuid
	, p_month TIMESTAMP
    , p_property_id INT
)
RETURNS TABLE (
      date TIMESTAMP
    , profit FLOAT
)
AS $get_user_monthly_profit_by_property$
BEGIN
    RETURN QUERY (
       SELECT
            DATE_TRUNC('month', payments."date"::TIMESTAMP) AS date,
            SUM(
                CASE WHEN payments.receiver = p_user_id
                    THEN payments.amount
                    ELSE -payments.amount
                END
            ) AS profit
        FROM
            payments
        WHERE
            DATE_TRUNC('month', payments."date"::TIMESTAMP) = DATE_TRUNC('month', p_month::TIMESTAMP)
            AND property_id = p_property_id
        GROUP BY
            DATE_TRUNC('month', payments."date"::TIMESTAMP)
    );
END;
$get_user_monthly_profit_by_property$ LANGUAGE plpgsql SECURITY DEFINER;