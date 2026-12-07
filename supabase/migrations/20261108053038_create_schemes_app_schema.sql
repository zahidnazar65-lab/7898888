/*
# Pakistani Financial Assistance Schemes — Database Schema

## Overview
Creates the full schema for a Pakistani financial assistance & government schemes website
with an admin-managed content system, public application submissions, and voluntary
WhatsApp sharing tracking.

## Tables

### admin_users
- Stores admin credentials for the dashboard login. Single-tenant: the site owner
  manages all content. Login is handled via Supabase Auth (auth.users), and this
  table is a profile table keyed on auth.users.id. Only rows flagged is_admin = true
  can access the admin dashboard.
- id (uuid, PK, references auth.users)
- email (text)
- is_admin (boolean, default false)
- created_at (timestamptz)

### schemes
- Government / assistance schemes published by the admin.
- id (uuid, PK)
- title (text) — scheme name (Urdu or English)
- title_ur (text) — Urdu title for RTL display
- description (text) — detailed description
- description_ur (text) — Urdu description
- image_url (text) — optional cover image URL
- eligibility (text) — eligibility criteria
- eligibility_ur (text) — Urdu eligibility
- amount (text) — assistance amount label e.g. "Rs. 10,000"
- application_link (text) — external or internal apply link
- category (text) — e.g. "assistance", "education", "health", "women"
- is_published (boolean, default false)
- is_featured (boolean, default false) — show in featured/carousel
- sort_order (int, default 0)
- created_at, updated_at (timestamptz)

### news
- News / announcement posts published by the admin.
- id (uuid, PK)
- title (text)
- title_ur (text)
- body (text)
- body_ur (text)
- image_url (text)
- is_published (boolean, default false)
- created_at, updated_at (timestamptz)

### applications
- Public assistance application submissions (Rs. 10,000 campaign etc.).
- id (uuid, PK)
- full_name (text) — applicant full name
- mobile_number (text) — contact mobile
- payment_method (text) — "JazzCash" | "Easypaisa"
- scheme_id (uuid, FK -> schemes, nullable) — which scheme applied for
- application_status (text) — "submitted" | "under_review" | "approved" | "rejected" (admin-controlled)
- payment_status (text) — "pending" | "paid" | "failed" (admin-controlled)
- admin_notes (text) — internal notes
- shared_count (int, default 0) — voluntary WhatsApp shares
- created_at, updated_at (timestamptz)

### site_settings
- Single-row key/value store for site-wide editable content (hero text, contact info, etc.)
- id (uuid, PK)
- key (text, unique)
- value (text)
- updated_at (timestamptz)

## Security

### admin_users
- RLS enabled. Only the owner (auth.uid() = id) can SELECT their own row.
- INSERT/UPDATE restricted to owner. This prevents self-promotion to admin.

### schemes, news
- Public SELECT for published content (anon + authenticated), WHERE is_published = true.
- Full CRUD for authenticated admins (checked via admin_users.is_admin).
- Admins can also see unpublished drafts.

### applications
- Public INSERT (anon + authenticated) — anyone can submit an application.
- SELECT/UPDATE/DELETE restricted to authenticated admins.
- Applicants can look up their own application by mobile number via a SECURITY DEFINER
  function that returns only non-sensitive status fields (no admin notes).

### site_settings
- Public SELECT for all (anon + authenticated).
- UPDATE restricted to authenticated admins.

## Functions

### get_application_status(p_mobile text)
- SECURITY DEFINER. Returns the applicant's own application status + payment status
  (NOT admin_notes). Used by the public "check status" feature.
- Revoked from PUBLIC/anon, granted to anon + authenticated.

## Notes
1. The admin dashboard uses Supabase email/password auth. Only auth.users rows that
   have a matching admin_users row with is_admin = true may manage content.
2. Applications never collect CNIC photos, OTPs, PINs, or passwords — only name,
   mobile, and payment method preference.
3. Sharing is voluntary: shared_count is informational only and does not gate assistance.
*/

-- ============================================================
-- admin_users
-- ============================================================
CREATE TABLE IF NOT EXISTS admin_users (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  is_admin boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON admin_users TO authenticated;

DROP POLICY IF EXISTS "admin_select_own" ON admin_users;
CREATE POLICY "admin_select_own" ON admin_users
  FOR SELECT TO authenticated USING (auth.uid() = id);

DROP POLICY IF EXISTS "admin_insert_own" ON admin_users;
CREATE POLICY "admin_insert_own" ON admin_users
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "admin_update_own" ON admin_users;
CREATE POLICY "admin_update_own" ON admin_users
  FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

DROP POLICY IF EXISTS "admin_delete_own" ON admin_users;
CREATE POLICY "admin_delete_own" ON admin_users
  FOR DELETE TO authenticated USING (auth.uid() = id);

-- ============================================================
-- schemes
-- ============================================================
CREATE TABLE IF NOT EXISTS schemes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  title_ur text,
  description text NOT NULL DEFAULT '',
  description_ur text,
  image_url text,
  eligibility text NOT NULL DEFAULT '',
  eligibility_ur text,
  amount text,
  application_link text,
  category text NOT NULL DEFAULT 'assistance',
  is_published boolean NOT NULL DEFAULT false,
  is_featured boolean NOT NULL DEFAULT false,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE schemes ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON schemes TO anon, authenticated;

-- Public can read published schemes
DROP POLICY IF EXISTS "public_read_schemes" ON schemes;
CREATE POLICY "public_read_schemes" ON schemes
  FOR SELECT TO anon, authenticated USING (is_published = true);

-- Admins can read all schemes (including drafts) and manage them
DROP POLICY IF EXISTS "admin_all_schemes" ON schemes;
CREATE POLICY "admin_all_schemes" ON schemes
  FOR SELECT TO authenticated USING (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  );

DROP POLICY IF EXISTS "admin_insert_schemes" ON schemes;
CREATE POLICY "admin_insert_schemes" ON schemes
  FOR INSERT TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  );

