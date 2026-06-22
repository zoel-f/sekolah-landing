-- Sekolah Unggul Nusantara — registrations table
-- Run this against your Supabase project (via SQL editor or supabase CLI).

-- Enable pgcrypto for gen_random_uuid()
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- Create registrations table
CREATE TABLE IF NOT EXISTS public.registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  nama_lengkap text NOT NULL,
  email text NOT NULL,
  no_hp text NOT NULL,
  tanggal_lahir date NOT NULL,
  jenis_kelamin text NOT NULL CHECK (jenis_kelamin IN ('L','P')),
  alamat text NOT NULL,
  asal_sekolah text NOT NULL,
  jurusan text NOT NULL,
  nama_ortu text NOT NULL,
  no_hp_ortu text NOT NULL,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','reviewed','accepted','rejected'))
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_registrations_created_at ON public.registrations (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_registrations_status ON public.registrations (status);
CREATE INDEX IF NOT EXISTS idx_registrations_email ON public.registrations (email);

-- Enable RLS
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;

-- Drop existing policies (idempotent)
DROP POLICY IF EXISTS "anon_insert_registrations" ON public.registrations;
DROP POLICY IF EXISTS "service_role_all_registrations" ON public.registrations;

-- Policy: anon can INSERT (for public form submission).
-- NOTE: We use FOR ALL with USING (true) + WITH CHECK (true) because some
-- Supabase/Postgres versions evaluate an empty USING clause as false for
-- INSERT commands, which causes the row to be silently rejected. The combo
-- of USING+WITH CHECK both true explicitly is the safe pattern.
CREATE POLICY "anon_insert_registrations" ON public.registrations
  FOR ALL
  TO anon
  USING (true)
  WITH CHECK (true);

-- Policy: service_role can do everything (for admin management)
CREATE POLICY "service_role_all_registrations" ON public.registrations
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Grant table-level access
GRANT USAGE ON SCHEMA public TO anon, service_role;
GRANT INSERT ON public.registrations TO anon;
GRANT ALL ON public.registrations TO service_role;
