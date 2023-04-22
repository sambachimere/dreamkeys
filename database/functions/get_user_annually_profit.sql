DROP FUNCTION IF EXISTS public.get_user_annually_profit;

CREATE OR REPLACE FUNCTION public.get_user_annually_profit(
	  p_user_id uuid
	, p_year TIMESTAMP
)
RETURNS TABLE (
      date TIMESTAMP
    , profit FLOAT
)
AS $get_user_annually_profit$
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
    DATE_TRUNC('year', payments."date"::TIMESTAMP) = p_year
GROUP BY
    DATE_TRUNC('month', payments."date"::TIMESTAMP)
ORDER BY
    DATE_TRUNC('month', payments."date"::TIMESTAMP)
    );
END;
$get_user_annually_profit$ LANGUAGE plpgsql SECURITY DEFINER;
