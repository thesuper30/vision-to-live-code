# Mad Rabbit 

I have attached a design prompt and website architecture prompt and logo please build and go through every line of prompt and implemnt it

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://vision-to-live-code.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/ac0fa019-ba66-4cc5-bf75-4a498b8e7ce4).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Vercel deployment

The GitHub-connected Vercel project uses `vercel.json`: Vite, `npm run build`, and the `dist` output folder. Application deep links fall back to `index.html`; actual files are served first.

Production builds download all 38 image/video asset pointers into the deployment's `media/` directory. Compiled imports use same-origin paths, so visitors load these files from Vercel, not Lovable. Source pointers remain intact for the editor preview. Downloads are public, concurrent, validated, and retried; unavailable media fails the build rather than shipping broken links. The source CDN must remain accessible during future builds until media is moved to another permanent source.

### Existing accounts and bookings

The destination for accounts, event data, bookings, enquiries, and login logging is the user's own Supabase project. The website still reads the Lovable Cloud backend until `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` are set in Vercel's environment to the new project's values (public browser configuration, never a service-role key) and redeployed.

Move the data with Lovable's database export at **More → Database → Manage → Settings → Export project data**, which carries the schema, all rows, and user accounts with password hashes. Restore it into the new project with `pg_restore`, then recreate the `supabase/functions/log-login` edge function with its `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` secrets, and set the new project's Site URL and redirect URLs to the Vercel address.

Storage files are not in the export; the `event-images` bucket is currently empty. Do not remove the original backend until sign-in, existing bookings, enquiries, and administration have been verified against the new project.

The full step-by-step package is `madrabbit-supabase-migration/` in the project's Documents folder.

Destination readiness check (14 December 2026): the supplied project's authentication settings respond successfully with its publishable key, but `public.events` and `public.registrations` are absent from the Data API schema cache (`PGRST205`). The application connection has deliberately not been changed. A publishable key provides browser-level access, not permission to restore the database or deploy functions. Complete the official export and destination restore before changing Vercel's environment variables; do not treat the prepared migration package as evidence that accounts or bookings have already moved.
