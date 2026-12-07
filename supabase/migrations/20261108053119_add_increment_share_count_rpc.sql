/*
# Add increment_share_count RPC

Creates a SECURITY DEFINER function to atomically increment the shared_count
column on an application row. This lets the public WhatsApp share button
increment the counter without exposing other columns or rows.
*/

CREATE OR REPLACE FUNCTION increment_share_count(app_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  UPDATE applications SET shared_count = shared_count + 1 WHERE id = app_id;
END;
$$;

REVOKE EXECUTE ON FUNCTION increment_share_count(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION increment_share_count(uuid) TO anon, authenticated;
