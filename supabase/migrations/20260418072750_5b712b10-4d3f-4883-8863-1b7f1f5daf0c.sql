ALTER TABLE public.registrations
  ADD COLUMN IF NOT EXISTS ip_address text,
  ADD COLUMN IF NOT EXISTS lead_city text,
  ADD COLUMN IF NOT EXISTS lead_state text,
  ADD COLUMN IF NOT EXISTS lead_country text;