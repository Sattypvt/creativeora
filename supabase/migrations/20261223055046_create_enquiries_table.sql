/*
# Create enquiries table (single-tenant, no auth)

1. New Tables
- `enquiries` — one row per contact-form submission from the website.
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — person enquiring
  - `business_name` (text, nullable)
  - `phone` (text, not null)
  - `email` (text, not null)
  - `service` (text, not null) — selected service from the enquiry form
  - `budget` (text, nullable) — selected budget range
  - `message` (text, not null) — project description
  - `status` (text, not null, default 'new') — for the owner to track enquiries
  - `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `enquiries`.
- Grant INSERT to `anon` + `authenticated` (public enquiry form) and SELECT to
  `authenticated` (so the owner could review via a signed-in tool later).
- Policies: anyone can INSERT an enquiry; only authenticated users can SELECT.
  No UPDATE/DELETE from the public side.
3. Notes
- Single-tenant, no sign-in requested: the public web form inserts via the anon key.
*/

CREATE TABLE IF NOT EXISTS enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  business_name text,
  phone text NOT NULL,
  email text NOT NULL,
  service text NOT NULL,
  budget text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiries ENABLE ROW LEVEL SECURITY;

GRANT INSERT (name, business_name, phone, email, service, budget, message) ON enquiries TO anon, authenticated;
GRANT SELECT ON enquiries TO authenticated;
GRANT SELECT ON enquiries TO service_role;

DROP POLICY IF EXISTS "Anyone can submit an enquiry" ON enquiries;
CREATE POLICY "Anyone can submit an enquiry"
ON enquiries FOR INSERT
TO anon, authenticated
WITH CHECK (true);

DROP POLICY IF EXISTS "Authenticated can view enquiries" ON enquiries;
CREATE POLICY "Authenticated can view enquiries"
ON enquiries FOR SELECT
TO authenticated
USING (true);
