# Task roadmap

- [x] Package CDN images and videos into Vercel deployments and add deep-link routing.
- [x] Test media packaging and verify the existing website (38 downloads, 4 tests, image rendering, and video playback passed).
- [ ] Verify the new deployment on `https://vision-to-live-code.vercel.app/` (requires Vercel to deploy the GitHub update).
- [x] Prepare the migration package (`schema.sql`, `log-login` function, step-by-step guide) in Documents.
- [x] Check the supplied destination project: authentication settings respond with HTTP 200 using the supplied publishable key; events and registrations return PGRST205 (missing tables).
- [ ] Use the user's external Supabase connection instead of Lovable Cloud (current tools and client remain bound to Cloud; no accessible app connection is listed, and Supabase is not a supported catalog MCP connector in this session).
- [ ] Migrate accounts and bookings: obtain the official database export from **More → Database → Manage → Settings** and restore it into the destination (blocked on export and destination administrative access; a publishable key cannot restore a database).
- [ ] After restoring data and deploying login logging, set Vercel's `VITE_SUPABASE_URL` / `VITE_SUPABASE_PUBLISHABLE_KEY` and verify sign-in, bookings, enquiries, and admin (blocked on completed migration and Vercel settings access).
- [x] Vercel builds connect to the owner's Supabase project (verified in a Vercel-mode build; forced over older Vercel settings).
- [ ] Create the tables in the owner's Supabase project by running `schema.sql` in its SQL Editor (needs the owner; a publishable key cannot create tables).
- [x] Add Vishwadev Muraleedharan to the instructor listings, replace Bernard Mascarenhas's photo, and hide Achievements Unlocked.
- [x] Verify both new instructor photos in the browser and package them as same-origin Vercel media.
