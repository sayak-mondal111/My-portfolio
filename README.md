# Sayak Mondal — Personal Portfolio & CMS

Personal portfolio website for **Sayak Mondal** — *Project Coordinator | Digital Project Management | Technical Project Coordination*.

Built with **React 19 (JavaScript/JSX)**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, **Three.js**, **Express**, and **Neon PostgreSQL**, featuring interactive 3D visuals, a custom `/admin` CMS with rich text editing and direct media uploads, technical SEO, and Vercel serverless deployment.

- **Live Site:** https://sayakmondal-portfolio.vercel.app/
- **Repository:** https://github.com/sayak-mondal111/My-portfolio

---

## Tech Stack

### Frontend
- **React 19** (`.js` / `.jsx` — pure JavaScript)
- **Vite 8** (with custom chunk splitting in `vite.config.js`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Framer Motion** (scroll reveals, transitions, 3D tilt & flip interactions)
- **Three.js** (scroll-linked 3D scene, particle morphing, interactive 3D globe)
- **React Router DOM v7** (`/` portfolio and `/admin` CMS)
- **Lucide React** (UI icons + custom SVG social icons)

### Backend & Database
- **Neon PostgreSQL** (`pg`, JSONB `portfolio_cms` table)
- **Vercel Serverless Functions** (`api/portfolio.js` — production API with CORS)
- **Express 5** (`server/index.js` — local development API with local JSON fallback)
- **Netlify Functions** (`netlify/functions/portfolio.js` & `netlify.toml` — kept for compatibility)

---

## Design System — Midnight Aurora

| Token | Value |
| --- | --- |
| Main Background | `#080B16` |
| Secondary / Card Background | `#121A2B` |
| Primary Accent | `#725CFF` |
| Secondary Accent | `#20D9E8` |
| Primary Text | `#F5F7FF` |
| Secondary Text | `#94A3B8` |

Typography: **Plus Jakarta Sans** (headings), **Inter** (body), **JetBrains Mono** (labels & code).

---

## Key Features

### Interactive 3D & Motion
- **Scroll-Linked 3D Journey & Particle Morphing** (`src/components/RobotBackground.jsx`): Glossy metallic 3D `TorusKnot` with scroll-driven camera motion, light mood shifting, and morphing particles (**Sphere → 3D Matrix Grid → Torus Ring → Sphere**).
- **Flippable 3D Digital ID Badge** (`src/sections/HeroSection.jsx`): Lanyard-styled portrait card with 3D mouse-tilt, dynamic light sheen, and click-to-flip back side displaying role, core capabilities, and contact info.
- **True 3D Depth Atom Orbital Map** (`src/sections/ProjectsSection.jsx`): 3 tilted glowing elliptical rings (`0°`, `60°`, `-60°`) with evenly spaced project logo/monogram nodes orbiting in real `z`-depth behind and in front of the central **Execution Hub** (pauses on hover).
- **Two-Page Open Book Case Study Viewer** (`src/components/CaseStudyModal.jsx`): Open-spread layout with spine shadow, keyboard arrow navigation, and 3D page-flip animation across project context, coordinator contribution, deliverables, and stack.
- **Interactive 3D Wireframe Globe** (`src/components/Globe3D.jsx`): Drag-to-spin globe showing **Kolkata, India** with glowing curved arcs and moving data packets to global locations (New York, London, Dubai, Singapore, Sydney).
- **Aurora Dual-Ring Cursor & Kinetic Marquee** (`src/components/AuroraCursor.jsx`, `src/components/KineticMarquee.jsx`).

### Portfolio Sections
1. **Navbar** — Floating glassmorphism navigation bar with responsive mobile drawer and CTA.
2. **Hero** — Live CMS status label, gradient headline, rich-text subtitle, resume download, Gmail compose link, and 3D Digital ID badge.
3. **Kinetic Marquee** — Continuous scrolling role/capability ticker.
4. **About** — Live CMS heading & rich-text bio alongside 3 core pillar cards.
5. **Expertise** — Filterable dashboard across 4 categories (*Project Coordination & Management*, *Digital Project Management*, *Technical Knowledge*, *Tools & Platforms*).
6. **Experience** — Vertical glowing timeline for **Digital Piloto — Project Coordinator** (10 key responsibilities).
7. **Projects** — Category-filtered 3D orbital constellation map supporting custom `/admin` projects + logos, paired with a live spotlight card and 2-page case study book modal.
8. **Operational Playbook** — *Artifacts I Deliver* (Requirement Briefs, Task Trackers, Status Reports, QA Checklists).
9. **Workflow** — Interactive 5-stage project approach (*Understand → Plan → Coordinate → Monitor → Deliver & Improve*).
10. **Learning** — Continuous learning roadmap across Agile, Scrum, Jira, PMO, Stakeholder Management, Technical PM, API Integration, and WordPress/PHP.
11. **Contact & Footer** — Direct Gmail Compose integration (works without a local desktop mail client), LinkedIn, GitHub, resume download/request, contact form, and interactive 3D Globe.

### `/admin` Portfolio CMS
- Accessible exclusively at `/admin` (no public admin button on the main site; excluded in `robots.txt`).
- Protected by a session-based **User ID & Password** login screen (override credentials via `VITE_ADMIN_USER` and `VITE_ADMIN_PASS` environment variables).
- **9 Editable Tabs:** `Hero`, `About`, `Expertise`, `Experience`, `Projects`, `Playbook`, `Workflow`, `Learning`, `Media & Links`.
- **Rich Text Editor** (`src/components/RichTextEditor.jsx`): Bold, Italic, Underline, Bullet List, Numbered List, Clear Formatting — rendered cleanly on the frontend.
- **Direct File Uploads** (up to 1.5 MB via Data URL) or external URLs for:
  - Hero portrait image/video
  - Project logos (shown directly on orbital nodes & spotlight card)
  - Resume document (`.pdf`, `.doc`, `.docx`)
- Saves changes directly to **Neon PostgreSQL** via `PUT /api/portfolio` (with local JSON fallback in `server/data/portfolio.json` when running locally without `DATABASE_URL`).

---

## Performance Optimizations
- **Route & 3D Code Splitting** (`vite.config.js`, `src/App.jsx`): Split into separate chunks — main app entry is ~`120 kB` (`35 kB` gzipped), while `three-vendor`, `motion-vendor`, `react-vendor`, `RobotBackground`, `Globe3D`, and `AdminPage` load independently.
- **Deferred 3D Initialization**: `RobotBackground` loads after initial paint via `requestIdleCallback` and pauses when the tab is hidden.
- **Viewport-Gated WebGL**: `Globe3D` only mounts and renders once scrolled near the Contact section (`IntersectionObserver`).
- **Lighter Shaders & Geometry**: Optimized `TorusKnotGeometry`, `MeshStandardMaterial`, capped `devicePixelRatio` (`1.5`), reduced mobile particle counts, and static CSS radial gradients replacing heavy animated `blur-[140px]` layers.
- **Zero 60fps React Re-renders**: Orbital project nodes update directly via DOM `ref`s and pause when offscreen or hovered.
- **Image Hints**: `fetchPriority="high"` on the Hero portrait and `loading="lazy"` + `decoding="async"` on project logos.

---

## SEO & Indexing
- Targeted keywords, meta description, and Open Graph tags in `index.html`.
- `JSON-LD` structured data (`Person` schema) in `index.html`.
- `public/robots.txt` (allows `/`, disallows `/admin` and `/api/`).
- `public/sitemap.xml` pointing to `https://sayakmondal-portfolio.vercel.app/`.
- Google Search Console verification file (`public/google70d76caf1ea88476.html`).

---

## Project Structure

```text
├── api/
│   └── portfolio.js               # Vercel serverless API (GET / PUT / OPTIONS)
├── netlify/
│   └── functions/portfolio.js     # Netlify function fallback
├── public/
│   ├── favicon.svg
│   ├── google70d76caf1ea88476.html
│   ├── robots.txt
│   └── sitemap.xml
├── server/
│   ├── data/portfolio.json        # Seed & local fallback CMS data
│   └── index.js                   # Local Express API server
├── src/
│   ├── components/
│   │   ├── AuroraCursor.jsx
│   │   ├── CaseStudyModal.jsx     # Two-page open book with 3D page flip
│   │   ├── Footer.jsx
│   │   ├── Globe3D.jsx            # Interactive Three.js globe with arcs
│   │   ├── KineticMarquee.jsx
│   │   ├── Navbar.jsx
│   │   ├── RichTextEditor.jsx     # Toolbar editor for /admin
│   │   ├── RobotBackground.jsx    # Scroll-linked 3D scene & particle morph
│   │   ├── SectionHeader.jsx
│   │   └── SocialIcons.jsx
│   ├── data/
│   │   ├── experience.js
│   │   ├── learning.js
│   │   ├── playbook.js
│   │   ├── projects.js
│   │   ├── skills.js
│   │   └── workflow.js
│   ├── pages/
│   │   └── AdminPage.jsx          # /admin CMS dashboard & login gate
│   ├── sections/
│   │   ├── AboutSection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── ExperienceSection.jsx
│   │   ├── ExpertiseSection.jsx
│   │   ├── HeroSection.jsx
│   │   ├── LearningSection.jsx
│   │   ├── OperationalPlaybookSection.jsx
│   │   ├── ProjectsSection.jsx
│   │   └── WorkflowSection.jsx
│   ├── styles/
│   │   └── index.css              # Midnight Aurora theme & utilities
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── netlify.toml
├── vercel.json
├── vite.config.js
└── package.json
```

> Note: Legacy/experimental components (`AdminEditorModal.jsx`, `FireCursor.jsx`, `LiveBackground.jsx`, `PersonalProjectsSection.jsx`, `src/data/personalProjects.js`) remain in the repo for reference and are not imported in the active app.

---

## Local Development

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and add your Neon PostgreSQL connection string:
```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST/neondb?sslmode=require

# Optional: override /admin login credentials
VITE_ADMIN_USER=your_admin_user
VITE_ADMIN_PASS=your_strong_password
```

### 3. Run Frontend & Backend
Open two terminals:

```bash
# Terminal 1 — Local Express API (http://localhost:5000)
npm run server

# Terminal 2 — Vite Dev Server (http://localhost:5173, proxies /api -> localhost:5000)
npm run dev
```

### 4. Other Scripts
```bash
npm run build     # Build production bundle to dist/
npm run preview   # Preview production build locally
npm run lint      # Run Oxlint checks
```

---

## API & Database

### Database Schema (`portfolio_cms`)
Automatically created on startup/request if it does not exist:
```sql
CREATE TABLE IF NOT EXISTS portfolio_cms (
  id INT PRIMARY KEY,
  data JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check and active storage mode (`server/index.js` only) |
| `GET` | `/api/portfolio` | Fetch portfolio CMS JSON |
| `PUT` | `/api/portfolio` | Save updated portfolio CMS JSON |

---

## Deployment (Vercel)

1. Push changes to the `main` branch on GitHub.
2. Connect the repository in **Vercel** (`vercel.json` handles `/api/*` and SPA routing for `/admin`).
3. Add `DATABASE_URL` (and optionally `VITE_ADMIN_USER` / `VITE_ADMIN_PASS`) under **Settings → Environment Variables**.
4. Deploy / Redeploy — Vercel automatically serves the Vite app from `dist/` and the serverless CMS endpoint from `api/portfolio.js`.

---

## Author

**Sayak Mondal**
Project Coordinator | Digital Project Management | Technical Project Coordination
Connecting People, Processes & Technology.

© 2026 Sayak Mondal. All Rights Reserved.
