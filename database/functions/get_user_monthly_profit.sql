DROP FUNCTION IF EXISTS public.get_user_monthly_profit;

CREATE OR REPLACE FUNCTION public.get_user_monthly_profit(
	  p_user_id uuid
	, p_month TIMESTAMP
)
RETURNS TABLE (
      month TIMESTAMP
    , total_profit FLOAT
)
AS $get_user_monthly_profit$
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
        GROUP BY
            DATE_TRUNC('month', payments."date"::TIMESTAMP)
    );
END;
$get_user_monthly_profit$ LANGUAGE plpgsql SECURITY DEFINER;