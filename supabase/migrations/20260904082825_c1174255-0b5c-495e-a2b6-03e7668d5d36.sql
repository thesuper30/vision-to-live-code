CREATE TABLE public.media_enquiries (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  organization text,
  email text NOT NULL,
  phone text,
  subject text NOT NULL,
  message text NOT NULL,
  preferred_trainer text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.media_enquiries TO anon;
GRANT INSERT ON public.media_enquiries TO authenticated;
GRANT SELECT ON public.media_enquiries TO authenticated;
GRANT ALL ON public.media_enquiries TO service_role;
ALTER TABLE public.media_enquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a media enquiry" ON public.media_enquiries FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Admins and moderators can view media enquiries" ON public.media_enquiries FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'moderator'));