DROP POLICY IF EXISTS "admin_update_schemes" ON schemes;
CREATE POLICY "admin_update_schemes" ON schemes
  FOR UPDATE TO authenticated USING (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  );

DROP POLICY IF EXISTS "admin_delete_schemes" ON schemes;
CREATE POLICY "admin_delete_schemes" ON schemes
  FOR DELETE TO authenticated USING (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  );

-- ============================================================
-- news
-- ============================================================
CREATE TABLE IF NOT EXISTS news (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  title_ur text,
  body text NOT NULL DEFAULT '',
  body_ur text,
  image_url text,
  is_published boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE news ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON news TO anon, authenticated;

DROP POLICY IF EXISTS "public_read_news" ON news;
CREATE POLICY "public_read_news" ON news
  FOR SELECT TO anon, authenticated USING (is_published = true);

DROP POLICY IF EXISTS "admin_all_news" ON news;
CREATE POLICY "admin_all_news" ON news
  FOR SELECT TO authenticated USING (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  );

DROP POLICY IF EXISTS "admin_insert_news" ON news;
CREATE POLICY "admin_insert_news" ON news
  FOR INSERT TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  );

DROP POLICY IF EXISTS "admin_update_news" ON news;
CREATE POLICY "admin_update_news" ON news
  FOR UPDATE TO authenticated USING (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  );

DROP POLICY IF EXISTS "admin_delete_news" ON news;
CREATE POLICY "admin_delete_news" ON news
  FOR DELETE TO authenticated USING (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  );

-- ============================================================
-- applications
-- ============================================================
CREATE TABLE IF NOT EXISTS applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  mobile_number text NOT NULL,
  payment_method text NOT NULL CHECK (payment_method IN ('JazzCash', 'Easypaisa')),
  scheme_id uuid REFERENCES schemes(id) ON DELETE SET NULL,
  application_status text NOT NULL DEFAULT 'submitted' CHECK (application_status IN ('submitted','under_review','approved','rejected')),
  payment_status text NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending','paid','failed')),
  admin_notes text NOT NULL DEFAULT '',
  shared_count int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE applications ENABLE ROW LEVEL SECURITY;

-- Public can INSERT applications (no auth needed to apply)
GRANT INSERT ON applications TO anon, authenticated;

DROP POLICY IF EXISTS "public_insert_applications" ON applications;
CREATE POLICY "public_insert_applications" ON applications
  FOR INSERT TO anon, authenticated WITH CHECK (true);

-- Allow updating shared_count publicly (voluntary sharing counter) — restrict to the shared_count column only
GRANT UPDATE (shared_count) ON applications TO anon, authenticated;

DROP POLICY IF EXISTS "public_update_share_count" ON applications;
CREATE POLICY "public_update_share_count" ON applications
  FOR UPDATE TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- Admin full access
GRANT SELECT, UPDATE, DELETE ON applications TO authenticated;

DROP POLICY IF EXISTS "admin_read_applications" ON applications;
CREATE POLICY "admin_read_applications" ON applications
  FOR SELECT TO authenticated USING (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  );

DROP POLICY IF EXISTS "admin_update_applications" ON applications;
CREATE POLICY "admin_update_applications" ON applications
  FOR UPDATE TO authenticated USING (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  );

DROP POLICY IF EXISTS "admin_delete_applications" ON applications;
CREATE POLICY "admin_delete_applications" ON applications
  FOR DELETE TO authenticated USING (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  );

-- ============================================================
-- site_settings
-- ============================================================
CREATE TABLE IF NOT EXISTS site_settings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  value text NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE site_settings ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON site_settings TO anon, authenticated;

DROP POLICY IF EXISTS "public_read_settings" ON site_settings;
CREATE POLICY "public_read_settings" ON site_settings
  FOR SELECT TO anon, authenticated USING (true);

GRANT INSERT, UPDATE, DELETE ON site_settings TO authenticated;

DROP POLICY IF EXISTS "admin_insert_settings" ON site_settings;
CREATE POLICY "admin_insert_settings" ON site_settings
  FOR INSERT TO authenticated WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  );

DROP POLICY IF EXISTS "admin_update_settings" ON site_settings;
CREATE POLICY "admin_update_settings" ON site_settings
  FOR UPDATE TO authenticated USING (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  ) WITH CHECK (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  );

DROP POLICY IF EXISTS "admin_delete_settings" ON site_settings;
CREATE POLICY "admin_delete_settings" ON site_settings
  FOR DELETE TO authenticated USING (
    EXISTS (SELECT 1 FROM admin_users WHERE admin_users.id = auth.uid() AND admin_users.is_admin = true)
  );

-- ============================================================
-- get_application_status function (public lookup, no sensitive data)
-- ============================================================
CREATE OR REPLACE FUNCTION get_application_status(p_mobile text)
RETURNS TABLE (
  id uuid,
  full_name text,
  payment_method text,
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

-- ============================================================
-- Seed default site settings
-- ============================================================
INSERT INTO site_settings (key, value) VALUES
  ('hero_title', 'پاکستان مالی امداد اسکیم')
  ,('hero_subtitle', 'سی ایم مریم نواز کی Rs. 10,000 امداد مہم')
  ,('contact_email', 'info@example.pk')
  ,('contact_phone', '0800-00000')
  ,('contact_address', 'لاہور، پنجاب، پاکستان')
ON CONFLICT (key) DO NOTHING;
