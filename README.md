# Moeid Ghiady, Portfolio

Personal portfolio site built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Fonts are self-hosted from the `@fontsource-variable/*` packages through `next/font/local`, so they load without access to Google Fonts. Option A typography assigns each family a clear role: Space Grotesk for headings, Inter for body/UI text, and JetBrains Mono for technical metadata (location, section indexes, tags, status badges, and copyright). They are installed with `npm install`, or manually:

```bash
npm i @fontsource-variable/space-grotesk @fontsource-variable/inter @fontsource-variable/jetbrains-mono
```

Typography baseline:

- Hero name: 52–76px; hero title: 24–28px; hero description: 18–19px.
- Section headings: 32–40px; project descriptions: 16–17px.
- General body: 17px on mobile/tablet, 18px from 1024px (set on `body` in `app/globals.css`).
- Buttons: 16px; tags and technical metadata: 13–14px.

## Project structure

- `app/`: root layout, page composition, global styles, favicon (`icon.svg`)
- `components/sections/`: one component per page section (Header, Hero, Projects, Skills, Capabilities, About, Contact, Footer), plus `FloatingIcons` (decorative background icons, shown only on very wide screens) and `ProjectIllustrations` (project card images)
- `components/ui/`: shared primitives (Button, Card, Tag, StatusBadge, SectionHeading, IconLink, BackToTop, Reveal)
- `data/`: typed content (`projects.ts`, `skills.ts`, `capabilities.ts`, `contact.ts`, `site.ts`) kept separate from presentation
- `types/`: shared TypeScript interfaces
- `lib/`: small helpers, including the `useInView` scroll-reveal hook
- `public/images/`: hero photo, About image, Open Graph image, and `projects/` (one card image per project)

Other notes:

- Vercel Analytics (`@vercel/analytics`) is mounted in `app/layout.tsx` and only reports data when the site is deployed on Vercel with Web Analytics enabled.
- Corner smoothing is progressive enhancement. Components opt in with the `.shape-smooth` class, and `app/globals.css` only adds `corner-shape: squircle` inside `@supports (corner-shape: squircle)`. Standard `border-radius` remains the cross-browser foundation, so browsers without `corner-shape` keep normal rounded corners. Support varies by browser; verify target browsers instead of assuming a minimum version.
- Interactive project `Card`s get a hover-only 2px lift plus border, surface, and shadow changes on hover and keyboard focus-within; capability cards are static. Buttons lift 1px on hover, project images scale slightly, and the GitHub arrow nudges. Hover motion is limited to hover-capable fine pointers (`future.hoverOnlyWhenSupported`), and transforms are gated with `motion-safe:` so reduced-motion users keep only color, border, and shadow feedback.
- Hero identity: Moeid Ghiady, Product Engineer, with the tagline and location `Gorgan, Iran.` plus only the View Projects and Get in Touch buttons. Selected Projects, Skills, and What I Can Build have no subtitles; project-card descriptions remain.
- Contact is a compact bordered closing panel (`max-w-lg`): Email is the full-width primary filled button, and Telegram and WhatsApp are secondary outlined buttons in a responsive row (side by side at 390px+, stacked at 320px). GitHub appears in the footer and project cards, not in Contact; LinkedIn is not shown anywhere. Footer links are Email and GitHub.
- Social preview: `public/images/og-image.png` is a designed 1200×630 Warm Precision PNG, and `app/layout.tsx` exposes explicit Open Graph and Twitter image descriptors (absolute URL via `metadataBase`, dimensions, `image/png` type, and alt text). Social platforms cache previews externally and may keep the old image until their crawlers refresh.

See [`docs/PROJECT_FILE_GUIDE.md`](docs/PROJECT_FILE_GUIDE.md) for a full file-by-file map.

## Projects

Six projects are on the site: ShopMate Agent, VPN Vend, Media Download Bot, Smart Fire Management System, Square Baby, and Agricultural Pharmacy.

To add another project:

1. Add a new value to the `illustration` union in `types/index.ts`.
2. Put the card image in `public/images/projects/` and add it to `illustrationSrc` in `components/sections/ProjectIllustrations.tsx`.
3. Add the project object to `data/projects.ts`.

Keep card images around 1200px wide and under about 300KB.

## Before sharing the site, remaining items

1. **Pharmacy card image.** `public/images/projects/pharmacy.png` is the pharmacy logo on a white background and is shown whole. A dark-style illustration would match the other cards better.
2. **Domain.** `data/site.ts` has `url` set to the Vercel deployment address (`https://portfolio-chi-green-13ro5dp3d1.vercel.app`), which feeds `metadataBase`, `og:url` and `og:image`. If a custom domain is chosen later, update it there.
3. **Page title separator.** `app/layout.tsx` builds the title as the name and the role separated by two spaces (the em dash was removed on purpose), so the browser tab and link previews show no visible separator. Optionally add a pipe, colon, or hyphen in `title`, `openGraph.title`, and `twitter.title`.

## Deployment

Static-friendly and ready to deploy on Vercel, Cloudflare Pages, or similar:

```bash
npm run build
```
