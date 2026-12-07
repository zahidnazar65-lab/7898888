/*
# Add wallet fields and fix application submission flow

## Changes
1. applications table — new columns: wallet_account_name, wallet_number
2. submit_application RPC (SECURITY DEFINER) — inserts and returns the full row
   (fixes the anon SELECT permission bug that caused .insert().select() to fail)
3. get_application_status RPC — DROP + recreate with wallet fields
*/

-- Add wallet columns
ALTER TABLE applications
  ADD COLUMN IF NOT EXISTS wallet_account_name text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS wallet_number text NOT NULL DEFAULT '';

-- ============================================================
-- submit_application RPC
-- ============================================================
CREATE OR REPLACE FUNCTION submit_application(
  p_full_name text,
  p_mobile_number text,
  p_payment_method text,
  p_wallet_account_name text,
  p_wallet_number text,
  p_scheme_id uuid
)
RETURNS applications
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_row applications;
BEGIN
  INSERT INTO applications (
    full_name,
    mobile_number,
    payment_method,
    wallet_account_name,
    wallet_number,
    scheme_id,
    application_status,
    payment_status,
    shared_count
  ) VALUES (
    p_full_name,
    p_mobile_number,
    p_payment_method,
    p_wallet_account_name,
    p_wallet_number,
    p_scheme_id,
    'submitted',
    'pending',
    0
  )
  RETURNING * INTO new_row;

  RETURN new_row;
END;
$$;

REVOKE EXECUTE ON FUNCTION submit_application(text, text, text, text, text, uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION submit_application(text, text, text, text, text, uuid) TO anon, authenticated;

-- ============================================================
-- get_application_status — DROP then recreate with wallet fields
-- ============================================================
DROP FUNCTION IF EXISTS get_application_status(text);

CREATE OR REPLACE FUNCTION get_application_status(p_mobile text)
RETURNS TABLE (
  id uuid,
  full_name text,
  payment_method text,
  wallet_account_name text,
  wallet_number text,
  application_status text,
  payment_status text,
  created_at timestamptz
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT
    a.id,
    a.full_name,
    a.payment_method,
    a.wallet_account_name,
    a.wallet_number,
    a.application_status,
    a.payment_status,
    a.created_at
  FROM applications a
  WHERE a.mobile_number = p_mobile
  ORDER BY a.created_at DESC
  LIMIT 10;
END;
$$;

REVOKE EXECUTE ON FUNCTION get_application_status(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION get_application_status(text) TO anon, authenticated;
