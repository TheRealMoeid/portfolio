# Project File Guide

A developer's map of the portfolio codebase: what each file does, how files
depend on each other, and what is safe to touch when you want to change
something.

---

## Project Overview

This is a Next.js App Router site (`package.json` requires `next` `^16.5.3`; the lockfile resolves 16.5.3 with React 19.3.1) written in TypeScript and styled with
Tailwind CSS 3.4.19. It is a **single scrolling page** (`app/page.tsx`) built by
stacking eight section components in order: Header, Hero, Projects, Skills,
Capabilities, About, Contact, Footer. A ninth, purely decorative component
(`FloatingIcons`) sits behind the sections on very wide screens.

The architecture is **data-driven**: every section component is a "dumb"
renderer that imports its content from a matching file in `data/` and maps
over it. This means:

- To change **what appears on the page** (project descriptions, skills,
  capability text, contact links, name/tagline), you almost always edit a
  file in `data/`, not the component that renders it.
- To change **how something looks or behaves** (spacing, colors, card shape,
  animations, layout), you edit the component in `components/`.
- Small reusable pieces of UI (buttons, cards, tag chips, section headings)
  live once in `components/ui/` and are reused across every section, so a
  style change there affects the whole site at once.

Everything is a **React Server Component** by default (the Next.js App
Router default). A file only becomes a **Client Component** — meaning it can
use `useState`, `useEffect`, or browser APIs — if it starts with the
`"use client"` directive on line 1. Four files in this project do:
`Header.tsx`, `BackToTop.tsx`, `Reveal.tsx`, and `lib/useInView.ts`. Everything
else renders once on the server/at build time and ships as static HTML.

**Server/client boundary rule (this caused a real build error):** a Server
Component cannot pass a function (for example `onClick`) as a prop to a Client
Component. `Reveal` is a Client Component, so any file that hands it a function
must itself be a Client Component. `Header` owns its menu `onClick`, while
`Contact` and `Button` are Server Components again because they render plain
anchors and no longer pass event handlers.

---

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root HTML shell, fonts, <head> metadata, Vercel Analytics
│   ├── page.tsx             # Composes all sections in order
│   ├── globals.css          # Theme colors, radius/shadow/motion tokens, body 17/18px baseline, reveal CSS, squircle enhancement
│   └── icon.svg             # Favicon (Next.js file convention): "MG" monogram
├── components/
│   ├── sections/             # One file per page section
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── FloatingIcons.tsx
│   │   ├── Projects.tsx
│   │   ├── ProjectIllustrations.tsx
│   │   ├── Skills.tsx
│   │   ├── Capabilities.tsx
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   └── ui/                   # Reusable primitives used across sections
│       ├── Button.tsx
│       ├── Card.tsx
│       ├── Tag.tsx
│       ├── StatusBadge.tsx
│       ├── SectionHeading.tsx
│       ├── IconLink.tsx
│       ├── BackToTop.tsx
│       └── Reveal.tsx
├── data/                    # All page content, typed, separate from UI
│   ├── site.ts               # Name, tagline, nav items, social URLs
│   ├── projects.ts           # The project cards
│   ├── skills.ts              # Skill categories + tags
│   ├── capabilities.ts        # The 5 "what I can build" cards
│   └── contact.ts             # Contact section buttons/links
├── types/
│   └── index.ts               # Shared TypeScript interfaces for the data
├── lib/
│   ├── utils.ts                # cn() className helper
│   └── useInView.ts             # Scroll-reveal hook (IntersectionObserver)
├── public/
│   └── images/
│       ├── moeid.png            # Hero photo
│       ├── about-graphic.png    # About section illustration
│       ├── projects/            # One JPG per project card
│       ├── moeid-placeholder.svg # Grey silhouette placeholder (unused)
│       └── og-image.png         # Social share preview (designed 1200x630 PNG)
├── tailwind.config.ts         # Design tokens (colors, radii, shadows, motion, fonts, max-width)
├── postcss.config.js          # Wires Tailwind into the CSS build
├── next.config.js             # Next.js build/runtime settings
├── tsconfig.json              # TypeScript compiler settings, @/ path alias
├── package.json                # Dependencies and npm scripts
├── .gitignore                  # node_modules, .next, next-env.d.ts, docs/moeid-portfolio.zip, etc.
├── package-lock.json           # Exact locked dependency versions (generated)
├── next-env.d.ts                # Next.js TypeScript ambient types (generated)
└── README.md                    # Setup instructions, typography/contact notes, outstanding items
```

---

## File-by-File Documentation

### `app/layout.tsx`

**Purpose:** The root HTML document. Every page (currently just the one) is
rendered inside this. It sets up fonts and the `<head>` metadata (page
title, description, Open Graph / Twitter preview tags).

**Responsibilities:**
- Loads the three fonts (self-hosted via `next/font/local` in v2; older text says `next/font/google`) (`Space_Grotesk`,
  `Inter`, `JetBrains_Mono`) and exposes each as a CSS variable
  (`--font-display`, `--font-body`, `--font-mono`).
- Builds the `metadata` object Next.js uses to populate `<title>`,
  `<meta name="description">`, and Open Graph/Twitter share-card tags,
  including explicit image descriptors (`socialImage`: `/images/og-image.png`,
  1200×630, `image/png`, alt text) for both Open Graph and Twitter.
- Builds the title string itself as `` `${site.name}  ${site.title}` `` (used
  for `title`, `openGraph.title`, and `twitter.title`). The separator is
  currently two plain spaces (see Known Drift item 3).
- Renders the outer `<html lang="en">`/`<body>`, attaches the font CSS
  variables plus the default body font class to `<body>`, and mounts
  `<Analytics />` from `@vercel/analytics/next` after `{children}`.

**Important components:** `RootLayout` (default export) — wraps
`{children}`, which is `app/page.tsx`'s output.

**Dependencies / Related files:** Reads `site` from `data/site.ts` for the
description, URL, and the two parts of the title. Imports `./globals.css` (this is the only
place global CSS is imported — removing this import would break all
styling). The font CSS variables it defines are consumed by
`tailwind.config.ts` (`fontFamily.display/body/mono`).

**Safe to modify:** The page `description` text (via `data/site.ts`), the
title separator (edited here, since the title template lives in this file),
swapping font families, adding more `<head>` tags or meta tags inside the
`metadata` object or JSX. The favicon is not set here: it comes from
`app/icon.svg` via the Next.js file convention.

**Be careful with:** The `metadataBase: new URL(site.url)` line requires
`site.url` in `data/site.ts` to be a valid absolute URL — if that's ever
malformed, the build throws. Removing a font import without also removing
its usage in `tailwind.config.ts`/CSS will break the corresponding
`font-display`/`font-body`/`font-mono` Tailwind classes site-wide.

**Analytics:** `@vercel/analytics` is a dependency and `<Analytics />` is
rendered on every page. It is only useful when the site is deployed on
Vercel with Web Analytics enabled for the project. Removing the import and the
component (and the dependency) is safe and affects nothing else.

**What can break:** Deleting `import "./globals.css"` removes all styling
from the entire site (it cascades to every page since this is the root
layout). Changing a font `variable` name here without updating
`tailwind.config.ts` breaks that font everywhere it's used.

---

### `app/page.tsx`

**Purpose:** The homepage. Its only job is to lay out the sections in
order.

**Responsibilities:** Imports and renders, top to bottom: `Header`, then a
`<div className="relative">` containing `FloatingIcons` and
`<main className="relative">` (`Hero`, `Projects`, `Skills`, `Capabilities`,
`About`, `Contact`), then `Footer` and the floating `BackToTop` button.
`Header` and `BackToTop` are rendered outside `<main>` since they're
fixed-position overlays, not in-flow content, and `Footer` sits outside the
wrapper div so the floating icons only span the `<main>` content.

**Important components:** `Home` (default export).

**Dependencies / Related files:** Imports every file in
`components/sections/` (including `FloatingIcons`) and
`components/ui/BackToTop.tsx`.

**Safe to modify:** **This is the file to edit if you want to reorder
sections, remove a section entirely, or add a new one.** Just reorder,
comment out, or add a JSX line — each section is self-contained.

**Be careful with:** If you reorder sections, also update the `index="0X"`
props passed to `SectionHeading` inside the affected section files
(`Projects.tsx` uses `"01"`, `Skills.tsx` `"02"`, `Capabilities.tsx`
`"03"`, `About.tsx` `"04"`) so the numbering stays sequential. Also check
`data/site.ts`'s `navItems` (the header nav links) and each section's
`id="..."` attribute — the nav links jump to `#projects`, `#skills`,
`#about`, `#contact` by anchor ID, so renaming or removing a section's `id`
breaks that nav link and the "View Projects"/"Get in Touch" buttons that
point at `#projects`/`#contact`.

