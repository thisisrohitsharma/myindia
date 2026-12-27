# Handoff: India 2026 archive

Read this first, then WORKPLAN.md and REPORT.md. Written 28 December 2026.

- Live site: https://myindia-seven.vercel.app. Vercel deploys every push to `main`.
- Owner: Rohit Sharma. Reply to him in short Hinglish.
- State: 843 events on 361 days, 436 with a second line. 317 events, none of them big, still link to exam-preparation sites (310 to examveda.com, handwrittennotes.store or gktoday.in).

## Rules

1. Write only what a source you have found supports. Never fill a fact from memory. If sources disagree, say so.
2. Put facts in your own words. Do not copy sentences.
3. No photos of public figures and no media without a licence. The Prime Minister's photo waits for a file from Rohit.
4. Stay neutral on politics. Keep the disclaimer, the credits and the corrections address.
5. Every English line needs a matching Hindi line, with the same numbers.
6. Do not go around a site that refuses access. Use another source.
7. Do not remove pages or features. Do not change accounts, billing, domains or repository settings.
8. Run `git pull` first, and look at the log so that two sessions do not do the same work.

## One round

1. Take up to 20 events that link to an exam-preparation site, big ones first. Search for a ministry page, broadcaster or newspaper for each.
2. Check the date, the numbers and the wording. Of 40 checked so far, seven were wrong, mostly in the date.
3. Edit the text files, never `src/data/months/*.json`, which are generated:
   - `scripts/new-events.txt`: `MMDD|STATES|SECTOR|MAJOR|English|URL|Hindi`
   - `scripts/events.txt` and `scripts/extra-events.txt`: the Hindi is in `scripts/hindi.txt`, line by line, so change dates in both
   - `scripts/details.txt`: `start of title|English|Hindi`, plus `|URL` when the line comes from another page than the event
   - Changing a title? Change it in `scripts/added-2026-12-28.txt` and `scripts/details.txt` too.
4. Run, in order:
   - `python3 scripts/generate.py`
   - `node scripts/check-data.mjs`
   - `python3 scripts/report.py`
   - `npm ci && npm run build`
   - `python3 scripts/test-site.py` (needs Python Playwright and Chrome at `/usr/bin/google-chrome`). It must end with `[]` and show no broken links or OVERFLOW lines.
5. Update the numbers in REPORT.md, WORKPLAN.md and this file.
6. Push to `main` only if every step passed. Then check that the Vercel deployment succeeded.

## What to do, in this order

1. Done: the 25 big events.
2. After 31 December: events for 28 to 31 December, which are still empty.
3. The other events that link to exam-preparation sites, big states first.
4. Second lines for big events that have none.
5. Sensex closes after 19 October (`src/data/sensex.ts`), more videos (9 now, 24 wanted), events for Daman and Diu.

Stop after three rounds a day, to spare the plan's usage limits. Tell Rohit once, at the end: what was corrected, the counts before and after, and what needs him.

## Waiting for Rohit

- Does a video play on his phone? https://myindia-seven.vercel.app/day/2026-03-28/, then Details and the play button. If not, make the video box open YouTube instead.
- The Prime Minister's photo and credit, as described in README.md.

## Big events still to check

None. All 25 that were listed here were checked against ministry, broadcaster or newspaper pages on 28 December 2026. See REPORT.md for what changed.

## Tests on the session of 28 December

That session had no installed node packages and no Chrome, and installing them needs Rohit's yes. So `npm ci`, `npm run build` and `python3 scripts/test-site.py` were not run, and the work was pushed to the branch `claude/rounds-2026-12-28`, not to `main`. `generate.py` was run with the committed `src/data/world.json` in place of its one node step, then `check-data.mjs` and `report.py`. Run the full list above on that branch before merging it.
