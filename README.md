# Simon Emmanuel · Portfolio

Personal portfolio of **Simon Emmanuel**, Software Engineer building full-stack web, mobile, and real-time products from architecture to production.

**Live:** [iamsimon.netlify.app](https://iamsimon.netlify.app)

---

## Overview

A fast, responsive Next.js App Router portfolio focused on engineering craft, scannable case studies, and subtle interactive motion.

- **Hero:** Swiss-editorial typography, SSR-first looping typewriter headline, live WAT clock, interactive flagship product preview, and a Hero-scoped HTML5 Canvas constellation background.
- **Selected Work:** Filterable case studies with alternating editorial spreads, expandable engineering/architecture notes, and an interactive archive index.
- **Experience:** Minimalist interactive career timeline scrubber (`2022` to `Present`) paired with an expandable role ledger.
- **Technical Capabilities:** Searchable, color-coded capability matrix across 7 engineering domains with mobile accordions.
- **Open Source & Foundations:** Highlighted repositories (`CodeMind AI`, `CommitCraft Pro`), engineering notes, and academic credentials.
- **Footer:** Interactive desktop `LET'S BUILD` dot-matrix wordmark with spring-ripple physics and a dedicated lightweight mobile footer.
- **Theme & Accessibility:** Zero-flash dark/light/system theming, `prefers-reduced-motion` support, and full responsive layout.

## Tech Stack

- **Framework:** Next.js 14 (App Router), React
- **Styling:** Tailwind CSS, Sass (`globals.scss`)
- **Graphics & Motion:** Native HTML5 Canvas, IntersectionObserver scroll reveals, CSS keyframes
- **Icons & UI:** `react-icons`, `react-toastify`
- **Deployment:** Netlify

## Project Structure

```text
├── app/
│   ├── api/                    # Contact & verification API routes
│   ├── components/
│   │   ├── helper/             # Reveal, AmbientBackground, DotMatrixWordmark, ScrollProgress
│   │   ├── homepage/           # Hero, Projects, About, Experience, Skills, OpenSource, Education, Contact
│   │   ├── navbar.jsx
│   │   ├── footer.jsx
│   │   └── theme-provider.jsx
│   ├── css/                    # Tailwind base, theme variables, motion keyframes
│   ├── layout.js               # Metadata, JSON-LD, theme hydration, global shell
│   └── page.js                 # Homepage composition
├── public/                     # Static assets & project previews
└── utils/data/                 # Structured portfolio content (projects, skills, experience, education)
```

## Local Development

```bash
git clone https://github.com/symon9/Portfolio.git
cd Portfolio
npm install
```

Copy `.env.example` to `.env.local` and configure your keys if testing the contact form locally:

```env
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Create production build |
| `npm run start` | Run production server |
| `npm run lint` | Run ESLint checks |

## Contact

- **Website:** [iamsimon.netlify.app](https://iamsimon.netlify.app)
- **GitHub:** [github.com/symon9](https://github.com/symon9)
- **LinkedIn:** [linkedin.com/in/simon-emmanuel](https://linkedin.com/in/simon-emmanuel)
- **Email:** [simon.dev.me@gmail.com](mailto:simon.dev.me@gmail.com)
