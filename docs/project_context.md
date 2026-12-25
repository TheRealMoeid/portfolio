# Portfolio Project Context

Single source of truth for decisions on Moeid Ghiady's portfolio site. For the code map see `PROJECT_FILE_GUIDE.md`. Treat anything here as final unless the owner asks to change it.

## 1. Purpose and philosophy

One page that shows clients and employers who Moeid is, what he can build, proof through real projects, and how to contact him. Order of importance: who I am, what I can build, proof, contact.

Principles: honest (no inflated seniority or results), concrete, evidence over claims, concise, expandable. Never invent features, technologies or experience. Not a CV and not a copy of any reference site.

## 2. Stack

Next.js (App Router, `^16.5.3`; lockfile resolves 16.5.3), React 19.3.1, TypeScript 6.0.2, Tailwind CSS 3.4.19, `lucide-react` icons, `simple-icons` (floating decorative icons only), `@vercel/analytics`. Fonts self-hosted via `next/font/local`: Space Grotesk (display), Inter (body), JetBrains Mono (index numbers, tags). No animation library: a small `useInView` hook plus CSS gives the fade up reveal. Data driven: content lives in typed files in `data/`, rendered by section components. Deployed on Vercel.

## 3. Content rules

- No em dashes in site copy.
- No Instagram, GPA or grades. University name only if used. Age and general location kept brief.
- Phone number is exposed only through the WhatsApp `wa.me` link, by the owner's choice.
- Java is not listed as a skill.
- Team projects are credited as team projects.

## 4. Page structure (single page)

Header (sticky, MG wordmark, nav, Get in Touch), Hero, Selected Projects (01), Skills (02), What I Can Build (03), About (04), Contact, Footer with back to top button. Floating tech icons show only on screens 1536px and wider.

## 5. Visual style

Dark editorial theme (Warm Precision): near-black background, off-white text, amber `#d97706` accent, thin 1px borders, and restrained surface/border interaction tokens defined in `globals.css` and mapped in `tailwind.config.ts`. Shared scale: media/control radius 0.75rem, card radius 1.25rem, feature radius 1.5rem, full-round pills; card rest/hover shadows with a contact shadow and subtle rim highlight; motion 140/180/280ms on `cubic-bezier(0.2, 0, 0, 1)`. Corner smoothing is opt-in progressive enhancement via `.shape-smooth`; `corner-shape: squircle` is applied only under `@supports`, while standard `border-radius` remains the cross-browser fallback. Project cards are interactive (`Card interactive`) with hover/focus-within border, surface, and shadow feedback plus a hover-only motion-safe 2px lift; capability cards stay static. Contact is a bordered closing panel with primary/secondary buttons and a neutral unavailable LinkedIn link. Monospace section index numbers, no glassmorphism, no neon, no bento layout, no animation library. Hero has the only real photo of the owner; About uses an illustration; each project card has an inset 16:9 media plate and project cards show status, title, description, tags, then a GitHub action link.

## 6. Final copy

**Hero:** Moeid Ghiady, "Software Developer & Computer Engineering Student". Tagline: "I build practical software, automation tools, Telegram applications, and AI-powered solutions." Buttons: View Projects, Get in Touch. Pill: "Available for work".

**About:** first person text in `About.tsx` (owner's own wording, authoritative).

**Skills (`data/skills.ts`):** Programming (Python, C, C++); Backend / APIs (includes Django); AI; Databases / Data (marked "Still developing"); Infrastructure / Tools; Embedded. Dropped for lack of evidence: FSM/RBAC style jargon, networking protocol specifics. Digital Logic / FPGA (Quartus II, basic) is optional, not on the site.

**Capabilities (`data/capabilities.ts`):** Telegram Bot Development, AI-Powered Applications, Backend & Business Logic, Database-Backed Systems, Automation Tools, plus one quiet closing line about embedded and STM32 work.

**Contact:** Email and Telegram (primary), WhatsApp and GitHub (secondary), LinkedIn shown as unavailable until a profile exists. Footer: name, copyright, Email, GitHub, LinkedIn placeholder.

## 7. Projects

| Project | What it is | Notes |
|---|---|---|
| ShopMate Agent (`ai-store-assistant`) | Telegram shopping assistant where an LLM guides buyers; tool calls force real actions, with a retry limit | Python, aiogram, OpenAI SDK, Groq, Ollama, asyncio. Runs locally, not publicly deployed |
| VPN Vend (`V2Ray-sales-telegram-bot`) | End to end V2Ray config store on Telegram: orders, bank transfer receipts, admin tools, auto delivery | Python, Aiogram 3, PostgreSQL, SQLAlchemy async, Alembic, Docker. Stable, still in progress |
| Media Download Bot (`media-download-telegram-bot`) | Modular bot that downloads YouTube and Instagram videos with yt-dlp, quality choice, Persian/English | python-telegram-bot, SQLite, FFmpeg. Actively in development. Known issue: YouTube anonymous download not working yet |
| Smart Fire Management System (`stm32_Smart_Fire_System_Management`) | STM32F411 fire detection on a bare metal state machine (not FreeRTOS) with gas, temperature, flame sensors and LCD | Two person course project with Navid Rostami. Moeid built the temperature/water pump and gas/valve subsystems, the PowerPoint and the lab report |
| Square Baby (`Square_Baby`) | C++/SDL2 survival game: collect health items to grow, avoid hazards | From the programming fundamentals course. Completed |
| Agricultural Pharmacy (`agricultural-pharmacy`) | Persian language Django and PostgreSQL site for a plant protection pharmacy | Early development. Card image is the pharmacy logo (`public/images/projects/pharmacy.png`, shown whole with `object-contain`) |

## 8. Status and open items

- v1 built and live on Vercel.
- Open: OG image (`og-image.png`, 1200x630) is missing or a placeholder and is referenced by `app/layout.tsx`, optional title separator, LinkedIn profile, custom domain, stale `TODO` comment in `data/site.ts`, pharmacy card image may want a dark style illustration.
- Dependency baseline: Next.js 16.5.3, React 19.3.1, Tailwind CSS 3.4.19. Keep `eslint-config-next` on the same major as `next` and re-run `npm run lint` and `npm run build` after upgrades.

## 9. Working rules for any AI helper

Read this file and the file guide first. Do not change the stack or finalized decisions silently. Do not fabricate project details. Keep changes small and update these docs when behaviour changes.
