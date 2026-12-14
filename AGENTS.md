# Project architecture rules

- Keep media asset pointer URLs absolute to the public asset-serving host, not relative to the app host, so non-Lovable deployments can resolve images and videos.
- At build time, package asset-pointer binaries with the Vercel media plugin and replace only compiled URLs with same-origin media paths; this makes deployed media independent of Lovable at runtime without changing source pointers or preview hosting.
- Preserve the existing managed authentication, database, and uploaded-file storage until an external destination and data migration are supplied; static Vercel hosting is not a replacement for these services.
