DROP FUNCTION IF EXISTS public.get_user_annual_profit_by_datetime;

CREATE OR REPLACE FUNCTION public.get_user_annual_profit_by_datetime(
	  p_user_id uuid
	, p_start_datetime TIMESTAMP
	, p_end_datetime TIMESTAMP
)
RETURNS TABLE (
      month TIMESTAMP
    , total_profit FLOAT
)
AS $get_user_annual_profit_by_datetime$
BEGIN
    RETURN QUERY (
        SELECT
            DATE_TRUNC('year', payments."date"::TIMESTAMP) as "year"
            , SUM(
                CASE WHEN payments.receiver = p_user_id
                    THEN payments.amount
                    ELSE -payments.amount
                END
            ) AS amount
        FROM
            payments
        WHERE
            DATE_TRUNC('year', payments."date"::TIMESTAMP) >= DATE_TRUNC('year', p_start_datetime::TIMESTAMP)
            AND DATE_TRUNC('year', payments."date"::TIMESTAMP) <= DATE_TRUNC('year', p_end_datetime::TIMESTAMP)
        GROUP BY
            DATE_TRUNC('year', payments."date"::TIMESTAMP)
        ORDER BY
            DATE_TRUNC('year', payments."date"::TIMESTAMP)
    );
END;
$get_user_annual_profit_by_datetime$ LANGUAGE plpgsql SECURITY DEFINER;