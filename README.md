# BIJAL: Business Initiative Japan Luxembourg

The BIJAL website: one page in English (`/`), French (`/fr/`) and Japanese (`/ja/`), plus privacy and terms pages.

- Next.js (App Router), exported as a static site
- Headings in Inria Serif, text in Poppins (Noto for Japanese), via `next/font`
- Motion with `motion/react`, kept to small client components; the rest renders on the server
- All copy lives in `lib/copy.ts`, one entry per string in all three languages

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export in out/
npm run lint
```

## Before launch

- The contact and newsletter forms send to placeholder `.example` addresses (`mailto:`); connect a form service.
- Set the real domain: `SITE` in `components/site/RootShell.tsx`, the canonical and alternate links, and the share image `public/share.jpg`.
- Photographs and the crest come from the BIJAL Figma deck; replace the stand-ins with approved photography.
- Add the final legal notices on `/privacy/` and `/terms/`.
