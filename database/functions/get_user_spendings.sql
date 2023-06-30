DROP FUNCTION IF EXISTS public.get_user_spendings;

CREATE OR REPLACE FUNCTION public.get_user_spendings(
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
AS $get_user_spendings$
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
        WHERE payments.sender = p_user_id
        ORDER BY DATE_TRUNC('day', payments."date"::TIMESTAMP)
    );
END;
$get_user_spendings$ LANGUAGE plpgsql SECURITY DEFINER;
