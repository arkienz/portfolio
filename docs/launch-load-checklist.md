# Launch load checklist: will it hold when many people arrive at once?

For any app with a server or a shared database. Skip it for static sites and offline, single-device apps,
except the index check (3), which applies to every database, including SQLite on a phone.

Source: a short video by @cyberlean404 (TikTok), noted 2026-12-31. The video gives the five topics; the "Check"
and "Watch out" notes are added here and are not from the video.

## The rule, ready to paste into the global `~/.claude/CLAUDE.md`

```markdown
## Load check before launch (apps with a server or shared database)

Before the first public launch, and before any launch or promotion expected to bring a crowd, check these and
record pass / fixed / N/A with evidence in the project's `docs/pre-deploy-checklist.md`:

1. Indexes: every query on a table that grows has an index for its WHERE / JOIN / ORDER BY, proven with the query plan.
2. Load test: run the expected peak against staging with sample data; record the number where it slows or fails.
3. Background jobs: email, AI calls, PDFs and other slow work don't hold up the user's request; jobs are safe to retry.
4. Caching: data many users read and few change is cached, with a stated expiry. Never share-cache private data.
5. Scaling: no sessions, files or counters kept only in one server's memory or disk, so a second copy can be added.

Fix what the load test shows. Don't add Redis, a queue, Kubernetes or a load balancer without a measured need.
Never load test production, or a third party's service, without the owner's go-ahead.
```

## The five, in detail

| # | What the video says | Check | Watch out |
|---|---|---|---|
| 1 | **Caching.** When everybody asks for the same data, keep the answer in Redis and skip the database | List the most-read queries. Is the same answer computed again for every visitor? | Give every entry an expiry or clear it on write. Payroll, bills and anything behind a sign-in must never land in a shared cache. Often HTTP or CDN caching is enough, without Redis |
| 2 | **Background jobs.** AI replies, emails and reading a PDF are slow. Put them in a queue and let a worker handle it later | Which requests wait on an outside service or take over about a second? | A job can run twice: make it safe to repeat, above all for payments and emails. Show the user its status, and keep failed jobs where someone sees them |
| 3 | **Database indexes.** Without one, Postgres can read the whole table to find four rows. With one, it jumps straight there | Postgres: `EXPLAIN ANALYZE`, look for `Seq Scan` on a big table. SQLite and D1: `EXPLAIN QUERY PLAN`, look for `SCAN` where you want `SEARCH` | Test with a realistic row count. Each index slows writes a little, so add them for real queries only. D1 bills by rows read, so a missing index also costs money |
| 4 | **Load testing.** Almost everyone skips it. Send a thousand fake users at your own app and watch what breaks first | Ramp up in steps and write down response time, error rate and the breaking point | 1,000 is the video's number; use your own expected peak, then some. Use staging and sample data, and stub paid APIs so the test doesn't run up a bill |
| 5 | **Horizontal scaling.** Instead of one server doing everything, run four copies of the backend on something like Kubernetes, with a load balancer in front splitting the traffic | Would the app still work if two requests from one user hit two different copies? | Do this last. More copies don't help when the database is the slow part. Cloudflare Workers already runs many copies, so there it only means keeping no state in memory |

Suggested order of work: 3, 4, 2, 1, 5. Indexes are cheap, and the load test shows whether the rest is needed.

## Licenses of the tools (checked 2026-12-31 in each project's own license file or npm entry)

| Tool | License | Under our license rule |
|---|---|---|
| autocannon 9.0.0 (load test) | MIT | allowed |
| Valkey (Redis-compatible cache) | BSD-3-Clause | allowed |
| k6 (load test) | AGPL-3.0 | ask first |
| Redis 8 and later | RSALv2, SSPLv1 or AGPLv3 | ask first; use Valkey instead |

## This repo

N/A for both sites: static files, no database or slow server work. Checked 2026-12-31: `public/_headers` caches
`/_astro/*` for a year, and the only server code is `job-portfolio/worker.js`, which keeps no state.
