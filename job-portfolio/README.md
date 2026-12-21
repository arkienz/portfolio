# Job portfolio (hire page)

A one-page site for employers hiring remote: Mark Angelo Pasion as developer, AI automation builder and
product-video maker. Separate from the product portfolio in the parent folder. Plain HTML/CSS/JS, no build
step, no third-party scripts at runtime, strict CSP in `public/_headers`.

## What it does

- **Hero**: headline plus a live sample run of the job pipeline (n8n, Claude scoring, Telegram), and two live
  clocks: the visitor's time against Malolos time (UTC+8 visitors see New York instead).
- **Light threads**: a canvas bundle of glowing lines that sweeps across the page as you scroll.
- **Role tabs**: Developer, AI automation and Video, each deep-linkable (`/#developer`, `/#automation`, `/#video`)
  so a cover letter can open the matching work.
- **Proof**: 2,029 tests, 10+ years and 15 apps with a status bar that links down to the grid.
- **Everything I built**: all 15 apps with a status pill worded from each repo's own README, stack chips, and links only
  to public showcases; filter buttons (All, Developer, AI, Open now) with a sliding pill.
- **Review crew** (AI automation tab): the 19 Claude Code agents the owner built, 6 shown and 13 behind "+13 more".
- **Resume**: `public/mark-angelo-pasion-resume.pdf`, printed from `resume/mark-angelo-pasion-cv.html` (a public copy of
  the CV without the phone number, in Plus Jakarta Sans) with Edge headless `--print-to-pdf`.
- **Client work and Fiverr**: the Developer tab notes the Oct 2026 Supabase / Horizons / Stripe fixes for a UK client
  (unnamed) and links the Fiverr app-fix gig; the contact card links it too.
- Everything respects `prefers-reduced-motion` (static frame, no autoplay).

## Tech stack

| Part | What |
|---|---|
| Page | Static HTML, CSS and vanilla JS |
| Motion | Motion 14.6.0 (motion.dev, MIT), self-hosted in `public/vendor/` |
| Fonts | Plus Jakarta Sans and Instrument Serif Italic (both SIL OFL 1.1), self-hosted |
| Hosting | Cloudflare Workers static assets (`wrangler.jsonc`) |

## Layout

- `public/index.html`: the page (all copy lives here)
- `public/style.css`, `public/app.js`: styles, light threads, clocks, pipeline run, tabs and scroll moments
- `public/img/`: app banners (webp, from `../src/assets`); `public/fonts/`, `public/vendor/`
- `public/licenses.txt`: font and software notices; `public/_headers`: security headers
- `public/vid/`: the walkthrough video; `worker.js`: serves `/vid/*` with byte ranges (Safari needs them),
  tested by `node job-portfolio/worker.test.mjs`

## Run and deploy

- Quick preview: the `job-portfolio` entry in `../.claude/launch.json` (python, port 8091, no headers).
- Preview with the real headers: the `job-portfolio-wrangler` entry (`npx wrangler dev -c job-portfolio/wrangler.jsonc`, port 8788).
- Deploy from the parent folder: `npx wrangler deploy -c job-portfolio/wrangler.jsonc` (worker name `hire-mark`). It serves `hire.arkbytech.com` (custom domain) and keeps
  the workers.dev address on.

The design mockup it was built from is in `../mockup/job-portfolio-v3/` (git-ignored).

## Status

Live at https://hire-mark.arkienzkun.workers.dev since 2026-10-22, and at https://hire.arkbytech.com since 2026-12-22 (version 4b50d983). Lighthouse on the live URL: mobile 87 /
100 / 100 / 100, desktop 99 / 100 / 100 / 100 (performance, accessibility, best practices, SEO). The Job Hunter
profile links here. The Video tab plays the public cut of the ArkBrew walkthrough, recorded when it was named DevPOS (captions only, OFL fonts; built in
`D:\Repos\Video Edits\DevPOS Walkthrough Public`).

## License

Proprietary. Fonts under the SIL Open Font License 1.1; Motion under MIT (see `public/licenses.txt`).
