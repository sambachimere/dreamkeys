DROP FUNCTION IF EXISTS public.get_user_gains;

CREATE OR REPLACE FUNCTION public.get_user_gains(
	  p_user_id uuid
)
RETURNS TABLE (
      date TIMESTAMP, 
      amount FLOAT,
      status TEXT,
      type TEXT,
      sender UUID,
      note TEXT
)
AS $get_user_gains$
BEGIN
    RETURN QUERY (
        SELECT 
            DATE_TRUNC('day', payments."date"::TIMESTAMP), 
            payments.amount, 
            payments.status,
            payments.type,
            payments.sender,
            payments.note
        FROM payments
        WHERE payments.receiver = p_user_id
        ORDER BY DATE_TRUNC('day', payments."date"::TIMESTAMP) DESC
    );
END;
$get_user_gains$ LANGUAGE plpgsql SECURITY DEFINER;