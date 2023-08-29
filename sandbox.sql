DROP FUNCTION IF EXISTS public.get_user_monthly_profits_by_period;

CREATE OR REPLACE FUNCTION public.get_user_monthly_profits_by_period(
	  user_id uuid
	, start_date TIMESTAMP
	, end_date TIMESTAMP
)
RETURNS TABLE (
      date TIMESTAMP
    , total_profit FLOAT
)
AS $get_user_monthly_profits_by_period$
BEGIN
    RETURN QUERY (
      SELECT
        DATE_TRUNC('month', payments."date"::TIMESTAMP) AS date,
        SUM(
          CASE WHEN payments.receiver = user_id 
            THEN amount ELSE 0 END) - SUM(CASE WHEN payments.sender = user_id 
            THEN amount ELSE 0 END) AS total_profit
      FROM
        payments
      WHERE
        (payments.receiver = user_id OR payments.sender = user_id)
        AND DATE_TRUNC('month', payments."date"::TIMESTAMP) BETWEEN start_date AND end_date
      GROUP BY
        DATE_TRUNC('month', payments."date"::TIMESTAMP)
      ORDER BY
        date ASC;
    );
END;
$get_user_monthly_profits_by_period$ LANGUAGE plpgsql SECURITY DEFINER;


