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

The website still uses Lovable Cloud for accounts, event data, bookings, enquiries, login logging, and administrator-uploaded images. Keep `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` set in Vercel's environment with the current project values (public browser configuration, never a service-role key). Changes require a new deployment. The destination URL must be allowed for email-confirmation and password-reset redirects in the existing authentication service.

To remove the remaining Cloud dependency, first select and provision a compatible destination service. Export the full database and user accounts through Lovable's database export, separately download storage files, and migrate the `supabase/functions/log-login` function and sign-in configuration. Do not remove the original service until sign-in, existing bookings, enquiries, uploaded images, and administration have been verified against the destination. Vercel's static hosting alone does not provide this database/authentication functionality.
