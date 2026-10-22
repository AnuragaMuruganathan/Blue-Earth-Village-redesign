# Blue Earth Village

Redesign of [blueearthvillage.com](https://www.blueearthvillage.com) in Next.js 16 (App Router), Tailwind CSS v4, GSAP + ScrollTrigger, Motion and Lenis. Fully static.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Font (Brandon Grotesque)

The logo wordmark font is **Brandon Grotesque**, loaded from Adobe Fonts.

1. In Adobe Fonts, create a web project with Brandon Grotesque: Light (300), Regular (400), Medium (500) and Bold (700).
2. Add your domain(s) and `localhost` to the project.
3. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_TYPEKIT_ID` to the project ID (the `abc1def` in `use.typekit.net/abc1def.css`).

Until the ID is set, the site falls back to **Jost**.

## Content

- `content/site.ts` holds the navigation, contact numbers, copy and images for every page.
- `content/posts.ts` holds the blog posts, migrated from the Wix site.
- Booking buttons and the contact form open WhatsApp with a pre-filled message. The numbers live in `contact`.
- **Yin YTT dates:** set `yinYtt.start` and `yinYtt.end` in `content/site.ts`. The banner, the Yin YTT page and the WhatsApp texts all read from them. Once `end` has passed, the site shows "next dates coming soon" and "Register interest" instead. Pages rebuild daily (`revalidate` in `app/layout.tsx`), so the switch happens on its own.
- Images take an optional `focus` (CSS object-position) for photos whose subject isn't centred.

## Assets

`npm run fetch-assets` downloads the original images, videos and PDFs from the Wix CDN into `assets/original/`, which is git-ignored. Existing files are skipped. It then writes web-sized copies:

- **Images** go to `assets/images/` (max 2000px, JPEG q78), not `public/`. The pages import them, so Next bundles each one once; a copy in `public/` would be deployed a second time.
- **Videos** go to `public/video/`, with the audio stripped and re-encoded with `ffmpeg` (H.264, CRF 27/32). Without `ffmpeg` on the PATH the originals are copied as they are, at about 24 MB.
- **PDFs** go to `public/docs/`. The menus are full-page scans, so they were recompressed once to 150 dpi, JPEG q72, with PyMuPDF (`doc.rewrite_images(dpi_threshold=160, dpi_target=150, quality=72)`). A fresh download needs the same treatment.

`.vercelignore` keeps `assets/original/` out of CLI deploys. The deployable assets total about 20 MB.

## Redirects

Old Wix URLs keep working:

- `/services-3` redirects to `/yin-ytt`.
- `/post/:slug` redirects to `/blog/:slug`.
