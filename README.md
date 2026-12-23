# AI Specialist Portfolio

React + Vite + Tailwind CSS portfolio, built in stages with Claude Code.

## Status
Done: setup, design system, theme, header, footer, hero, about, skills, AI tools, projects with filtering and detail pages.
Next: services, experience, blog, contact form with backend, SEO, deployment checks.

## Run locally
```
npm install
npm run dev
```
Build: `npm run build`. Preview: `npm run preview`.

## Edit your content
- `src/config/site.config.js`: name, email, links, CV, photo, availability
- `src/data/about.js`, `src/data/skills.js`, `src/data/tools.js`, `src/data/projects.js`
Search the project for `TODO` to find everything that still needs your real information.

## Deploy (Vercel)
Import the GitHub repo. Framework preset: Vite. Build command `npm run build`, output `dist`. `vercel.json` handles client-side routes. Add environment variables from `.env.example` in Vercel settings, never in Git.
