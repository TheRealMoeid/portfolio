# Moeid Ghiady, Portfolio

Personal portfolio site built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Fonts (Space Grotesk, Inter, JetBrains Mono) are self-hosted from the `@fontsource-variable/*` packages through `next/font/local`, so they load without access to Google Fonts. They are installed with `npm install`, or manually:

```bash
npm i @fontsource-variable/space-grotesk @fontsource-variable/inter @fontsource-variable/jetbrains-mono
```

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
- Contact is a bordered closing panel: Email and Telegram are primary filled buttons, WhatsApp and GitHub are secondary outlined buttons, and unavailable LinkedIn is a neutral non-interactive span. The same unavailable LinkedIn treatment is used in the footer and wraps on narrow screens.

See `PROJECT_FILE_GUIDE.md` for a full file-by-file map.

## Projects

Six projects are on the site: ShopMate Agent, VPN Vend, Media Download Bot, Smart Fire Management System, Square Baby, and Agricultural Pharmacy.

To add another project:

1. Add a new value to the `illustration` union in `types/index.ts`.
2. Put the card image in `public/images/projects/` and add it to `illustrationSrc` in `components/sections/ProjectIllustrations.tsx`.
3. Add the project object to `data/projects.ts`.

Keep card images around 1200px wide and under about 300KB.

## Before sharing the site, remaining items

1. **OG image.** `public/images/og-image.png` is a plain placeholder. Swap in a designed 1200x630 image before sharing links publicly, otherwise link previews show the placeholder.
2. **Pharmacy card image.** `public/images/projects/pharmacy.png` is the pharmacy logo on a white background and is shown whole. A dark-style illustration would match the other cards better.
3. **Domain.** `data/site.ts` has `url` set to the Vercel deployment address (`https://portfolio-chi-green-13ro5dp3d1.vercel.app`), which feeds `metadataBase`, `og:url` and `og:image`. If a custom domain is chosen later, update it there.
4. **LinkedIn.** Shown as "currently unavailable" in Contact and Footer by design. Once a profile exists, update `data/contact.ts` (change its `variant` to `"secondary"` and give it a real `href`) and `components/sections/Footer.tsx`, where LinkedIn is hard-coded as a disabled link.
5. **Page title separator.** `app/layout.tsx` builds the title as the name and the role separated by two spaces (the em dash was removed on purpose), so the browser tab and link previews show no visible separator. Optionally add a pipe, colon, or hyphen in `title`, `openGraph.title`, and `twitter.title`.
6. **Stale comment.** The `// TODO: replace placeholder...` comment above `socialLinks` in `data/site.ts` can be deleted. The email and WhatsApp values are the real ones.

## Deployment

Static-friendly and ready to deploy on Vercel, Cloudflare Pages, or similar:

```bash
npm run build
```
