<div align="center">

# DevWithSubh — Portfolio & Field Notes

**Personal portfolio and technical notes site for [Subhajit Paramanik](https://realsubh.dev) — Full-Stack Developer & Builder from Kolkata.**

Built with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, GSAP ScrollTrigger, CSS 3D voxels, and a custom WebGL particle figure.

<p>
  <a href="https://realsubh.dev"><img src="https://img.shields.io/badge/Live-realsubh.dev-22c55e?style=flat-square&labelColor=0b0d12" alt="Live Site: realsubh.dev" /></a>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-15-38bdf8?style=flat-square&labelColor=0b0d12&logo=nextdotjs&logoColor=white" alt="Next.js 15" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19-38bdf8?style=flat-square&labelColor=0b0d12&logo=react&logoColor=38bdf8" alt="React 19" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-22c55e?style=flat-square&labelColor=0b0d12&logo=typescript&logoColor=white" alt="TypeScript 5" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&labelColor=0b0d12&logo=tailwindcss&logoColor=38bdf8" alt="Tailwind CSS v4" /></a>
  <a href="https://gsap.com/"><img src="https://img.shields.io/badge/GSAP-3.12-22c55e?style=flat-square&labelColor=0b0d12" alt="GSAP 3.12" /></a>
</p>

<p>
  <a href="https://realsubh.dev"><strong>Live Website</strong></a> ·
  <a href="#screenshots">Screenshots</a> ·
  <a href="#features">Features</a> ·
  <a href="#design-system--stack">Stack</a> ·
  <a href="#project-structure">Structure</a> ·
  <a href="#local-development">Run Locally</a>
</p>

</div>

---

<p align="center">
  <a href="https://realsubh.dev">
    <img src="docs/screenshots/hero.png" alt="realsubh.dev Hero Section" width="100%" />
  </a>
</p>

> **Live deployment:** [https://realsubh.dev](https://realsubh.dev) · **Blog:** [https://realsubh.dev/blog](https://realsubh.dev/blog)
>
> *Note: The hero screenshot above was captured in a headless browser without WebGL support, so the interactive right-side WebGL Particle Agent bust renders live on [realsubh.dev](https://realsubh.dev) and hardware-accelerated browsers.*

---

## Overview

**DevWithSubh** (`realsubh.dev`) is a dark, voxel-inspired developer portfolio and engineering field log built around fast load times, low CPU overhead, and tactile interaction. It combines:

- A **deepslate pixel-cyber aesthetic** inspired by low-poly voxels with crisp emerald (`#22c55e`), diamond (`#38bdf8`), and redstone (`#ef4444`) accents.
- An **interactive WebGL Particle Agent** in the hero supporting five distinct states (`Idle`, `Thinking`, `Research`, `Review`, `Reading`).
- A **custom HTML5 Canvas2D ambient backdrop** with drifting voxel particles, grid pulse waves, and subtle radial lighting.
- A **structured, type-safe technical blog (`/blog`)** with live search, category filters, syntax-highlighted code blocks, risk breakdowns, and a sticky Table of Contents.
- An **in-app PDF Resume modal** with inline preview, new-tab open, and one-click download.
- **Hardened HTTP security headers** configured directly in `next.config.ts`.

---

## Screenshots

### Portfolio Showcase

<p align="center">
  <img src="docs/screenshots/projects.png" alt="Projects section showcasing Aakriti Boutiques, LarpCheck, and Luna Desk Buddy" width="100%" />
  <br />
  <sub><strong>Projects Section</strong> — Pointer-tracking spotlight cards with 3D perspective tilt, floating wireframe voxel cubes, stack tags, and direct links.</sub>
</p>

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/about.png" alt="About and Education section with inline Resume slot" width="100%" />
      <p align="center"><sub><strong>01 / About &amp; Education</strong> — Bio, academic status, and embedded Resume card with View / Download actions.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/stack.png" alt="Tech Stack and Inventory section" width="100%" />
      <p align="center"><sub><strong>02 / Inventory &amp; Stack</strong> — Three-column breakdown across Frontend, Backend/Data/Auth, and Core Workflow.</sub></p>
    </td>
  </tr>
</table>

### Contact, FAQ & Inline Resume Viewer

<p align="center">
  <img src="docs/screenshots/faq.png" alt="Freelance FAQ section matching Schema.org FAQPage structured data" width="100%" />
  <br />
  <sub><strong>04 / Freelance &amp; FAQ</strong> — Native accessible accordion answering common freelance inquiries, mirrored 1:1 in <code>FAQPage</code> JSON-LD.</sub>
</p>

<p align="center">
  <img src="docs/screenshots/contact.png" alt="Contact footer with one-click email copy and links" width="100%" />
  <br />
  <sub><strong>05 / Contact</strong> — Direct mailto action, one-click clipboard copy with feedback state, GitHub, X, phone, location card, and quick crawl links.</sub>
</p>

<table>
  <tr>
    <td width="64%" valign="top">
      <img src="docs/screenshots/resume-modal.png" alt="Inline PDF Resume modal viewer" width="100%" />
      <p align="center"><sub><strong>Inline Resume Modal</strong> — Same-origin <code>/resume.pdf</code> preview with Escape-key dismissal, Open Tab, and Download CV buttons.</sub></p>
    </td>
    <td width="36%" valign="top">
      <img src="docs/screenshots/mobile-hero.png" alt="Mobile responsive layout of the Hero section" width="100%" />
      <p align="center"><sub><strong>Mobile View</strong> — Responsive typography, collapsible navigation drawer, and touch-friendly controls.</sub></p>
    </td>
  </tr>
</table>

### Field Notes & Technical Blog (`/blog`)

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/blog-index.png" alt="Blog index with search input and category filter pills" width="100%" />
      <p align="center"><sub><strong>Blog Index (<code>/blog</code>)</strong> — Client-side search, category filter pills, reading-time estimates, and featured note cards.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/blog-post.png" alt="Blog article page with sticky Table of Contents" width="100%" />
      <p align="center"><sub><strong>Article View (<code>/blog/[slug]</code>)</strong> — Editorial typography, tag badges, and scroll-synced Table of Contents.</sub></p>
    </td>
  </tr>
</table>

<p align="center">
  <img src="docs/screenshots/blog-post-code.png" alt="Syntax-highlighted code block with copy button inside blog post" width="100%" />
  <br />
  <sub><strong>Code Blocks &amp; Guides</strong> — Custom numbered code viewer with filename header, language badge, copy-to-clipboard button, and structured callouts.</sub>
</p>

---

## Features

| Area | Details |
| :--- | :--- |
| **Animated Shutter Intro** | Staggered 5-panel vertical deepslate shutter with segmented progress bar (`SplashIntro` on `/`, faster `BlogSplashIntro` on `/blog`). Remembers visit per session via `sessionStorage`, includes a **Skip** button / `Esc` shortcut, and skips immediately when `prefers-reduced-motion: reduce` is enabled. |
| **WebGL Particle Agent** | Custom dependency-free WebGL particle figure (`src/components/ui/particle-agent.tsx`) dynamically loaded client-side (`ssr: false`) with 5 selectable states (`Idle`, `Thinking`, `Research`, `Review`, `Reading`). Caps DPR at `1.5`, pauses on `visibilitychange`, and sleeps springs once settled to keep CPU usage low. |
| **Ambient Voxel Canvas** | Full-viewport Canvas2D background (`VoxelCanvas.tsx`) rendering floating hollow/filled voxel particles, subtle grid lines, and periodic radial pulse waves in emerald, diamond, and redstone palettes. |
| **Scroll Choreography** | Powered by **GSAP ScrollTrigger** inside `gsap.matchMedia()` — multi-layer vertical parallax (`data-parallax-speed`), scroll-rotating CSS 3D wireframe cubes (`FloatingVoxelCube`), lead reveals, and staggered card entrances. |
| **Interactive Cards & Cursor** | Project cards apply lightweight direct-DOM 3D perspective tilt and pointer-tracking radial wash (zero React re-renders). Fine-pointer desktop devices get a glowing pixel cursor (`PixelCursor.tsx`) without breaking touch ergonomics. |
| **Type-Safe Blog Engine** | Articles live in `src/data/posts.ts` as structured blocks (`paragraph`, `callout`, `risk-list`, `list`, `code`). Supports automatic reading-time estimation, category filtering, keyword search, Table of Contents tracking, and custom copyable code blocks. |
| **Inline Resume Viewer** | Opens `public/resume.pdf` directly inside an accessible modal (`role="dialog"`, `aria-modal="true"`, Escape close, scroll lock) with direct open-in-tab and download buttons. |
| **SEO & AI Discovery** | Centralized metadata (`src/lib/seo.ts`), canonical URLs, `robots.txt` welcoming search and AI crawlers, dynamic `sitemap.xml`, `manifest.webmanifest`, `llms.txt` / `llms-full.txt`, Open Graph/Twitter cards, branded `icon.svg` & app icons, and Schema.org JSON-LD (`WebSite`, `ProfilePage`, `Person`, `ProfessionalService`, `ItemList`, `FAQPage`, `Blog`, `TechArticle`, `BreadcrumbList`). |
| **Accessibility First** | Semantic landmarks, skip-to-content link, crisp `:focus-visible` emerald outlines, ARIA labels/roles on interactive controls, and comprehensive `prefers-reduced-motion` fallbacks across CSS, GSAP, splash screens, and WebGL. |

---

## Featured Projects Shown on the Site

| # | Project | Type | Stack | Link |
| :-: | :--- | :--- | :--- | :--- |
| `01` | **Aakriti Boutiques** | Freelance Client Build | Next.js, HTML, CSS, JavaScript, SEO, Search Console | [aakritiboutiques.in](https://aakritiboutiques.in) |
| `02` | **LarpCheck** | Web Application | Next.js, React 19, TypeScript, Tailwind CSS v4 | [github / LarpCheck](https://github.com/fullstackwithsubhajit/LarpCheck) |
| `03` | **Luna (Desk Buddy)** | IoT Hardware & Software | IoT, Hardware Integration, Embedded Logic | [x / @devwithsubhajit](https://x.com/devwithsubhajit/status/2124405762344755308) |

---

## Design System & Stack

### Core Dependencies

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, `reactStrictMode: true`)
- **UI & Runtime:** [React 19](https://react.dev/) & [TypeScript 5](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) via `@tailwindcss/postcss`
- **Motion:** [GSAP 3.12](https://gsap.com/) (`ScrollTrigger`) + custom compositor-only CSS transitions
- **Icons:** [Lucide React](https://lucide.dev/)
- **Linting:** [ESLint 9](https://eslint.org/) with `eslint-config-next`

### Typography (`next/font/google`)

| Role | Font | CSS Variable |
| :--- | :--- | :--- |
| **Display / Headings** | `Pixelify Sans` | `--font-pixelify-sans` |
| **Body Copy** | `DM Sans` | `--font-dm-sans` |
| **Code / Labels / UI** | `JetBrains Mono` | `--font-jetbrains-mono` |

### Color Tokens

| Token | Hex | Usage |
| :--- | :--- | :--- |
| `deepslate` | `#0b0d12` | Primary page background |
| `deepslate-mid` | `#10141c` | Elevated controls & secondary panels |
| `deepslate-top` | `#161c28` | Surface highlights |
| `starlight` | `#f1f5f9` | Primary headings & high-contrast text |
| `ash` | `#94a3b8` | Body & secondary text |
| `emerald-glow` | `#22c55e` | Primary CTAs, active nav, status & focus rings |
| `diamond` | `#38bdf8` | Secondary highlights, links & blog accents |
| `redstone` | `#ef4444` | Hardware/warning accents & risk indicators |

---

## Security Headers

Configured in [`next.config.ts`](next.config.ts) across all routes (`/(.*)`):

- `poweredByHeader: false` — hides the `X-Powered-By: Next.js` response header.
- `compiler.removeConsole` — strips `console.*` statements in production builds.
- `X-Frame-Options: SAMEORIGIN` — blocks external clickjacking while keeping the same-origin `/resume.pdf` iframe preview working inside `ResumeModal`.
- `X-Content-Type-Options: nosniff` — prevents browser MIME-type sniffing.
- `Referrer-Policy: strict-origin-when-cross-origin` — protects query parameters and tokens from leaking to third-party origins.
- `Strict-Transport-Security: max-age=63072000` — enforces HTTPS connections (two-year max-age).
- `Permissions-Policy: camera=(), microphone=(), geolocation=()` — disables unused browser sensor APIs.
- `Content-Security-Policy-Report-Only` — safely monitors script, style, font, image, and connection policies before promoting to enforcing mode.

---

## Project Structure

```text
Portfolio_of_subh/
├── docs/
│   └── screenshots/              # README showcase images
├── public/
│   ├── apple-touch-icon.png
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── llms.txt                  # Concise AI assistant context
│   ├── llms-full.txt             # Detailed AI assistant dossier
│   ├── og-image.png              # 1200x630 Open Graph & Twitter card
│   └── resume.pdf                # Served statically for inline modal & download
├── src/
│   ├── app/
│   │   ├── blog/
│   │   │   ├── [slug]/page.tsx   # Dynamic article reader route
│   │   │   ├── layout.tsx        # Blog layout wrapper with BlogSplashIntro
│   │   │   └── page.tsx          # /blog index route
│   │   ├── globals.css           # Tailwind v4 theme tokens, voxel panels & animations
│   │   ├── icon.svg              # Vector pixel-voxel favicon
│   │   ├── layout.tsx            # Root metadata, canonicals, OG/Twitter & fonts
│   │   ├── manifest.ts           # Web App Manifest (/manifest.webmanifest)
│   │   ├── not-found.tsx         # Branded 404 page
│   │   ├── page.tsx              # Main portfolio landing page (/)
│   │   ├── robots.ts             # Crawl rules (/robots.txt)
│   │   └── sitemap.ts            # Dynamic XML sitemap (/sitemap.xml)
│   ├── components/
│   │   ├── blog/
│   │   │   ├── BlogCard.tsx
│   │   │   ├── BlogFooter.tsx
│   │   │   ├── BlogIndexClient.tsx
│   │   │   ├── BlogPostContent.tsx
│   │   │   ├── BlogSplashIntro.tsx
│   │   │   ├── CodeBlock.tsx
│   │   │   └── TableOfContents.tsx
│   │   ├── ui/
│   │   │   └── particle-agent.tsx  # Dependency-free WebGL particle figure
│   │   ├── AboutSection.tsx
│   │   ├── ContactSection.tsx
│   │   ├── FaqSection.tsx
│   │   ├── FloatingVoxelCube.tsx
│   │   ├── HeroSection.tsx
│   │   ├── JsonLd.tsx
│   │   ├── Navbar.tsx
│   │   ├── PixelCursor.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ResumeModal.tsx
│   │   ├── ScrollChoreography.tsx
│   │   ├── SplashIntro.tsx
│   │   ├── StackSection.tsx
│   │   ├── VoxelBackdrop.tsx
│   │   └── VoxelCanvas.tsx
│   ├── data/
│   │   ├── portfolio.ts          # Profile, nav links, education, stack & projects
│   │   └── posts.ts              # Structured blog posts & reading-time helper
│   └── lib/
│       └── seo.ts                # Canonical URLs, keywords & JSON-LD builders
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

---

## Local Development

### Prerequisites

- **Node.js** 18.18+ (20+ recommended)
- **pnpm** (or `npm` — both lockfiles are included)

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/fullstackwithsubhajit/Portfolio_of_subh.git
cd Portfolio_of_subh

# 2. Install dependencies
pnpm install

# 3. Start the development server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

### Scripts

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts the Next.js development server with hot reload |
| `pnpm build` | Builds the optimized production bundle |
| `pnpm start` | Runs the production server locally |
| `pnpm lint` | Runs ESLint checks across the codebase |

### Updating Content

- **Profile, Education, Skills & Projects:** Edit [`src/data/portfolio.ts`](src/data/portfolio.ts).
- **Resume PDF:** Replace [`public/resume.pdf`](public/resume.pdf) to update both the modal viewer and download button.
- **Blog Posts:** Append a new `BlogPost` object to `BLOG_POSTS` in [`src/data/posts.ts`](src/data/posts.ts) using the built-in `t()`, `c()`, `b()`, and `em()` inline helpers — routes, category pills, search indexing, and reading-time badges update automatically.

---

## Contact

**Subhajit Paramanik** — B.Tech CSE Student, Netaji Subhash Engineering College · Kolkata, West Bengal

- **Website:** [realsubh.dev](https://realsubh.dev)
- **GitHub:** [@fullstackwithsubhajit](https://github.com/fullstackwithsubhajit)
- **Email:** [devwithsubhajit@gmail.com](mailto:devwithsubhajit@gmail.com)
