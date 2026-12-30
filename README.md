![cv](https://github.com/BartoszJarocki/cv/assets/1017620/79bdb9fc-0b20-4d2c-aafe-0526ad4a71d2)

# Minimalist CV

Simple web app that renders minimalist CV with print-friendly layout.

Built with Next.js and shadcn/ui, deployed on Vercel.

# License

[MIT](https://choosealicense.com/licenses/mit/)

# Job Search Ledger

`ledger/index.html` is the source of the Job Search Ledger page (a claude.ai artifact).
Edit it here, open a pull request, and let CI run `node scripts/check-ledger.mjs`
before the page is updated from this file.

# Tracked resume links

`/r/<code>` serves the resume and records the visit server-side (`src/lib/hits.ts`)
in the private Vercel Blob store `resume-link-hits`. Scanners and link previews are
counted separately from people; add `?me=1` to mark your own visit. No IPs are stored.
`/api/link-hits?key=$HITS_KEY` returns counts per code for the ledger's nightly sync.

# Job watcher

Every hour, `.github/workflows/job-watch.yml` calls `/api/job-watch`, which reads the
public job-board APIs (Greenhouse, Lever, Ashby) of the companies in
`src/data/watch-companies.ts`, keeps IT support, robotics, fleet and data center roles
in the U.S., scores each against German's skills (`src/lib/jobwatch.ts`), and stores
new ones in the private Blob store. `/api/new-jobs?key=$WATCH_KEY&since=<ISO>` returns
them for the ledger's nightly import. No Claude usage. The first run only records
what is already open; after that, new roles scoring 6/10 or more with no hard blocker
are pushed to the phone.

Setup: Vercel env `WATCH_KEY` (a long random string), used by `/api/new-jobs`,
`/api/tailor`, and `/api/job-watch?key=...` for the per-board report. The hourly
GitHub trigger needs no secret. Alerts are optional: set `NTFY_TOPIC` (a long,
hard-to-guess name) and either subscribe to it in the ntfy app or at ntfy.sh in a
browser, or also set `NTFY_EMAIL` to get each alert by email with no app.

# Tailored resume links

`/api/tailor?key=$WATCH_KEY&code=<code>&company=...&role=...&headline=...&skills=a,b,c`
makes `/r/<code>` show a version written for that role: a matching headline, a
"Prepared for" line, Work and Skills open, and the posting's skills listed first.
When a person has the page open for a few seconds, the phone gets an alert
(with `NTFY_TOPIC` set).
