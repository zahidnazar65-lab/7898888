/*
# Add duplicate prevention and improve submit_application RPC

## Changes

### 1. Unique constraints on applications table
- UNIQUE constraint on `mobile_number` — prevents duplicate applications with the same registered mobile number
- UNIQUE constraint on `wallet_number` — prevents duplicate applications with the same wallet number
- The wallet constraint is partial (WHERE wallet_number != '') to allow empty legacy rows

### 2. submit_application RPC — updated with duplicate detection
- Before inserting, checks if mobile_number or wallet_number already exist
- Raises a custom exception with code 45001 and message "یہ اکاؤنٹ پہلے سے رجسٹرڈ ہے۔"
- The frontend detects this specific error and displays the Urdu message
- Still returns the full inserted row on success

## Security
- No changes to existing RLS policies or grants
- RPC remains SECURITY DEFINER, granted to anon + authenticated
*/

-- Add unique constraints
CREATE UNIQUE INDEX IF NOT EXISTS applications_mobile_number_unique
  ON applications (mobile_number);

CREATE UNIQUE INDEX IF NOT EXISTS applications_wallet_number_unique
  ON applications (wallet_number)
  WHERE wallet_number != '';

-- ============================================================
-- submit_application RPC — updated with duplicate detection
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
  existing_mobile int;
  existing_wallet int;
BEGIN
  SELECT COUNT(*) INTO existing_mobile
  FROM applications
  WHERE mobile_number = p_mobile_number;

  SELECT COUNT(*) INTO existing_wallet
  FROM applications
  WHERE wallet_number = p_wallet_number AND p_wallet_number != '';

  IF existing_mobile > 0 OR existing_wallet > 0 THEN
    RAISE EXCEPTION 'یہ اکاؤنٹ پہلے سے رجسٹرڈ ہے۔'
      USING ERRCODE = '45001';
  END IF;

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
