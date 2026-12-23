# Task roadmap

- [x] Replace the contact email site-wide with info@madrabbitracing.co.in and vary individual program module photos without repeats.

- [x] Package CDN images and videos into Vercel deployments and add deep-link routing.
- [x] Test media packaging and verify the existing website (38 downloads, 4 tests, image rendering, and video playback passed).
- [ ] Verify the new deployment on `https://vision-to-live-code.vercel.app/` (requires Vercel to deploy the GitHub update).
- [x] Prepare the migration package (`schema.sql`, `log-login` function, step-by-step guide) in Documents.
- [x] Check the supplied destination project: authentication settings respond with HTTP 200 using the supplied publishable key; events and registrations return PGRST205 (missing tables).
- [x] Vercel builds connect to the owner's Supabase project (verified in a Vercel-mode build; forced over older Vercel settings).
- [ ] Create the tables in the owner's Supabase project by running `schema.sql` in its SQL Editor (needs the owner; a publishable key cannot create tables).
- [x] Add Vishwadev Muraleedharan to the instructor listings, replace Bernard Mascarenhas's photo, and hide Achievements Unlocked.
- [x] Verify both new instructor photos in the browser and package them as same-origin Vercel media.

- [x] Update both 2026–2027 calendars across home, events, booking and popup without mixing schedules.
- [x] Update instructor role, real program images, favicon, sticky contact controls and email.
- [x] Add track-day contact enquiry choices and verify browser behaviour, calendar tests and Vercel media packaging.
- [ ] Verify contact enquiry delivery on the owner’s Supabase project (existing form simulates submission; requires destination table/function access).
