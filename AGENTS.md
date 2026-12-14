# Project architecture rules

- Keep media asset pointer URLs absolute to the public asset-serving host, not relative to the app host, so non-Lovable deployments can resolve images and videos.
- At build time, package asset-pointer binaries with the Vercel media plugin and replace only compiled URLs with same-origin media paths; this makes deployed media independent of Lovable at runtime without changing source pointers or preview hosting.
- Vercel builds (`process.env.VERCEL`) point the app at the owner's own Supabase project through env defaults in `vite.config.ts`, never by editing the generated `.env` or client; the Lovable preview keeps its managed backend so editor tooling keeps working.
