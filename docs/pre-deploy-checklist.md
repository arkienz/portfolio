# Pre-deploy checklist

## 2026-12-22, job-portfolio pre-deploy check and deploy (hire.arkbytech.com + workers.dev, version 4b50d983)

App shape: static one-page site on Cloudflare Workers static assets; `worker.js` only answers `/vid/*` byte ranges.
No server data, accounts, forms, cookies, AI model or paid API. Tests: `node job-portfolio/worker.test.mjs`, all
parseRange cases pass (the project's whole suite).

| # | Item | Result | Evidence |
|---|------|--------|----------|
| 1 | Access rules | N/A in effect | No data store and no client-reachable records; only static files |
| 2 | No secrets shipped | pass | Grep of `public/` for key patterns, passwords and the phone number: none; 20 shipped files listed, none are config |
| 3 | Storage | pass | No uploads; source files outside `public/` return 404 live (`worker.js`, `wrangler.jsonc`, `resume/...cv.html`) |
| 4 | Spend cap / rate limit | pass | No metered service; static assets only |
| 5 | AI model | N/A | No AI model on the site |
| 6 | Legal, claims, names | pass | No cookies or trackers (CSP `default-src 'none'`, scripts self only); privacy line in footer; claims table below; not-affiliated line updated; fonts OFL and Motion MIT in `/licenses.txt` |
| 7 | Sign-in and sessions | N/A | No accounts or server routes |
| 8 | Untrusted input | pass | No input; `form-action 'none'`; worker range parser tested |
| 9 | Transport and headers | pass | `curl -I https://hire.arkbytech.com/`: HSTS, CSP, nosniff, X-Frame-Options DENY; `http://` 301 to `https://` |
| 10 | Exposure and dependencies | pass | `/.git/config`, `/.env`, `/nope` 404 live; no npm deps in this folder; Motion vendored at a pinned version |
| 11 | Public site basics | open (owner) | Title, description, og image, canonical, sitemap, robots, 404, alt on all 3 images: pass. Lighthouse not re-run on the new address (last run mobile 87, the light-threads canvas); real-phone pass is the owner's |
| 12 | Accessibility and look | open (owner) | Filter is buttons with `aria-pressed` and a polite count, 44px targets, status is a word not only a color, reduced motion turns off transitions; the hand-test list from 2026-12-22 is still to be walked |

Open items: owner's hand-test pass and a Lighthouse run on https://hire.arkbytech.com.

## 2026-12-22, job-portfolio: all-projects grid, review crew, resume, hire.arkbytech.com (deployed, see above)

Reviewed by `claims-reviewer` and `ui-designer` (2026-12-18). No new library or font; the resume PDF embeds only Plus
Jakarta Sans (OFL, already shipped). Grid links go only to the three public showcase repos (checked with
`gh repo view --json visibility`); every other repo is private and gets no link.

| Claim or change | Evidence | Result |
|---|---|---|
| "QR Ph payments through PayMongo" reworded to "a QR Ph payment flow for PayMongo (tested against a simulated gateway)" | DevPOS README: QR Ph untested against a real PayMongo account | fixed |
| Easy Payroll 0.39, Nov 27, 2026: reference files, automatic numbers, one employee form with ID checks, pay stops on separation | DevPAYROLL README Status (0.39.0 published 2026-11-27) | pass |
| ArkTap "Partner pilot", over 1,100 tests | DevNFC README (partner phones on signed Release v15; "over 1,100 tests") | pass |
| TapSwiftServe "Demo, sample data" | devORDERING README (1.8.0 deployed 2026-12-08, demo level); owner confirmed no live-use claim (2026-12-19) | pass |
| Tapirma "On staging", 261 tests | DevSIGN README (staging deployed 2026-11-15; full suite 261 passed) | pass |
| Loan book 173, Client tracker 216, License issuer 218, App icon generator 76 tests | Each README's own stated count | pass |
| License issuer "In use, internal" | DevLICENSE README (installed and in use by the owner) | pass |
| Client tracker Claude API chip and AI tag | DevCLIENT README (Claude API key mode, Anthropic C# SDK) | pass |
| Easy Payroll office server | DevPAYROLL README Works (office server on a local network, load-tested) | pass |
| 15 apps: 3 open now / 6 testing or in use / 5 in development / 1 skeleton | Grid pills, each from its README Status | pass |
| UK client work (Oct 2026), "built alone", 19 Claude Code agents written by the owner, 10+ years / VB.NET / SAP B1 | Owner-stated, confirmed in chat 2026-12-19; agents in `~/.claude/agents` (19 files) | pass (owner-stated) |
| Footer not-affiliated line: added Google, Android, Meta, Facebook, Reels, OpenAI, Whisper, NXP, NTAG, Vercel, Next.js, React, Preact, Hono, QuestPDF, Python, FFmpeg | Names used on the page and in the grid | fixed |
| Resume PDF: no phone number, URL hire.arkbytech.com, no author metadata | `job-portfolio/resume/mark-angelo-pasion-cv.html`; owner chose no phone (2026-12-19) | pass |

## 2026-11-15, Easy Payroll gallery: 0.37.1 showcase slides (not yet deployed)

Six gallery images replaced with the owner's own 0.37.1 showcase slides (`D:\Repos\DevPAYROLL\docs\marketing\showcase`, sample data, rendered from the owner's `slides.html` with Plus Jakarta Sans, OFL). The 3D-intro banner is unchanged: the new banner names Easy Aiccounting, which the site does not present. Gallery images now keep their own shape instead of a 4:5 crop.

| Claim on the slides | Evidence | Result |
|---|---|---|
| Night overtime 150 x 1.25 x 1.10 = 206.25, not 202.50 | Arithmetic; same claim as the earlier set | pass |
| SSS, PhilHealth, Pag-IBIG, tax from versioned, signed rate tables; PDF payslip; 13th month and year-end tax | DevPAYROLL README "Works" (Statutory rates, signed rate-pack updates, year-end tax, payslip batch); slide carries the not-affiliated and "not official tables" line | pass |
| Night shift belongs to the day it started; rotating schedules; breaks inside the shift | README intro (shifts crossing midnight) and Milestones; release 0.34.0 short-break warning | pass |
| Net pay never below zero, statutory first then loans | README "loans with the no-negative-pay rule" | pass |
| Dashboard with a numbered Needs you list | Release 0.37.0 commit (standard dashboard) | pass |
| One PC, office server or online; door clock keeps taking taps offline | README (three ways to run, offline door taps, online plans host from 0.31.0) | pass |

## 2026-11-15, job-portfolio content update (not yet deployed)

Copy only in `job-portfolio/public/index.html`; no new library, font, image or name (Cloudflare was already in the footer).

| Claim | Evidence | Result |
|---|---|---|
| Easy Payroll 0.37.1, Nov 15, 2026: new dashboard with a numbered to-do list, Ctrl+K quick open, paid dates locked, pay group moves never double pay | `DevPayroll.Maui.csproj` ApplicationDisplayVersion 0.37.1; release commits 0.37.0 (2026-11-14) and 0.37.1 (2026-11-15) in DevPAYROLL | pass |
| 9 apps designed and built alone (Tapirma added) | `D:\Repos\DevSIGN\README.md` (Tapirma, in development) | pass |
| Kaha 1.1 in testing | `D:\Repos\DevGCASH\README.md` "Project status" | pass |
| Web apps in TypeScript and JavaScript on Cloudflare Workers and D1 | Tapirma: TypeScript, Hono + Preact (README stack table); TapSwiftServe: `src/index.js`, D1 in `wrangler.toml` | pass |
| 2,029 automated tests on Easy Payroll (unchanged) | DevPAYROLL README line 354; not recounted for 0.37.x | pass, may be low |

## 2026-11-15, portfolio content update: ArkBrew rename and newer apps (not yet deployed)

ArkBrew replaces the DevPOS name in the text (the POS screens still show DevPOS, so the note says "called DevPOS until November 2026"); Kaha status updated; a "Newer apps" section adds ArkTap, TapSwiftServe, Tapirma and DevCLIENT as text cards. No new library, font, image or icon.

| Claim | Evidence | Result |
|---|---|---|
| ArkBrew, formerly DevPOS, renamed 2026-11 | `D:\Repos\DevPOS\README.md` lines 1-4 (renamed 2026-11-03) | pass |
| Kaha: free, 30-day Pro trial, version 1.1 in testing, installed directly, not on Google Play | `D:\Repos\DevGCASH\README.md` intro and "Project status" | pass |
| ArkTap: NFC cards, published profile pages, no account, encrypted on the phone; Android and Windows, cards on Android only; in testing with first partners | `D:\Repos\DevNFC\README.md` intro and "Status" (partner phones on signed Release 15) | pass |
| TapSwiftServe: tap a card, browser menu, no app or sign-in, staff tablet; preparing first venue pilot | `D:\Repos\devORDERING\README.md` intro, "Status" (Next/Before release) | pass |
| Tapirma: own PDF forms, tablet or phone signing, audit page and fingerprint; monthly subscription; in development, first client being set up | `D:\Repos\DevSIGN\README.md` intro and "Project status" (staging only) | pass |
| DevCLIENT: Windows CRM, Claude checklist, bills and payments, offline, one encrypted file; in development | `D:\Repos\DevCLIENT\README.md` intro and "Status" (not yet walked through by hand) | pass |
| Offline first: ArkBrew, Kaha, DevPAUTANG, ArkTap, DevCLIENT need no internet | each README's design constraint (ArkTap: offline first, publishing optional) | pass |
| About: C# and .NET for Android and Windows apps, JavaScript and TypeScript for the web ones | ArkTap and DevCLIENT: .NET 10 MAUI (READMEs); Tapirma: Hono + Preact (README stack table); TapSwiftServe: `src/index.js`, `package.json` | pass |
| Names | Footer lists the new products and adds Google (Google Play in Kaha status); Claude is covered by Anthropic. Cloudflare, OpenAI and chip makers are not named in the copy | pass |

Open for the owner: Tapirma's IPOPHL trademark search is not done yet (its README), so showing the name publicly is the owner's call.

## 2026-10-23, job-portfolio update: DevPOS walkthrough video (version 978c5cd5)

Video tab now plays the public cut of the DevPOS walkthrough (`public/vid/devpos-walkthrough.mp4`, 720p, 4.3 MB, no audio; poster `img/devpos-walkthrough.webp`). Built in `D:\Repos\Video Edits\DevPOS Walkthrough Public` from the client version.

| # | Item | Result | Evidence |
|---|------|--------|----------|
| 6 | Licensed assets and claims | pass | Fonts in the video: Plus Jakarta Sans and JetBrains Mono, SIL OFL 1.1 (license files in the video project's `fonts/`). No audio track (`ffprobe`: 0 audio streams), so no edge-tts voice. No client name: `build.py` asserts no caption or chapter names the client; title and end cards reworded. Footage is the Demo Mode build with sample data (Demo Cafe); the demo banner's PIN 0000 is the demo build's sample PIN |
| 7-8 | Worker code (new) | pass | `job-portfolio/worker.js` runs only for `/vid/*` (`run_worker_first`). Its only input is the Range header, parsed by a strict `bytes=a-b` regex; multi-range or malformed falls back to the whole file, out of range returns 416. `node job-portfolio/worker.test.mjs`: 11 cases pass |
| 9 | Headers | pass (live) | `media-src 'self'` added to the CSP. Live: `Range: bytes=0-1` gives 206 with `Content-Range: bytes 0-1/4318710`; `bytes=-10` gives 206; video responses keep CSP, HSTS and nosniff; page 200, `/nope` 404 |
| 4 | Spend / limits | open (small) | Requests to `/vid/*` now count as Worker invocations. Confirm the Workers Free plan (hard daily cap, no bill); no other metered service |

Checked in the browser: the video plays live through the worker (duration 344.1 s, 1280x720); muted auto-play when in view and pause when scrolled away verified on the local copy. Not checked on a real iPhone/Safari.

## 2026-10-23, job-portfolio update: Job Hunter showcase (version e0eaee56)

Added the Job Hunter banner (owner's own image, sample data, carries its own not-affiliated line) and links to https://github.com/arkienz/DevJOBHUNTER-Showcase (public, 200). Footer not-affiliated line now also names Anthropic and onlinejobs.ph.

| Claim | Evidence | Result |
|---|---|---|
| 5 apps designed and built alone, Job Hunter showcase live | `DevJOBHUNTER-Showcase/README.md` ("designed and built end to end"), repo public | pass |
| Job Hunter: 48 automated tests (Job Hunter profile line) | 24 `[Fact]` + 24 `[InlineData]` rows over 4 `[Theory]` in `DevJOBHUNTER/tests` | pass |

## 2026-10-22, job-portfolio deployed (https://hire-mark.arkienzkun.workers.dev, version 67cddf20)

| # | Item | Result | Evidence |
|---|------|--------|----------|
| 9 | Browser/transport hardening | pass (live) | `curl -I` on the live URL: HSTS, CSP (`default-src 'none'`, self-only script/style/img/font/connect), X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, COOP, CORP; no Set-Cookie. `connect-src 'self'` added so Lighthouse can read robots.txt. Plain http answers 200 without a redirect, but `.dev` is HSTS-preloaded in every browser |
| 10 | Exposure | pass (live) | `/.git/config`, `/.env`, `/wrangler.jsonc`, `/_headers` return 404 on the live URL |
| 11 | Public site basics | pass (live) | Lighthouse 13.5.0 on the live URL. Mobile: Performance 87, Accessibility 100, Best Practices 100, SEO 100 (LCP 2.5 s, CLS 0.001, TBT 270 ms). Desktop: 99/100/100/100 (LCP 0.7 s). First run was mobile 56; fixed by never hiding the h1 and starting the light threads after load (50 threads on phones). Tab panels changed from `article` to `div` for a valid ARIA role. `/nope` returns the 404 page |

Still open: confirm Workers Free plan (4); showcase README test count (other repo); commit `job-portfolio` (owner).

## 2026-10-22, job-portfolio (hire page), first deploy, not yet live (worker `hire-mark`, untracked folder)

App shape: static one-page site in `job-portfolio/public` on Cloudflare Workers static assets (`job-portfolio/wrangler.jsonc`: no `main`, assets only, 404 page). No server code, accounts, forms, cookies, storage, analytics, paid API or AI model. Self-hosted Motion 14.6.0 and two OFL fonts. Reviewed by the security-auditor and ui-designer agents first; their fixes are in.

| # | Item | Result | Evidence |
|---|------|--------|----------|
| 1 | Access rules per row | pass | No data store or API; assets only (`wrangler.jsonc`) |
| 2 | No secrets shipped | pass | grep for `sk_live_`, `sk_test_`, `ghp_`, `AKIA`, `AIza`, `sk-ant-`, private keys, password, secret, account_id over `job-portfolio` (excluding `.wrangler`): only page copy hits; `wrangler.jsonc` has no account id; `.wrangler/` now git-ignored (`.gitignore:8`) |
| 3 | Storage locked down | pass | No buckets or uploads |
| 4 | Spend cap / rate limit | open (small) | Nothing metered. Same as the main site: confirm the Cloudflare account is on the Workers Free plan (hard daily cap, no overage); if Paid, set a billing alert |
| 5 | AI input/output | N/A | No AI model on the page (the pipeline run is a scripted illustration) |
| 6 | Legal | fixed (page); showcase count open | No cookies or storage (`curl -I` has no Set-Cookie; app.js has no localStorage/cookie), so no consent banner needed. Fonts OFL 1.1 and Motion MIT shipped in `/licenses.txt`. Not-affiliated line covers every third-party name (index.html footer). Fixed: footer privacy line says no cookies, no trackers, nothing collected, and that Cloudflare keeps standard visit logs (index.html footer); pipeline caption reworded (below) |
| 7 | Sign-in, sessions, routes | N/A | No server, no accounts |
| 8 | Untrusted input/output | pass | Only input is `location.hash`, checked against a whitelist (app.js `fromHash`); the one `innerHTML` is a static template, data goes in via `textContent` |
| 9 | Browser/transport hardening | pass (local), re-check after deploy | `wrangler dev` + `curl -I`: HSTS, CSP `default-src 'none'` with self-only script/style/img/font, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, COOP, CORP same-origin; page works under it (Motion, fonts, canvas). Run `curl -I` on the live URL after deploy |
| 10 | Production config, exposure, deps | pass, one small open | `/.git/config`, `/.env`, `/wrangler.jsonc`, `/README.md`, `/_headers`, `/app.js.map` all 404; no source maps; Motion byte-identical to npm `motion@14.6.0` (SHA-256 5cd165ac...8db2bf); `npm audit` on motion@14.6.0: 0 vulnerabilities. Open (small): `job-portfolio/` is untracked, so git is not yet its backup; rollback after deploy is `wrangler rollback` |
| 11 | Public site basics | pass; Lighthouse not run | Title, description, canonical, og:url, absolute og:image 1200x630 (`img/og.jpg`), twitter card, favicon, `sitemap.xml`, `robots.txt` with sitemap, custom `404.html` (local `/nope` returns 404 with it), 2/2 images have alt, external links 200 (GitHub profile, both showcases, product portfolio), images 52-88 KB |
| 12 | Accessibility and look | fixed | ui-designer review: `--dim` raised to #7f8a7a (AA on page, raised and glass), dark focus ring on the lime card, hero copy no longer hidden when Motion fails, light pinch moved below the pitch on phones, phone diagram text 11.5px, 44px tap targets, Home/End on tabs, reduced motion draws one still frame and a still pipeline run, Copy address button. Dark only by design (`color-scheme: dark`). Not checked: screen reader, Safari/iOS |

Claims on the page and their evidence:

| Claim | Evidence | Result |
|---|---|---|
| 1,400 automated tests (320 Domain, 4 Infrastructure, 1,076 API) | `DevPAYROLL/README.md:265` | pass, but the linked showcase README still says 1,100+ (`DevPAYROLL-Showcase/README.md:116`): open (small), update the showcase |
| Easy Payroll 0.28.3, out Oct 22, 2026: door time clock, licence codes, one-click updates | `DevPAYROLL` git log 2026-10-22, README:253 | pass |
| Four apps built alone; DevPAUTANG pre-release 0.8.0; Kaha in development | `DevPAUTANG/README.md:137`; `DevGCASH/README.md:135` (1.0 in testing) | pass |
| Job pipeline: n8n every hour, Claude scores and drafts, Telegram | `DevJOBHUNTER/README.md:3-5` | pass |
| "it never applies for a job on its own" (pipeline caption, reworded from "never sends anything") | `DevJOBHUNTER/README.md:6`: it never applies to jobs by itself | fixed |
| Publish skill: scan secrets, check licenses, build, deploy, verify and push | `publish-site` skill description | pass |
| Videos built in code with Python and ffmpeg | `Video Edits/Sample Video/payroll-teaser/README.md` tech stack | pass |
| 10+ years, C#/VB.NET/SAP Business One, US hours, full-time or part-time, Everygen | Owner's own statements (Job Hunter profile) | pass (owner-stated) |

Open items: confirm Workers Free plan (4); update the showcase README test count (6, other repo); commit `job-portfolio` (10, owner); after deploy, `curl -I` the live URL (9) and run Lighthouse (11).



## 2026-10-20, licenses and disclaimers check



| Check | Result | Evidence |

|---|---|---|

| Code shipped to visitors | fixed | Three.js 0.170.0, Tailwind 4.3.3, Vite 8.3.4 preload helper, all MIT. The build stripped Three.js's notice from the script, so `scripts/licenses.mjs` now writes `/licenses.txt` from each package's own LICENSE on every build; linked in the footer |

| Build-only tools | pass | astro, @astrojs/*, typescript (Apache-2.0), wrangler run at build/deploy time and never reach visitors |

| Font | pass | Plus Jakarta Sans, SIL OFL 1.1; `/fonts/OFL.txt` copyright line matches the official repo exactly; no Reserved Font Name |

| Images | pass | Owner's own marketing posts (DevPAYROLL, DevPOS) with sample data; no third-party logos; payroll posts carry their own not-affiliated line |

| Third-party names | fixed | GCash, G-Xchange, QR Ph, BSP, SSS, PhilHealth, Pag-IBIG, BIR, DOLE named only descriptively; footer now says not affiliated with or endorsed by each, QR Ph and BSP added |

| Receipts and payslips | pass | Receipt paper says 'Not an official receipt'; payslip says sample data, not affiliated |

| Runtime third parties | pass | No CDN, analytics, embeds or cookies on the live site (dist has no external script URLs) |



Open: owner to run an IPOPHL trademark search on the app names before paid promotion.


## 2026-10-19, v0.1.0 (commit 78092c9 + uncommitted privacy/headers changes, live version 283ccf0e)

App shape: static Astro site on Cloudflare Workers static assets (https://portfolio.arkienzkun.workers.dev). No server code, no accounts, no forms, no database, no file storage, no paid API, no AI model. Repo arkienz/portfolio is PUBLIC.

| # | Item | Result | Evidence |
|---|------|--------|----------|
| 1 | Access rules per row | pass | No data store or API: `wrangler.jsonc` serves only `./dist`; `/api` returns 404 |
| 2 | No secrets shipped | pass | grep for `sk_live_`, `ghp_`, `AKIA`, `AIza`, `sk-ant-`, private keys, passwords over repo and `dist`: 0 hits; `git log -p --all`: 0 hits; no `.env`/key/db files tracked |
| 3 | Storage locked down | pass | No buckets or uploads; only static assets |
| 4 | Spend cap / rate limit | open (small) | Nothing metered is called. Confirm the account is on the Workers Free plan (hard cap 100k requests/day, no overage bill) under Compute > Workers plans; if Paid, set a billing alert |
| 5 | AI input/output | N/A | No AI model |
| 6 | Legal | open (lawyer review); claims and font license fixed | Privacy notice live at `/privacy/` (src/pages/privacy.astro), matches what the site does (no cookies: `curl -I` has no Set-Cookie; theme in localStorage, disclosed). Still a draft for lawyer review. Terms of Use: not needed, the site offers no service to accept. NPC registration: not required (individual, no sensitive PI). Not-affiliated lines: index.astro footer and the payroll screens note. **Claim that fails:** DevPOS "Every checkout action works with zero internet" (site.ts:58), but QR Ph via PayMongo needs internet (DevPOS README:24-28). **Unproven:** "I build and sell apps" (site.ts:27) while all products are in development. Font Plus Jakarta Sans (OFL) ships without its license notice. Other claims checked: see table below |
| 7 | Sign-in, sessions, routes | N/A | No server, no accounts |
| 8 | Untrusted input/output | pass | No inputs or forms; all content is build-time from src/data/site.ts |
| 9 | Browser/transport hardening | pass | `curl -I`: HSTS, CSP (frame-ancestors 'none', object-src 'none'), X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, COOP; script/style CSP via Astro hashed meta tag (astro.config.mjs `security.csp`). Plain `http://` returns 200 to curl, but `.dev` is on the browsers' HSTS preload list so browsers never load it over HTTP. No CORS, no third-party scripts |
| 10 | Production config, exposure, deps | pass | `/.git/config`, `/.env`, `/package.json`, `/wrangler.jsonc`, `/src/data/site.ts`, `/node_modules/`, `/_headers` all 404; no source maps in dist; `npm audit`: 0 vulnerabilities; no debug pages |
| 11 | Public site basics | fixed (og tags, 404); Lighthouse not run | Pass: unique title + description per page, canonical, sitemap with both pages, robots.txt, favicon, 8/8 images have alt, links work (github 200, cloudflare privacy 200), images 16-97 KB WebP. Open: no `og:image`/`og:url`/twitter card (Base.astro:17-19); no custom 404 (blank body); Lighthouse not run |
| 12 | Accessibility and look | fixed (focus ring); look notes optional | Pass: contrast light (muted 5.96-6.33, link 6.31-6.70), dark (7.12-8.92), accent button 11.55, navy card text 6.49-10.11; heading order, landmarks, skip link, reduced motion. Open: focus ring #ffc447 on light page is 1.49:1, needs 3:1 (global.css:45); theme button text "Theme" differs from its aria-label (index.astro:15); uppercase eyebrow over every section heading reads as template. Not checked: real screen widths and keyboard walk-through in a browser |

Claims on the site and their evidence:

| Claim | Evidence | Result |
|---|---|---|
| Night OT at 150/h is 206.25 multiplied, not 202.50 | 150 x 1.25 x 1.10 = 206.25 | pass |
| Net pay never below zero, signed rate packs, server-stamped clock-in, shift types | DevPAYROLL README:5,45-47,55-56 | pass |
| Evaluation version available | DevPAYROLL README:88; contact card | pass |
| Money tested on the boundaries | DevPayroll.Api.Tests/OvertimeEstimateTests.cs, FixedPeriodPayEndpointsTests.cs | pass |
| Kaha: no server, no accounts, encrypted on device | DevGCASH README:13,53 | pass |
| DevPAUTANG pre-release 0.8.0, routes and reminders | DevPAUTANG README:9,14 | pass |
| DevPOS: Cash and GCash checkout work offline, QR Ph needs a connection | DevPOS README:24-28 | fixed |
| "I build apps" | the four repos | fixed |

Fixed in this run (user asked; built locally, verified in dist, not yet redeployed):
- DevPOS claim now "Cash and GCash checkout work with zero internet (QR Ph needs a connection)" (site.ts:58); hero says "keeps selling with no internet".
- "build and sell" changed to "build" (site.ts:26).
- Focus ring uses --color-link (light 6.31:1, dark 8.92:1), accent on the navy card (10.11:1) (global.css:45-47).
- og:url, og:image (1200px JPEG, 88 KB), og:image:alt, twitter:card summary_large_image (Base.astro).
- Custom 404 page (src/pages/404.astro) served with 404 status via `not_found_handling: "404-page"` (wrangler.jsonc); not in sitemap.
- Font license shipped at /fonts/OFL.txt and credited in the footer (index.astro); footer links /privacy/ directly.

Still open:
1. Confirm the Workers Free plan (owner).
2. Lawyer review of the privacy notice (owner).
3. Check screen widths and a keyboard walk-through by hand; run Lighthouse once.
