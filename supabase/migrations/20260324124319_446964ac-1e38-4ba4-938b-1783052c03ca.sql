
-- Make user_id nullable for guest bookings
ALTER TABLE public.registrations ALTER COLUMN user_id DROP NOT NULL;

-- Allow anonymous inserts (guest bookings with null user_id)
CREATE POLICY "Allow guest registrations"
ON public.registrations FOR INSERT TO anon
WITH CHECK (user_id IS NULL);

-- Allow anonymous select on their own registrations (user_id IS NULL)
CREATE POLICY "Allow guest select registrations"
ON public.registrations FOR SELECT TO anon
USING (user_id IS NULL);

-- Allow anonymous update on guest registrations
CREATE POLICY "Allow guest update registrations"
ON public.registrations FOR UPDATE TO anon
USING (user_id IS NULL);

-- Emergency contacts for guest registrations
CREATE POLICY "Allow guest emergency contacts insert"
ON public.emergency_contacts FOR INSERT TO anon
WITH CHECK (EXISTS (SELECT 1 FROM registrations r WHERE r.id = emergency_contacts.registration_id AND r.user_id IS NULL));

CREATE POLICY "Allow guest emergency contacts select"
ON public.emergency_contacts FOR SELECT TO anon
USING (EXISTS (SELECT 1 FROM registrations r WHERE r.id = emergency_contacts.registration_id AND r.user_id IS NULL));

-- Motorbikes for guest registrations
CREATE POLICY "Allow guest motorbikes insert"
ON public.motorbikes FOR INSERT TO anon
WITH CHECK (EXISTS (SELECT 1 FROM registrations r WHERE r.id = motorbikes.registration_id AND r.user_id IS NULL));

CREATE POLICY "Allow guest motorbikes select"
ON public.motorbikes FOR SELECT TO anon
USING (EXISTS (SELECT 1 FROM registrations r WHERE r.id = motorbikes.registration_id AND r.user_id IS NULL));