**What can break:** Removing `<Header />` or `<Footer />` removes site-wide
navigation. Removing `<BackToTop />` removes the back-to-top button (it's
otherwise harmless to remove — it's fully self-contained).

---

### `app/globals.css`

**Purpose:** Site-wide CSS: theme color variables, radius/elevation/motion
tokens, base element styles, the scroll-reveal animation mechanics,
progressive corner smoothing, and accessibility affordances.

**Responsibilities:**
- Defines the color palette as CSS custom properties on `:root`:
  `--color-background`, `--color-surface`, `--color-foreground`,
  `--color-muted`, `--color-border`, `--color-accent`, `--color-accent-dim`,
  plus the interaction/elevation additions `--color-surface-raised`,
  `--color-border-strong`, `--color-subtle`, `--color-accent-hover`, and
  `--color-accent-pressed`. These are the single source of truth for every
  color used across the site (Tailwind aliases them in `tailwind.config.ts`).
- Defines the radius scale (`--radius-media`, `--radius-control` at `0.75rem`;
  `--radius-card` at `1.25rem`; `--radius-feature` at `1.5rem`), card rest/hover
  shadows (`--shadow-card`, `--shadow-card-hover`, including contact shadow and
  inset rim highlight), and motion tokens (`--ease-standard`,
  `--duration-fast`/`base`/`slow` at 140/180/280ms).
- Sets `border-color` globally to the border token, a base `font-size` of
  106.25% on `html` (17px instead of the browser default 16px, so every
  `rem`-based Tailwind size scales up slightly), smooth-scrolling behavior,
  and `scroll-padding-top` (so anchor-jump navigation doesn't tuck content
  under the fixed header). `body` is set to 17px for general body copy and
  raised to 18px at `min-width: 1024px` (the Option A body baseline).
- Defines `::selection` (text-selection highlight) and visible keyboard focus
  outlines (`:focus-visible`) — an accessibility requirement from the original
  project brief.
- Defines the `[data-reveal]` / `[data-reveal="visible"]` CSS pair that drives
  the fade-up scroll animation, plus a `prefers-reduced-motion` override that
  disables it (and smooth scrolling) for users who've asked their OS to reduce
  motion.
- Adds `corner-shape: squircle` only to `.shape-smooth` elements inside
  `@supports (corner-shape: squircle)`. Normal `border-radius` is always set by
  Tailwind classes, so browsers without `corner-shape` keep standard rounded
  corners.

**Dependencies / Related files:** Imported once, only from
`app/layout.tsx`. The variables here are referenced by
`tailwind.config.ts` (as `var(--color-*)`, radius/shadow/motion vars, so
utilities like `bg-background`, `rounded-card`, `shadow-card`, and
`duration-base` work) and directly by base CSS rules such as focus outlines.
Components opt into corner smoothing with `shape-smooth`.

**Safe to modify:** **This is the file to edit to change the site's color
scheme.** Change any `--color-*` hex value and the change propagates everywhere
automatically. Also safe: tweaking the fade-up distance/duration in
`[data-reveal]`, adjusting `scroll-padding-top` if you change the header's
height, or tuning the shared radius/shadow/motion tokens.

**Be careful with:** Renaming any `--color-*`, `--radius-*`, `--shadow-*`, or
`--duration-*` variable requires updating `tailwind.config.ts` to match (they're
wired together by name). Removing the `[data-reveal]` rules breaks the fade-up
animation for every section (they'd just always be visible at opacity 1, since
`Reveal.tsx` only toggles the `data-reveal` attribute — the actual animation
lives here).

**What can break:** Deleting `--color-accent` (or renaming it without updating
`tailwind.config.ts` and component classes) makes every `accent` utility
resolve to nothing, turning the accent colour transparent/invisible across the
site. Removing the `@supports` wrapper would apply `corner-shape: squircle`
without a capability check, so keep standard radii as the fallback.

---

### `types/index.ts`

**Purpose:** The shared TypeScript "shape" for every content type. This is
what makes the `data/` files type-checked — if a project object in
`data/projects.ts` is missing a required field or has a typo'd `status`
value, TypeScript will flag it at build time instead of silently rendering
wrong.

**Responsibilities:** Defines five interfaces: `Project`, `SkillCategory`,
`Capability`, `ContactLink`, `NavItem`.

**Important components:**
- `Project.status` is a **union of exact strings**: `"In progress" |
  "Completed" | "Actively in development" | "Local demo available"`. You cannot use
  any other string here without also adding it to this union (and to
  `StatusBadge.tsx`'s `dotColor` map, see below).
- `Project.illustration` is likewise a closed union: `"shopmate" |
  "vpnvend" | "mediabot" | "firesystem" | "squarebaby" | "pharmacy"`. This
  must match a key in `ProjectIllustrations.tsx`'s `illustrationSrc`.
- `ContactLink.variant` is the closed union `"primary" | "secondary"`; the
  old disabled LinkedIn variant is gone.

**Dependencies / Related files:** Imported by every file in `data/`, by
`StatusBadge.tsx`, and by `ProjectIllustrations.tsx`.

**Safe to modify:** Adding optional fields (with `?`) to any interface is
always safe — existing data objects remain valid. Adding a new value to
the `status` or `illustration` unions is safe **as long as** you also
handle it in `StatusBadge.tsx` / `ProjectIllustrations.tsx` respectively
(see those files' notes).

**Be careful with:** Removing or renaming a field that's used in a
component (e.g. renaming `Project.github` to `Project.repo`) requires
updating every place that reads `project.github` — currently just
`Projects.tsx`.

**What can break:** If you add a 5th project with a `status` value not in
the union (e.g. `"Planned"`), TypeScript will fail the build with a type
error at the point where that object is assigned to `Project[]`. This is
intentional — it stops a typo from silently rendering as a blank badge.

---

### `data/site.ts`

**Purpose:** Site identity and global links: your name, title, tagline,
location, the header nav items, and every outbound social/contact URL.

**Responsibilities:**
- `site` object: `name`, `initials` (shown in the header wordmark),
  `title`, `tagline`, `location`, `age`, `university`, `url` (canonical
  site URL used in metadata), `description` (meta description).
- `navItems`: the four links in the header nav (`Projects`, `Skills`,
  `About`, `Contact`), each an anchor (`#id`) into the page.
- `socialLinks`: `github`, `email` (as a `mailto:` link), `telegram`,
  `whatsapp` (a `wa.me` link). All four hold real values. Note that a `wa.me`
  link necessarily contains the phone number (see Known Drift item 10).

**Dependencies / Related files:** Imported by `app/layout.tsx` (metadata),
`Header.tsx` (wordmark + nav), `Hero.tsx` (name, title, tagline, location),
`About.tsx` (location/age line), `Footer.tsx` (email/GitHub icons), and
indirectly by `data/contact.ts` (which imports `socialLinks` to build the
Contact section's link list).

**Safe to modify:** **This is the first file to edit for most content
changes** — your name, tagline, location, age, and all outbound links live
here as plain strings. Adding/reordering `navItems` is safe as long as the
`href` matches an existing section `id` (see `app/page.tsx` notes).

**Be careful with:** `url` must stay a valid absolute URL (used in
`new URL(site.url)` in `layout.tsx` — an invalid value throws at build
time). If you rename a key in `socialLinks` (e.g. `whatsapp` →
`whatsappUrl`), you must also update `data/contact.ts` and `Footer.tsx`,
which reference `socialLinks.whatsapp`/`socialLinks.github`/etc. by name.

**What can break:** A malformed `url` breaks the entire build (not just a
visual issue). A broken/missing key that another file references (e.g.
deleting `socialLinks.telegram` while `data/contact.ts` still references it)
will throw a runtime error.

---

### `data/projects.ts`

**Purpose:** The project cards in Selected Projects.

**Responsibilities:** Exports `projects: Project[]`: ShopMate Agent, VPN Vend, Media Download Bot, Smart Fire Management System, Square Baby, Agricultural Pharmacy. Each has `slug`, `title`, `description`, `tech[]`, `status`, `github`, `illustration`.

**Safe to modify:** Text, tech list, GitHub link, status (must be one of the four allowed strings), and array order.

**Adding a project:** follow the three steps under `ProjectIllustrations.tsx`, then add the object here.

### `data/skills.ts`

**Purpose:** The six skill category groups shown as tag clusters in the
Skills section.

**Responsibilities:** Exports `skillCategories: SkillCategory[]` — each
entry has a `category` name, an optional `note` (supported in the UI but
currently unset in the data), and a `skills: string[]` array rendered as
individual `Tag` chips.

**Dependencies / Related files:** Rendered by `components/sections/
Skills.tsx`.

**Safe to modify:** Fully safe to add/remove/rename skills within a
category, add/remove a `note`, reorder categories, or add a whole new
category object — `Skills.tsx` just maps over whatever's in the array, no
coordination needed elsewhere.

**Be careful with:** Nothing structural — this is one of the lowest-risk
files in the project to edit.

**What can break:** Essentially nothing beyond a content typo. There's no
closed union or cross-file reference for skill categories.

---

### `data/capabilities.ts`

**Purpose:** The five "What I Can Build" cards.

**Responsibilities:** Exports `capabilities: Capability[]` (`title`,
`description`, `icon`). There is no closing embedded/hardware line.

**Important components:** `icon` must be a valid **exported component name
from the `lucide-react` icon library** (e.g. `"Send"`, `"Sparkles"`,
`"Server"`, `"Database"`, `"Cog"`) — it's looked up dynamically by string
in `Capabilities.tsx`.

**Dependencies / Related files:** Rendered by `components/sections/
Capabilities.tsx`.

**Safe to modify:** Editing `title`/`description` text and reordering cards
are both safe.

**Be careful with:** If you change an `icon` value, it must exactly match
an export name from `lucide-react` (case-sensitive, e.g. `"Send"` not
`"send"` or `"SendIcon"`). Browse available names at
[lucide.dev/icons](https://lucide.dev/icons) — the sidebar shows exact
export names.

**What can break:** An invalid `icon` string doesn't crash the build (the
lookup in `Capabilities.tsx` is `Icons[capability.icon]`, which returns
`undefined` for an unknown name) — the icon just silently fails to render
and the card shows text only, with no error. Worth double-checking
visually after changing an icon name, since nothing will warn you.

---

### `data/contact.ts`

**Purpose:** The list of links shown in the Contact section.

**Responsibilities:** Exports `contactLinks: ContactLink[]`, each with
`label`, `href`, `icon` (a lucide-react name, kept in the data shape but not
currently rendered), and `variant` (`"primary" | "secondary"`). Email is
`"primary"`; Telegram and WhatsApp are `"secondary"`. GitHub and LinkedIn are
not Contact links.

**Important:** `Contact.tsx` splits links by `variant` into primary (Email)
and secondary (Telegram/WhatsApp). Both render as `Button`s with different
visual hierarchy: Email is a full-width primary button, and the secondary links
sit in a responsive row.

**Dependencies / Related files:** Imports `socialLinks` from `data/site.ts` for
the `href` values. Rendered by `components/sections/Contact.tsx`.

**Safe to modify:** Reordering, relabeling, adding/removing links, or changing
which link is primary vs. secondary.

**Be careful with:** `Contact.tsx` expects `variant` to be exactly `"primary"`
or `"secondary"`. Anything else means that link silently disappears.

**What can break:** A typo'd `variant` (e.g. `"Primary"`) removes the link from
the page with no error.

---

### `lib/utils.ts`

**Purpose:** A single tiny helper, `cn()`, used everywhere Tailwind classes
are combined conditionally.

**Responsibilities:** `cn(...classes)` filters out `false`/`null`/
`undefined`/empty values and joins the rest with a space. This is the
project's stand-in for the common `clsx`/`cva` pattern, written by hand to
avoid an extra dependency (per the "no `cva` or variant library" decision
in the technical architecture).

**Dependencies / Related files:** Imported by nearly every component in
`components/ui/` and several in `components/sections/` (anywhere you see
`className={cn(...)}`).

**Safe to modify:** Low-risk to extend (e.g. adding class-merging/
deduplication logic), but not necessary for typical content changes.

**Be careful with:** This function is used pervasively — a change to its
behavior (e.g. how it joins classes) affects styling across the entire
site simultaneously.

**What can break:** Breaking this function's signature or return type
would cause a compile error everywhere it's called (there are ~15 call
sites).

---

### `lib/useInView.ts`

**Purpose:** A custom React hook that detects when an element scrolls into
the viewport, using the browser's native `IntersectionObserver`. This is
the mechanism behind every section's fade-up-on-scroll effect.

**Responsibilities:** Returns `{ ref, isVisible }`. Attach `ref` to any
element; `isVisible` flips from `false` to `true` (once, permanently) the
first time that element enters the viewport. Also checks
`prefers-reduced-motion` on mount and immediately sets `isVisible: true`
without ever creating an observer, if the user has that OS/browser setting
enabled.

**Dependencies / Related files:** Used exclusively by `components/ui/
Reveal.tsx`, which pairs it with the `[data-reveal]` CSS in
`globals.css`.

**Safe to modify:** The `threshold` parameter (default `0.15`, meaning
15% of the element must be visible before it triggers) can be tuned freely
if you want the reveal to trigger earlier/later.

**Be careful with:** This is a `"use client"` file — it uses browser-only
APIs (`window`, `IntersectionObserver`) and cannot be imported into a
Server Component directly; it's only ever used inside `Reveal.tsx`, which
is itself a Client Component.

**What can break:** Removing the reduced-motion check would make the site
ignore that accessibility preference (content would stay invisible/
animate for users who've asked not to see motion, which is one of the
project's stated accessibility requirements).

---

## `components/ui/` — Shared Primitives

These are the lowest-level, most-reused building blocks. **A change to any
file in this folder affects every section that uses it simultaneously** —
that's the point of having them, but also the main risk.

### `components/ui/Button.tsx`

**Purpose:** The shared CTA button used in the Header, Hero, and Contact
sections. It is a Server Component.

**Responsibilities:** Renders an `<a>` tag (not a `<button>` — every enabled
"Button" in this site is a link) with two link variants: `"primary"` (default;
filled accent background with dark `text-background`, `accent-hover` on hover,
`accent-pressed` on active) and `"secondary"` (transparent with a border,
raising the surface and border contrast on hover/active). It also accepts a
`"disabled"` variant with no `href`, which renders a non-interactive `<span>`
with `aria-disabled="true"` instead of an anchor (available in the primitive
but not currently used by Contact). Base typography is 16px with 1.25rem line
height. Sizes are `"sm"` (header desktop CTA, min-height 2.25rem / ~38.3px)
and `"md"` (default, touch/target min-height 2.75rem / 46.8px). The base uses
`rounded-control` + `shape-smooth` and global focus-visible outlines. Hover
lift (`-translate-y-px`) is `motion-safe:` and hover-gated, so color feedback
remains under reduced motion.

**Dependencies / Related files:** Uses `cn()` from `lib/utils.ts`. Used by
`Header.tsx` ("Get in Touch", sizes `sm` desktop / `md` mobile menu),
`Hero.tsx` ("View Projects" primary, "Get in Touch" secondary, size `md`), and
`Contact.tsx` (primary Email, secondary Telegram/WhatsApp, size `md`).

**Safe to modify:** Visual tweaks (padding, radius, hover transition) are safe
and apply everywhere at once. If adding or changing a variant, update the
`ButtonVariant` union and `variantClasses` map. Keep any disabled variant as a
`<span>` so it is not keyboard-focusable or announced as a link.

**Be careful with:** Since enabled buttons always render an `<a>`, don't pass
it a `type="submit"` expecting button-form behavior — it won't work (there's no
`<form>` on this site regardless, per project convention). Only `Header.tsx`
(a Client Component) passes `onClick` to `Button`.

**What can break:** A syntax error here breaks every CTA button on the site
simultaneously (it's used in 3 different sections).

---

### `components/ui/Card.tsx`

**Purpose:** The shared bordered-box shell used for project cards and
capability cards. It has **no default padding**; callers add their own.

**Responsibilities:** A `<div>` with `rounded-card`, `shape-smooth`, 1px
border, `bg-surface`, and `shadow-card`. Accepts `className` to extend/override,
`interactive` (default `false`), and spreads remaining `HTMLAttributes`.
When `interactive` is true it adds `group` plus border, surface, and shadow
feedback on hover and `focus-within`, and a `motion-safe:hover` 2px lift. Static
cards get only the rest shadow and normal border.

**Dependencies / Related files:** Used by `Projects.tsx` with `interactive`
and `className="flex h-full flex-col"`; the project card supplies its own inset
media wrapper and text padding. Used by `Capabilities.tsx` as a static card
with `className="h-full p-6"`.

**Safe to modify:** Adjusting the shared border color/radius/shadow or the
interactive feedback changes both card types where applicable, but capability
cards must remain static. Change the `interactive` logic only if a card
actually contains an interactive action.

**Be careful with:** Because padding was removed from `Card`, any new consumer
must add its own padding (for example `p-6`). Project cards add `px-2 pt-2` for
the media inset and `p-6 pt-5` for the content area.

**What can break:** Low risk — this is a simple presentational wrapper. Do not
put `interactive` on capability cards; they have no action and should not
react.

---

### `components/ui/Tag.tsx`

**Purpose:** The small pill-shaped chip used for tech-stack labels
(Projects) and skill names (Skills).

**Responsibilities:** A `<span>` styled as a rounded, bordered, monospace-
text pill (JetBrains Mono, 13px / 1rem line height) with `whitespace-nowrap`
so short labels stay on one line.

**Dependencies / Related files:** Used by `Projects.tsx` (one per item in
`project.tech`) and `Skills.tsx` (one per item in `category.skills`).

**Safe to modify:** Fully safe to restyle — affects both usages
identically.

**What can break:** Nothing structural; purely visual.

---

### `components/ui/StatusBadge.tsx`

**Purpose:** The small dot + label shown on each project card ("In
progress", "Completed", etc.).

**Responsibilities:** Maps a `Project["status"]` value to a dot color via
the `dotColor` record, then renders a colored dot + the status text in
JetBrains Mono at 13px / 1rem line height. Current mapping: `Completed` uses
the accent dot (`bg-accent`), `In progress` uses `bg-sky-400`, `Actively in
development` uses a green dot (`bg-green-500`), and `Local demo available`
uses the muted gray dot (`bg-muted`).

**Dependencies / Related files:** Imports the `Project` type from
`types/index.ts` — **`dotColor` is a `Record<Project["status"], string>`,
meaning TypeScript enforces that this object has an entry for every status
value in the union.** Used only by `Projects.tsx`.

**Safe to modify:** Changing which statuses map to which dot color is
safe and self-contained.

**Be careful with:** **If you add a new status value to the union in
`types/index.ts`, this file's `dotColor` map must also get a new entry for
it, or the build fails** (TypeScript will report the `Record` is missing a
key) — this is one of the few places where adding a value to that union
has an immediate, required follow-up.

**What can break:** Build failure (not a silent bug) if the status union
and this map ever go out of sync — TypeScript catches it for you.

---

### `components/ui/SectionHeading.tsx`

**Purpose:** The reusable heading pattern used at the top of Projects,
Skills, Capabilities, About, and Contact: an optional monospace index
number + thin rule, the heading text, and an optional description line.

**Responsibilities:** Renders `index` (optional — Contact's heading omits
it, since the page spec didn't call for a number on Contact), `title`
(required), `description` (optional), and `align` (`"left" | "center"` —
only Contact uses `"center"`). The index is JetBrains Mono at 14px (1.25rem
line height), and section headings use responsive Space Grotesk at 32–40px
(`clamp(32px, 0.762vw + 29.03px, 40px)`) with 2.25rem/2.5rem line height.
Projects, Skills, and Capabilities pass only `index` and `title` (no subtitle);
Contact passes `title`, its description, and `align="center"`.

**Dependencies / Related files:** Used by `Projects.tsx` (`index="01"`),
`Skills.tsx` (`index="02"`), `Capabilities.tsx` (`index="03"`),
`About.tsx` (`index="04"`), and `Contact.tsx` (no `index` prop passed).

**Safe to modify:** Text/typography styling changes here apply to every
section heading on the site at once — usually what you want for
consistency.

**Be careful with:** If you reorder sections in `app/page.tsx`, remember to
update the `index="0X"` values passed into each section's `<SectionHeading
/>` call so the numbers stay sequential (this component doesn't
auto-number — each call site hardcodes its own number).

**What can break:** Low risk — worst case is a visually wrong index number
if sections are reordered without updating the props.

---

### `components/ui/IconLink.tsx`

**Purpose:** A social/contact link with a lucide icon and a label.

**Responsibilities:** Looks up an icon component by string name from
`lucide-react`, then renders a real link with a 44px minimum height, icon
(`aria-hidden`), and visible label. Adds `target="_blank"
rel="noopener noreferrer"` only when the `href` starts with `"http"`. There is
no disabled/placeholder rendering anymore.

**Dependencies / Related files:** Used by `Footer.tsx` (Email and GitHub).
Hero no longer renders an icon row, and Contact uses `Button` for its links.

**Safe to modify:** Visual styling. The `icon` prop follows the same
lucide-react naming rule as `data/capabilities.ts`.

**What can break:** An invalid `icon` name silently renders no icon (the label
still shows).

---

### `components/ui/BackToTop.tsx`

**Purpose:** The floating circular button that appears once you scroll
near the footer, and smooth-scrolls back to the top when clicked.

**Responsibilities:** Uses an `IntersectionObserver` (its own, separate
from `useInView.ts`) watching for the element with `id="site-footer"` to
enter the viewport; toggles its own visibility accordingly. Renders a 44px
(`h-11 w-11`) circular control with card shadow tokens and a subtle arrow
nudge. On click, checks `prefers-reduced-motion` and calls
`window.scrollTo({ top: 0, behavior: "smooth" })`, or `"auto"` when reduced
motion is requested.

**Dependencies / Related files:** **Depends on `id="site-footer"` existing
somewhere on the page** — currently set on the `<footer>` element in
`Footer.tsx`. Rendered once, in `app/page.tsx`, outside `<main>`.

**Safe to modify:** The `threshold: 0.2` (how much of the footer must be
visible before the button appears) and the styling are safe to tune.

**Be careful with:** **If you ever rename or remove the `id="site-footer"`
attribute in `Footer.tsx`, this component's observer finds nothing
(`document.getElementById` returns `null`) and the button will simply
never appear — no error, just silently broken.**

**What can break:** As above — a renamed footer ID silently disables the
whole feature.

---

### `components/ui/Reveal.tsx`

**Purpose:** The wrapper component that gives every section its fade-up-
on-scroll entrance. This is the piece that ties `useInView.ts` (the
detection logic) to the `[data-reveal]` CSS (the actual animation) in
`globals.css`.

**Responsibilities:** Wraps `children` in a `<div>`, attaches the
`useInView` ref to it, and sets `data-reveal="visible"` once the element
has scrolled into view (before that, the attribute is simply absent,
which is what makes the CSS start it hidden). Accepts an optional `delay`
(ms) prop, applied as an inline `transitionDelay` — used to stagger
multiple cards in the same section (e.g. each project card gets
`delay={i * 80}`).

**Dependencies / Related files:** Uses `useInView` from
`lib/useInView.ts`. Wraps content inside **every** section component
(`Header.tsx` is the only section that doesn't use it, since it's always
visible at the top and isn't meant to "reveal").

**Safe to modify:** The stagger `delay` values passed at each call site
(in the section files) are safe to tune for pacing.

**Be careful with:** This is a `"use client"` component because it uses
the `useInView` hook. Don't remove the `"use client"` directive — it would
break, since hooks can't run in Server Components.

**What can break:** Removing this wrapper from a section makes that
section render instantly with no animation (harmless) — but removing the
`[data-reveal]` CSS rules from `globals.css` while keeping this component
would leave elements permanently at `opacity: 0` if reduced-motion isn't
active, since the *only* thing that sets opacity back to 1 is that CSS
rule matching the attribute this component sets.

---

## `components/sections/` — Page Sections

Each file here is a single section of the page, matching the finalized
page specification 1:1. All of them import their content from a
`data/*.ts` file and their look-and-feel from `components/ui/`.

### `components/sections/Header.tsx`

**Purpose:** The sticky top navigation bar.

**Responsibilities:** Tracks scroll position (`useEffect` + a `scroll`
event listener) to toggle a blurred/bordered background once the user
scrolls past 8px (`scrolled` state). Renders the "MG" wordmark (from
`site.initials`), the four nav links (from `navItems`), a "Get in Touch"
button, and a hamburger menu that toggles a mobile dropdown below 768px
(Tailwind's `md:` breakpoint). The menu toggle is a `type="button"` control
with `aria-expanded` and `aria-controls="mobile-menu"`, sized 44px; mobile nav
links and menu CTA are also at least 44px tall. The `#mobile-menu` target stays
mounted with the `hidden` attribute while closed (and `md:hidden` on desktop),
so `aria-controls` always resolves while closed links stay out of the
accessibility tree and tab order. The wordmark uses `-mx-2 px-2` so its hit
area reaches 44px wide without shifting the layout.

**Important components:** `Header` — the only exported component. Internal
state: `scrolled` (blur/border toggle), `menuOpen` (mobile menu toggle).

**Dependencies / Related files:** Reads `navItems` and `site.initials` from
`data/site.ts`. Uses `Button` from `components/ui/Button.tsx`. This is a
`"use client"` component (needs `useState`/`useEffect` for scroll
tracking and menu toggling).

**Safe to modify:** The scroll threshold (`window.scrollY > 8`), the mobile
breakpoint (currently Tailwind's `md:`, i.e. 768px), and all styling are
safe to adjust.

**Be careful with:** The nav links' `href`s are anchor IDs (`#projects`,
etc.) that must match `id` attributes on the actual sections — see
`app/page.tsx` notes on reordering sections.

**What can break:** Removing the `"use client"` directive would break the
scroll-tracking and menu-toggle state entirely (Server Components can't
use `useState`).

---

### `components/sections/Hero.tsx`

**Purpose:** Top of page: name, title (Product Engineer), description, location, CTAs, and photo.

**Responsibilities:** Two column layout (stacks on mobile). Left: name in Space Grotesk at 52–76px, title in accent colour at 24–28px, description at 18–19px, location in 13px mono uppercase (appends `.` to `site.location`, rendering `Gorgan, Iran.`), and only the View Projects and Get in Touch buttons. There is no availability pill and no Hero social/contact icon row. Right: the photo (`/images/moeid.png`) in a rounded-feature frame with a soft accent glow behind it, border, card shadow, and progressive squircle smoothing. The photo is shown in full colour.

**Dependencies:** `site` from `data/site.ts`; `Button`, `Reveal`; Next `<Image>`.

**Safe to modify:** Name, title, description (tagline), and location live in `data/site.ts`. The responsive font-size clamps and the frame size are hard coded here; the appended location period is hard coded in `Hero.tsx`.

**Be careful with:** A renamed or missing `moeid.png` fails silently (404 in the browser, no build error).

---

### `components/sections/FloatingIcons.tsx`

**Purpose:** A purely decorative layer of 18 floating tech/brand icons down the
left and right margins of the page, visible only on very wide screens.

**Responsibilities:** Holds an `items` array (name, icon node, Tailwind position
classes such as `left-[8%] top-[4%]`, and an animation delay) and renders each as
a 56px bordered, semi-transparent tile in muted accent colour, bobbing via the
`animate-float` utility. The wrapper is `aria-hidden`, `pointer-events-none`,
`hidden` by default and `2xl:block` (so it does not render below the `2xl`
breakpoint, 1536px), and `motion-reduce:animate-none` turns the bobbing off.
Brand icons come from `simple-icons` (a small internal `Brand` component draws
the icon's SVG `path` with `fill="currentColor"`); four generic icons (`Terminal`,
`Laptop`, `Braces`, `Bot`) come from `lucide-react`. The brands used are Python,
C++, GitHub, Ollama, SQLite, Git, pytest, Telegram, Docker, PostgreSQL,
SQLAlchemy, Django, STMicroelectronics, and LM Studio.

**Dependencies / Related files:** Rendered from `app/page.tsx`, inside the
`relative` wrapper div that surrounds `<main>`. Needs the `float` keyframes and
animation in `tailwind.config.ts` and the `simple-icons` package. It is a Server
Component (no `"use client"`). Positions are percentages of the wrapper's
height, so they spread out or bunch up if the page height changes.

**Safe to modify:** Add, remove, or move items in the `items` array. Safe to
remove entirely: delete the component, its line and import in `app/page.tsx`,
and (if nothing else needs them) the `simple-icons` dependency and the `float`
animation.

**Be careful with:** Each `si*` import must be a real export of the installed
`simple-icons` version. All fourteen currently used exports were checked against
`simple-icons@16.34.0` and exist. A name that does not exist is a build error,
not a silent failure. Some icons (for example STMicroelectronics) are not named
in the Skills section; they are decoration only.

---

### `components/sections/Projects.tsx`

**Purpose:** The Selected Projects grid (2 columns on `sm:` and up, 1
column on mobile).

**Responsibilities:** Maps over `projects` from `data/projects.ts`,
rendering each as an interactive `Card` (`interactive`, `flex h-full flex-col`)
with: an inset 16:9 media plate (inside an `px-2 pt-2` wrapper, using
`rounded-media shape-smooth`), then in the padded content area a status row
(`StatusBadge`) above the title, description, tech `Tag` pills, and a divider
with a 44px-tall "View on GitHub" link plus trailing `ArrowUpRight` nudge.
Each card fades in with a staggered delay (`delay={i * 80}`). `SectionHeading`
receives only `index="01"` and `title="Selected Projects"` (no subtitle);
project-card descriptions remain and use 16px (17px at `sm:`).

**Dependencies / Related files:** Reads `projects` from
`data/projects.ts`. Uses `SectionHeading`, `Card`, `Tag`, `StatusBadge`,
`Reveal` from `components/ui/`, and `ProjectIllustration` from
`ProjectIllustrations.tsx`.

**Safe to modify:** Grid column counts (`sm:grid-cols-2`), spacing, and the
stagger delay multiplier are safe to tune. Card content itself should be
edited in `data/projects.ts`, not here.

**Be careful with:** This file assumes every project has a valid
`illustration` key that exists in `ProjectIllustrations.tsx`'s map —
enforced by TypeScript via the shared union type, so a mismatch is a build
error, not a runtime surprise.

**What can break:** Low risk given the type-checking safety net described
above.

---

### `components/sections/ProjectIllustrations.tsx`

**Purpose:** Renders the image at the top of each project card.

**Responsibilities:** `illustrationSrc` maps each `Project["illustration"]` key to an image in `public/images/projects/` (`shopmate`, `vpnvend`, `mediabot`, `firesystem`, `squarebaby`, plus the pharmacy logo PNG, which is shown whole on a white matte). `ProjectIllustration` renders it with Next `<Image fill>`, alt text noting it is a project preview, and `object-cover`; the pharmacy exception uses `bg-white object-contain p-3`. A subtle motion-safe image scale responds to the parent card's hover (`group-hover:scale-[1.015]`).

**Adding a project image:** (1) add the key to the `illustration` union in `types/index.ts`, (2) add the key and path in `illustrationSrc` here, (3) put the JPG in `public/images/projects/`. Missing step 1 or 2 is a TypeScript error. A missing file only shows up as a 404 in the browser.

---

### `components/sections/Skills.tsx`

**Purpose:** The Skills section — category headings with tag clusters
underneath.

**Responsibilities:** Maps over `skillCategories` from `data/skills.ts`,
rendering each category's name (+ optional 13px mono `note` when set; none is
currently set in the data) followed by a wrapped row of `Tag` chips for that
category's skills. `SectionHeading` receives only `index="02"` and
`title="Skills"` (no subtitle).

**Dependencies / Related files:** Reads `skillCategories` from
`data/skills.ts`. Uses `SectionHeading`, `Tag`, `Reveal`.

**Safe to modify:** Grid column counts (`sm:grid-cols-2 lg:grid-cols-3`)
and spacing are safe. Content changes belong in `data/skills.ts`.

**What can break:** Very low risk — no cross-file type constraints beyond
the basic `SkillCategory` shape.

---

### `components/sections/Capabilities.tsx`

**Purpose:** The "What I Can Build" 5-card grid.

**Responsibilities:** Maps over `capabilities` from
`data/capabilities.ts`, rendering each as a **static** `Card` (no
`interactive` prop) with explicit `p-6` padding, a lucide icon
(looked up dynamically by name string, same pattern as `IconLink.tsx`),
title, and description. There is no closing embedded/hardware note.
`SectionHeading` receives only `index="03"` and `title="What I Can Build"` (no
subtitle); card descriptions inherit the 17px/18px responsive body size.

**Dependencies / Related files:** Reads `capabilities` from
`data/capabilities.ts`. Uses `SectionHeading`, `Card`, `Reveal`.

**Safe to modify:** Grid columns, spacing, icon size — all safe. Content
changes belong in `data/capabilities.ts`.

**Be careful with:** Same dynamic icon-lookup caveat as elsewhere — an
invalid `icon` string in the data file silently renders no icon here, with
no build error.

---

### `components/sections/About.tsx`

**Purpose:** About section: the owner's first person bio plus an illustration.

**Responsibilities:** Two paragraphs of bio text (hard coded in this file, not in `data/`), a small mono line with `site.location` and `site.age`, and an image (`/images/about-graphic.png`, an illustration of a developer workspace, not a photo) inside a bordered card frame with an inset `rounded-media` image plate and progressive squircle smoothing.

**Safe to modify:** Edit the `<p>` tags directly. Swap the image by replacing the file or changing `src`.

---

### `components/sections/Contact.tsx`

**Purpose:** The centered Contact section, rendered as a bordered closing
panel. It is a **Server Component** (no `"use client"`).

**Responsibilities:** Splits `contactLinks` into two groups by `variant` and
renders them inside a compact `max-w-lg` panel (`rounded-card shape-smooth`,
border, `bg-surface`, `p-5 sm:p-6`, `shadow-card`) titled with the description
"Have a project or opportunity in mind? Let's talk." Primary links (Email) are
full-width filled `primary` Buttons; secondary links (Telegram, WhatsApp) are
outlined `secondary` Buttons in a `flex-wrap` row with `grow basis-32`, so
they sit side by side at 390px+ and stack at 320px. There is no divider, no
GitHub link, and no disabled/LinkedIn placeholder. The panel and buttons keep
44px touch targets.

**Dependencies / Related files:** `contactLinks` from `data/contact.ts`;
`SectionHeading` (no `index` prop, Contact has no number; centered);
`Button`; `Reveal`.

**Safe to modify:** Layout/spacing and the compact panel width. Keep the
primary/secondary hierarchy and 44px touch targets.

**What can break:** A typo'd `variant` in the data file makes that link vanish.

---

### `components/sections/Footer.tsx`

**Purpose:** The slim footer row: name, copyright, and two icon links.

**Responsibilities:** Computes the current year with `new Date
().getFullYear()` (so the copyright year updates automatically every year
with no manual edits needed). Renders the name and 13px mono copyright stacked
on the left and the Email/GitHub `IconLink`s on the right. LinkedIn is not
shown. Reserves right padding at `sm+` (`sm:pr-20`) and bottom padding on
mobile (`pb-24`) so the floating BackToTop button does not cover footer
content.

**Dependencies / Related files:** Reads `site.name` and `socialLinks` from
`data/site.ts`. Uses `IconLink`. **Sets `id="site-footer"` on the
`<footer>` element — this is a load-bearing ID that `BackToTop.tsx`
depends on to know when to appear.**

**Safe to modify:** Adding/removing icon links or text styling. Footer links
are defined directly in this file and do not read from `data/contact.ts`.

**Be careful with:** **Do not rename or remove `id="site-footer"`
without also updating `BackToTop.tsx`** — that ID is the only thing
connecting the two files (see `BackToTop.tsx` notes above).

**What can break:** As noted — renaming this ID silently disables the
back-to-top button.

---

## Configuration Files

### `tailwind.config.ts`

**What it controls:** Tailwind's design tokens for this project — which
files Tailwind scans for class names (`content`), future hover gating
(`future.hoverOnlyWhenSupported`), the semantic color palette, radius scale,
card shadows, motion durations/easing, font family mappings, the shared max
page width, and a couple of extra utilities.

**Key sections:**
- `content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"]` — this
  tells Tailwind which files to scan when deciding which CSS to generate.
  **If you add a new folder of components outside `app/` or
  `components/`, you must add it here or its Tailwind classes won't be
  included in the final CSS.**
- `future.hoverOnlyWhenSupported: true` — wraps hover variants in
  `@media (hover: hover) and (pointer: fine)` so touch devices do not get
  stuck hover states. Combined with `motion-safe:` on transforms, hover
  motion is limited to hover-capable non-reduced-motion users.
- `colors`: aliases Tailwind names to the CSS variables in `globals.css`:
  `background`, `surface`, `surface-raised`, `foreground`, `muted`, `subtle`,
  `border`, `border-strong`, `accent`, `accent-dim`, `accent-hover`,
  `accent-pressed`. This is what makes `bg-surface-raised`, `text-subtle`,
  `border-border-strong`, `bg-accent-hover`, etc. work.
- `borderRadius`: maps `media`, `control` (`0.75rem`), `card` (`1.25rem`),
  `feature` (`1.5rem`) to the CSS variables. Pills still use Tailwind's
  `rounded-full`.
- `boxShadow`: `card` and `card-hover` map to `--shadow-card` and
  `--shadow-card-hover`.
- `transitionDuration` / `transitionTimingFunction`: `fast` (140ms), `base`
  (180ms), `slow` (280ms), and `standard` (`cubic-bezier(0.2, 0, 0, 1)`).
- `fontFamily`: `display`/`body`/`mono` map to the CSS variables set by
  `next/font/local` in `layout.tsx`.
- `maxWidth.content: "1120px"` — the shared max-width used by every
  section's outer wrapper (`max-w-content`), controlling the page's
  overall content width.
- `keyframes`/`animation` `float` (a 6s vertical bob) is used by
  `FloatingIcons.tsx` via `animate-float` (disabled under `motion-reduce`).
- `backgroundImage`/`backgroundSize` (`dot-grid`) and `keyframes`/
  `animation` (`fade-up`) are defined but **currently unused** anywhere in
  the codebase — they were scaffolded per the approved mockup's "subtle
  background dot/grid texture used sparingly" note but never applied.
  Safe to use if you want that texture, or safe to delete if you'd rather
  keep the config lean.

**Safe to change:** `maxWidth.content` (changes the site's overall
width), any `colors` alias (they just point at the CSS variables, so change
the variables in `globals.css` instead — changing the names here without
updating `globals.css` and every Tailwind class that uses them is not
recommended), or the radius/shadow/motion scales in sync with
`globals.css`.

**Values with dependencies elsewhere:** The `colors`, `borderRadius`,
`boxShadow`, `transitionDuration`/`TimingFunction`, and `fontFamily` keys
are directly tied to `globals.css` and `layout.tsx` respectively — see
those files' notes for what breaks if they go out of sync.

---

### `postcss.config.js`

**What it controls:** The CSS build pipeline — runs Tailwind's PostCSS
plugin (which turns `@tailwind` directives in `globals.css` into actual
CSS) and Autoprefixer (adds vendor prefixes for browser compatibility).

**Safe to change:** Generally, no reason to touch this for a project this
size. Adding another PostCSS plugin (e.g. `postcss-nesting`) would go
here.

**Values with dependencies elsewhere:** None beyond the implicit
dependency on `tailwindcss` and `autoprefixer` being present in
`package.json`'s `devDependencies`.

---

### `next.config.js`

**What it controls:** Next.js build/runtime behavior.

**Current content:** Just `reactStrictMode: true` (enables extra
development-mode checks for potential bugs — this has no effect on the
production build's behavior, only on dev-mode warnings).

**Safe to change:** Adding config here (redirects, headers, image domains
for external images, etc.) is safe and won't affect existing behavior
unless you're overriding something already set. If you ever load images
from an external domain (not `public/images/`) via `<Image>`, you'll need
to add an `images.remotePatterns` entry here — Next.js blocks
unconfigured external image domains by default.

**Values with dependencies elsewhere:** None currently — this file is
intentionally minimal.

---

### `tsconfig.json`

**What it controls:** TypeScript compiler behavior and the `@/` path
alias used throughout the project (e.g. `import { site } from
"@/data/site"` instead of a relative `../../data/site`).

**Key section:** `"paths": { "@/*": ["./*"] }` — **this is what makes
every `@/...` import in the codebase resolve.** Every single component and
data file uses this alias.

**Safe to change:** Generally leave as-is. `strict: true` enables all of
TypeScript's strictness checks (the codebase is written to satisfy this,
including things like `Record<Project["status"], string>` requiring every
union member to have a value).

**Be careful with:** **Do not remove or change the `@/*` path mapping** —
doing so would break nearly every import statement in the project
simultaneously (every file in `components/`, `data/`, `lib/` imports
something via `@/`).

**Values with dependencies elsewhere:** The `paths` alias must match how
imports are actually written throughout the codebase (currently
consistently `@/data/...`, `@/components/...`, `@/types`, `@/lib/...`).

---

### `package.json`

**What it controls:** Project metadata, npm scripts, and the dependency
list.

**Scripts:**
- `npm run dev` — starts the local development server (hot-reloading).
- `npm run build` — produces the optimized production build.
- `npm run start` — serves the production build (run `build` first).
- `npm run lint` — runs ESLint using the Next.js default config.

**Dependencies:** `next` (`^16.5.3`, lockfile resolves 16.5.3), `react` and
`react-dom` (`^19.3.1`), `lucide-react` (`^0.553.0`, the line-icon library
used throughout `components/`), `simple-icons` (`^16.34.0`, brand-logo SVG
paths used only by `FloatingIcons.tsx`), `@vercel/analytics` (`^2.0.1`,
mounted in `app/layout.tsx`), and the three `@fontsource-variable/*` packages
loaded via `next/font/local`. There is also an `overrides` block that forces
`next`'s `postcss` and `tailwindcss`'s `postcss-selector-parser` to patched
versions. **Dev dependencies:** `typescript` (`^6.0.2`), type packages
(`@types/*`), `tailwindcss` (`^3.4.19`), `postcss`, `autoprefixer`,
`eslint` (`^10.17.0`), `eslint-config-next` (`^16.5.3`).

**Safe to change:** Adding new dependencies for new features is normal and
safe (`npm install <package>` updates this automatically). Bumping patch/
minor versions is generally low-risk.

**Be careful with:** Major-version bumps (e.g. Next.js 14 → 15 or 16, which
`npm audit fix --force` can trigger, as it did during initial setup — see
the terminal log from getting the project running) can introduce breaking
changes to the App Router, `next/font`, or `next/image` APIs used
throughout this codebase. If you run `npm audit fix --force`, re-check
that `npm run build` still succeeds afterward, since it can silently jump
several major versions at once.

**What can break:** Removing a dependency that's still imported somewhere
(e.g. removing `lucide-react` while `IconLink.tsx`/`Capabilities.tsx`
still `import * as Icons from "lucide-react"`) breaks the build
immediately with a clear "module not found" error.

---

## Generated / Do-Not-Hand-Edit Files

These files are grouped together because they're either fully
auto-generated or third-party lockfiles. **Don't hand-edit these** — let
the tooling manage them.

- **`package-lock.json`** — Auto-generated by `npm install`/`npm audit
  fix`. Records exact resolved versions of every dependency (direct and
  transitive) so installs are reproducible. Regenerated automatically
  whenever you run `npm install` after changing `package.json`.
- **`next-env.d.ts`** — Auto-generated by Next.js on first run. Contains
  the literal comment "This file should not be edited." Provides ambient
  TypeScript types for Next.js-specific globals.
- **`.next/`** (not present in the delivered zip, created by `npm run
  dev`/`npm run build`) — Next.js's build output/cache directory.
  Safe to delete anytime (`rm -rf .next`) — it regenerates on the next
  `dev`/`build` run. Already excluded via `.gitignore`.
- **`node_modules/`** (not present in the delivered zip, created by `npm
  install`) — all installed dependencies. Never hand-edit anything inside
  here; changes are lost on the next `npm install` and won't be shared
  with anyone else who clones the project. Already excluded via
  `.gitignore`.

---

## `public/images/`

> **Resolved:** an earlier version of `.gitignore` contained
> `public/images/Moeid.png`, which could cause Git on Windows
> (case-insensitive) to ignore the hero photo `moeid.png`. The current
> `.gitignore` no longer has that line (it ignores `/node_modules`, `/.next/`,
> `/out/`, `/build`, `.DS_Store`, `*.pem`, debug logs, `.env*.local`,
> `*.tsbuildinfo`, `next-env.d.ts` and `docs/moeid-portfolio.zip`). If the
> photo ever goes missing after deploying, run
> `git check-ignore -v public/images/moeid.png` to confirm.

- **`moeid-placeholder.svg`** — a grey silhouette placeholder. Not referenced by
  any component at the moment.

- **`moeid.png`** — the hero photo, referenced by `components/sections/
  Hero.tsx`'s `<Image src="/images/moeid.png" ...>`. Replacing this file
  (keep the same filename, or update the `src` path in `Hero.tsx` if you
  rename it) is the only step needed to change the hero photo.
- **`og-image.png`** — the designed 1200×630 Warm Precision social-share
  preview (opaque sRGB PNG): `#0f0f12` background with a restrained amber
  corner glow, `PORTFOLIO` eyebrow, `Moeid Ghiady` in Space Grotesk,
  `Product Engineer` in Inter with amber accent, and the approved supporting
  line in muted Inter. Referenced by `app/layout.tsx`'s explicit
  `openGraph.images` and `twitter.images` descriptors (1200×630, `image/png`,
  alt text). Replacing this file keeps the same path; external platforms may
  cache old previews until their crawlers refresh.

---

## How the Files Work Together

**Static/config layer** (read once, at build time, by the tooling):

```
tsconfig.json  ──►  enables the "@/" import alias used everywhere
tailwind.config.ts ──► reads CSS variables from globals.css by name
postcss.config.js  ──► wires Tailwind + Autoprefixer into the CSS build
next.config.js     ──► Next.js build/runtime settings (currently minimal)
```

**Content → rendering flow** (the actual page-building pipeline):

```
data/*.ts (typed content)
  ↓  imported by
components/sections/*.tsx (one file per section, maps data → JSX)
  ↓  built from
components/ui/*.tsx (shared Button/Card/Tag/SectionHeading/IconLink/etc.)
  ↓  styled by
tailwind classes, resolving to → app/globals.css design tokens
  ↓  composed in order by
app/page.tsx
  ↓  wrapped by
app/layout.tsx (fonts, <head> metadata, global CSS import)
  ↓  rendered as
the final HTML page
```

**Concretely, for one section (Projects) as a worked example:**

```
types/index.ts          defines what a "Project" object must look like
  ↓
data/projects.ts         the actual project objects, typed against Project
  ↓
components/sections/Projects.tsx    maps over the array
  ↓  each card uses
components/ui/Card.tsx, Tag.tsx, StatusBadge.tsx, Reveal.tsx
components/sections/ProjectIllustrations.tsx  (looked up by project.illustration)
  ↓  all styled via
tailwind classes → app/globals.css design tokens
```

**The scroll-reveal animation, across three files:**

```
lib/useInView.ts     (IntersectionObserver logic — detects visibility)
  ↓  used by
components/ui/Reveal.tsx   (sets data-reveal="visible" attribute)
  ↓  styled by
app/globals.css   ([data-reveal] / [data-reveal="visible"] CSS rules
                    actually perform the fade-up transition)
```

---

## Where to Make Common Changes

| If I want to change...                                   | Modify this file                                   | Relevant section |
|------------------------------------------------------------|------------------------------------------------------|---------------------|
| My name, title, tagline, location, age                     | `data/site.ts`                                        | `site` object |
| Email / Telegram / WhatsApp / GitHub URLs                  | `data/site.ts`                                         | `socialLinks` |
| Header nav links                                            | `data/site.ts`                                          | `navItems` |
| Page `<title>` / meta description / share-preview text      | `data/site.ts` (name, title, description) + `app/layout.tsx` (title separator and structure) | `site.name`/`title`/`description`, `metadata` |
| A project's title, description, tech list, GitHub link, status | `data/projects.ts`                                   | the matching project object |
| Adding a project (with a new illustration)                   | `types/index.ts`, `ProjectIllustrations.tsx`, `data/projects.ts` | see "Be careful with" notes on each |
| Reordering/removing project cards                            | `data/projects.ts`                                     | array order |
| A project card's image                                        | replace the file in `public/images/projects/` + `components/sections/ProjectIllustrations.tsx` | `illustrationSrc` map / `showWhole` exception |
| Skill categories or individual skills                         | `data/skills.ts`                                        | `skillCategories` |
| "What I Can Build" card text                                  | `data/capabilities.ts`                                  | `capabilities` |
| "What I Can Build" card icons                                 | `data/capabilities.ts`                                  | `icon` field (must be a valid `lucide-react` export name) |
| Contact section buttons/links, or which are primary/secondary | `data/contact.ts`                                        | `contactLinks` |
| Contact panel layout/hierarchy (primary + secondary row)       | `components/sections/Contact.tsx`                        | compact `max-w-lg` panel; `grow basis-32` secondary row |
| Site-wide body size / responsive typography baseline          | `app/globals.css` (`body`) + component classes          | 17px base, 18px at 1024px+; hero/heading clamps in `Hero.tsx`/`SectionHeading.tsx` |
| About section bio paragraphs                                    | `components/sections/About.tsx`                        | the two `<p>` tags (hardcoded here, not in `data/`) |
| About section illustration                                      | `components/sections/About.tsx` + replace `public/images/about-graphic.png` | `<Image src="/images/about-graphic.png">` |
| Footer content/links (Email + GitHub only)                       | `components/sections/Footer.tsx` (structure) + `data/site.ts` (values) | — |
| Hero photo                                                        | replace `public/images/moeid.png`, and/or `Hero.tsx`'s `src` | — |
| Hero portrait frame/radius/shadow                                 | `components/sections/Hero.tsx`                        | `rounded-feature`, `shadow-card`, `shape-smooth` |
| Site-wide colors (background, accent colour, text, borders)          | `app/globals.css`                                       | the `--color-*` variables (and matching names in `tailwind.config.ts`) |
| Shared radii / card shadows / motion durations                      | `app/globals.css` (values) + `tailwind.config.ts` (names) | `--radius-*`, `--shadow-*`, `--duration-*`, `--ease-standard` |
| Squircle corner smoothing on/off for a component                    | the component's class list (`shape-smooth`)            | `.shape-smooth` in `app/globals.css` |
| Site-wide colors (background, accent colour, text, borders)          | `app/globals.css`                                       | the `--color-*` variables |
| Fonts                                                                | `app/layout.tsx` (which fonts load) + `tailwind.config.ts` (`fontFamily` mapping) | — |
| Overall page width / how wide the content column is                 | `tailwind.config.ts`                                    | `maxWidth.content` |
| Section order                                                         | `app/page.tsx`                                           | JSX order inside `<main>` |
| Section heading index numbers ("01", "02"...)                        | each section file's `<SectionHeading index="..." />` call | — |
| Button/Card/Tag/etc. shared visual style                              | the matching file in `components/ui/`                  | — |
| Scroll-reveal animation speed/distance                                | `app/globals.css`                                         | `[data-reveal]` transition properties |
| Scroll-reveal trigger sensitivity (how much must be visible)           | `lib/useInView.ts`                                        | `threshold` default |
| Back-to-top button appearance/position                                | `components/ui/BackToTop.tsx`                             | — |
| Favicon                                                                  | replace `app/icon.svg`                                  | — |
| Floating background icons (add/remove/move)                              | `components/sections/FloatingIcons.tsx`                 | the `items` array |
| Vercel Analytics on/off                                                  | `app/layout.tsx` (+ `package.json` dependency)          | `<Analytics />` |
| Social share preview image                                              | replace `public/images/og-image.png` (1200×630 PNG); metadata descriptors in `app/layout.tsx` | — |
| Canonical site URL (for metadata)                                       | `data/site.ts`                                             | `site.url` |
| npm scripts (dev/build/start/lint)                                       | `package.json`                                             | `scripts` |
| Adding a new dependency                                                   | `npm install <package>` (updates `package.json` + lockfile automatically) | — |

---

## Important Warnings

**Files where a mistake breaks the whole build (TypeScript errors), not
just one section:**
- `types/index.ts` — every `data/*.ts` file is type-checked against these
  interfaces. Removing a required field or a union member that's still
  referenced elsewhere fails the build immediately.
- `tsconfig.json`'s `"@/*": ["./*"]` path alias — removing this breaks
  essentially every import in the project at once.
- `data/site.ts`'s `url` field — must stay a valid absolute URL, or
  `new URL(site.url)` in `app/layout.tsx` throws at build time.

**Files where a mistake fails silently (no error, just visibly wrong or
missing content) — double-check these visually after editing:**
- Any `icon` string in `data/capabilities.ts` or `data/contact.ts` — an
  invalid lucide-react name renders no icon, no warning.
- `data/contact.ts`'s `variant` field — a typo'd value means that link
  just doesn't appear anywhere on the page.
- `ProjectIllustrations.tsx`'s `illustrationSrc` paths and
  `Hero.tsx`/`About.tsx` image `src` paths — a missing/renamed image in
  `public/images/` 404s in the browser, not at build time.

**Files with a "hidden" cross-file dependency that's easy to break by
renaming something:**
- `Footer.tsx`'s `id="site-footer"` ↔ `BackToTop.tsx`'s
  `document.getElementById("site-footer")` — these must match exactly, and
  nothing will warn you if they don't.
- Each section's `id="..."` ↔ `data/site.ts`'s `navItems` `href`s (and the
  Hero's "View Projects"/"Get in Touch" button `href`s, which point at
  `#projects`/`#contact` directly) — a renamed section ID silently breaks
  that specific nav link (it'll just stop scrolling anywhere).
- `app/globals.css`'s `--color-*`, `--radius-*`, `--shadow-*`, and motion
  variable names ↔ `tailwind.config.ts`'s theme aliases — both must stay in
  sync by name.

**Don't hand-edit:** `package-lock.json`, `next-env.d.ts`, and (once
created locally) the `.next/` and `node_modules/` folders — see the
"Generated / Do-Not-Hand-Edit Files" section above.

---

## Known Drift and Open Items (as of 2026-12-25)

1. **Docs consolidated:** all planning and decision notes now live in `docs/project_context.md`. This file is the code map only.
2. **Warm Precision typography and contact layout:** Option A typography uses Space Grotesk headings, Inter body/UI, JetBrains Mono technical metadata, with hero name 52–76px, hero title 24–28px, hero description 18–19px, section headings 32–40px, project descriptions 16–17px, body 17–18px, buttons 16px, metadata 13–14px. Contact is a compact `max-w-lg` bordered panel with Email as the full-width primary button and Telegram/WhatsApp as secondary buttons in a responsive row; GitHub is not in Contact and LinkedIn is not shown anywhere. Footer links are Email and GitHub.
3. **Page title separator:** the title template uses two plain spaces (no em dash by design). Optional: add a pipe, colon or hyphen in `title`, `openGraph.title`, `twitter.title` in `app/layout.tsx`.
4. **Skills:** six categories on the site. "Digital Logic / FPGA (Quartus II, basic)" is intentionally not shown unless added later.
5. **`data/site.ts`:** the WhatsApp number is public on purpose (via `wa.me`). The formerly stale `TODO` comment has been removed.
6. **Hero:** no availability pill and no Hero social/contact row; only View Projects and Get in Touch buttons remain. Selected Projects, Skills, and What I Can Build have no subtitle; there is no closing embedded/STM32 line under What I Can Build.
7. **Unused code and config:** `dot-grid` and `fade-up` in `tailwind.config.ts`, `moeid-placeholder.svg`, `site.university`, and the SVG favicon path comments.
8. **Social preview:** `public/images/og-image.png` is the final designed 1200×630 Warm Precision PNG (the initial placeholder was replaced), referenced by explicit Open Graph/Twitter image descriptors in `app/layout.tsx`. External platform caches may retain older previews until refreshed.
9. **Dependencies:** current baseline is `next` 16.5.3, React 19.3.1, Tailwind 3.4.19. Keep `eslint-config-next` on the same major as `next` and re-run `npm run lint` and `npm run build` after upgrades.
10. **Site URL:** `site.url` points at the Vercel address. Update it if a custom domain is added.
