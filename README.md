# Karan Aggarwal — Portfolio

Personal portfolio of **Karan Aggarwal**, AI & Backend Engineer (B.Tech CSE '26, PDPM IIITDM Jabalpur) building production agentic AI systems, RAG pipelines, and scalable backend services.

**Live:** [portfolio-kappa-bay-76.vercel.app](https://portfolio-kappa-bay-76.vercel.app)

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19, TypeScript |
| Styling | Tailwind CSS 4 (CSS-first `@theme` config) |
| Animation | Motion (`motion/react`) with lazily loaded features, CSS keyframes |
| Data | Next.js Route Handlers for live LeetCode, GitHub and coding-platform stats |
| Tooling | pnpm, ESLint 9 (flat config), GitHub Actions CI |
| Hosting | Vercel, with Web Analytics and Speed Insights |

## Features

- **Hero** with an env-configured **Resume** button (also in the nav bar and contact section).
- **About** bento grid: experience, education, competitive programming, core stack and AI systems.
- **Work experience** timeline: SDE-1 at Humming Bird Web Solutions and Backend Engineering Intern at Akatsuki AI.
- **Projects**: Quick Clinic (AI telehealth platform), Exam-Arena, Search Sphere and more, each with a screenshot carousel and tech badges.
- **Tech stack** grouped by Languages, AI & Agentic Systems, Backend & Databases, Frontend & DevOps, and CS Fundamentals.
- **Coding stats** for Codeforces, LeetCode, CodeChef, GeeksforGeeks, CSES and GitHub:
  - LeetCode rating, badge and solved counts are fetched **live on every visit** (no caching), shared by every component through one request.
  - A native **GitHub contribution heatmap** built from GitHub's public contribution calendar.

## API routes

| Route | Caching | Purpose |
| --- | --- | --- |
| `GET /api/leetcode` | `no-store`, dynamic | Live LeetCode contest rating, badge, top %, and solved counts from LeetCode's GraphQL API. 7 s timeout; falls back to the last known resume numbers (`isFallback: true`). |
| `GET /api/github-contributions` | Revalidated hourly | Per-day contribution levels/counts and the yearly total for the heatmap. |
| `GET /api/coding-stats` | Revalidated hourly | Codeforces, CodeChef, CSES, GeeksforGeeks and GitHub profile stats. |

## Getting started

Requires Node.js 20.9+ and [pnpm](https://pnpm.io) 12 (pinned via `packageManager` in `package.json`; newer pnpm versions switch to it automatically).

```bash
pnpm install
cp .env.example .env.local   # then fill in the values
pnpm dev                      # http://localhost:3000
```

### Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_RESUME_URL` | No | Public resume link. Resume buttons are hidden when unset. Inlined at build time, so set it in Vercel too. |
| `LEETCODE_USERNAME` | No | LeetCode username for `/api/leetcode`. Defaults to `aggarwalkaran241`. |

### Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Production build (includes type-checking) |
| `pnpm start` | Serve the production build |
| `pnpm lint` | Run ESLint |

## Project structure

```
app/
  api/            # leetcode, github-contributions, coding-stats route handlers
  layout.tsx      # fonts, metadata, Motion provider, Vercel Analytics
  page.tsx        # section composition
components/       # page sections (Hero, Grid, Experience, Projects, TechStack, coding stats)
  ui/             # reusable UI pieces (bento grid, timeline, nav, buttons)
data/index.ts     # all portfolio content: experience, projects, skills, profiles
lib/              # LeetCode types/baseline, GitHub contribution parser
public/           # images, icons, project screenshots
```

Most content changes (experience, projects, skills, links) only need edits to `data/index.ts`.

## Deployment

Pushes to `main` deploy to production on Vercel; other branches get preview deployments. GitHub Actions runs a frozen-lockfile install, `pnpm lint`, a TypeScript check and `pnpm build` on pushes and pull requests to `main`.

## Contact

- Email: [aggarwalkaran241@gmail.com](mailto:aggarwalkaran241@gmail.com)
- GitHub: [karanagg166](https://github.com/karanagg166)
- LinkedIn: [karan-aggarwal-a13427276](https://www.linkedin.com/in/karan-aggarwal-a13427276)
