# SHYNX — Artist Website

A minimalist, responsive artist website built with Next.js 14, React, TypeScript and Tailwind CSS.

## Run locally

1. Install Node.js 18.17 or newer.
2. In this folder, run:

   ```bash
   npm install
   npm run dev
   ```

3. Open http://localhost:3000

## Edit your content
- Tracks and platform links: `data/artist.ts`.
- MP3s: `public/music/` (first track: `tere-hone-se.mp3`). Redeploy or rebuild after adding one.
- Artwork: put images in `public/images/` and set `cover` on a track.
- Biography: the About section in `app/page.tsx`.
- Set `NEXT_PUBLIC_SITE_URL` to your live address for correct SEO links.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Sign in at https://vercel.com with GitHub.
3. Select **Add New → Project** and import the repository.
4. Keep the default Next.js settings and click **Deploy**.

No database is required.
