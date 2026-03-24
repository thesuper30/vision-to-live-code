ALTER TABLE public.events 
  ADD COLUMN program text DEFAULT '',
  ADD COLUMN spots_left integer DEFAULT 0,
  ADD COLUMN total_spots integer DEFAULT 0,
  ADD COLUMN early_bird_price integer DEFAULT NULL;