# Task roadmap

- [x] Package CDN images and videos into Vercel deployments and add deep-link routing.
- [x] Test media packaging and verify the existing website (38 downloads, 4 tests, image rendering, and video playback passed).
- [ ] Verify the new deployment on `https://vision-to-live-code.vercel.app/` (requires Vercel to deploy the GitHub update).
- [x] Migrate accounts, bookings, and uploaded files off Lovable Cloud — destination chosen: the user's own Supabase project. Migration package (`schema.sql`, `log-login` function, step-by-step guide) assembled in Documents.
- [ ] Run the database export from **More → Database → Manage → Settings** and restore it into the user's Supabase project (user action; needs their project).
- [ ] Point Vercel's `VITE_SUPABASE_URL` / `VITE_SUPABASE_PUBLISHABLE_KEY` at the new project and verify sign-in, bookings, enquiries, and admin.
