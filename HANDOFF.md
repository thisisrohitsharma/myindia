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

## What to do

Rohit wants deeper research on every day of 2026 and a better interface. Alternate the three kinds of round below, starting with A.

### A. Check sources

The big events are all checked (see the end of this file). Next: the other events that link to exam-preparation sites.

### B. Research day by day

1. Go through the year in date order, about ten days a round. Note in WORKPLAN.md the last date covered.
2. For each day, look for what is missing: politics, economy, courts, science, defence, sport, films, health, environment, accidents, and news from states with few entries (REPORT.md and WORKPLAN.md list them).
3. Add an event only with a source that gives its date. Search the archive first so that nothing is added twice.
4. Give every new event a second line, and a district in `scripts/places.txt` when the source names one.
5. 4 January and 1 May now have events (added 28 December). 28 to 31 December can be filled only once those days are over.
6. Then: Sensex closes after 19 October, more videos (9 now, 24 wanted), events for Daman and Diu.

### C. Improve the interface

One improvement a round, finished and tested, rather than many half done. Look at the live site first, on a phone width and a desktop width, and pick what helps a reader most. Ideas:

- Home page: a clearer first screen, and a lighter page (it loads about 3.5 to 4.5 MB)
- Day page: easier to scan when a day has many events
- State and sector pages: a short summary at the top, then the events
- Filters and search: easier to use with one hand on a phone
- Smoother motion on the 3D map and charts, switched off for people who ask for reduced motion

Keep the dark tricolour look, the Ashok Chakra footer, both languages, the credits and every existing page. Keep text readable and buttons big enough to tap. Take a screenshot before and after at 360 and 1280 pixels and look at both.

### Limits

At most three rounds a day, to spare the plan's usage limits. Tell Rohit once, at the end: what was added, corrected and improved, the counts before and after, and what needs him.

## Waiting for Rohit

- Does a video play on his phone? https://myindia-seven.vercel.app/day/2026-03-28/, then Details and the play button. If not, make the video box open YouTube instead.
- The Prime Minister's photo and credit, as described in README.md.
- Branch `claude/rounds-2026-12-28` waits to be merged. Either he runs the full tests and merges it, or he says yes to installing the node packages, Python Playwright and Chrome so that a session can run them.

## Big events still to check

None. All 25 that were listed here were checked against ministry, broadcaster or newspaper pages on 28 December 2026. See REPORT.md for what changed.

## Tests on the session of 28 December

That session had no installed node packages and no Chrome, and installing them needs Rohit's yes. So `npm ci`, `npm run build` and `python3 scripts/test-site.py` were not run, and the work was pushed to the branch `claude/rounds-2026-12-28`, not to `main`. `generate.py` was run with the committed `src/data/world.json` in place of its one node step, then `check-data.mjs` and `report.py`. Vercel's preview build of the branch succeeded, so the site builds. `test-site.py` (broken links and overflow at phone and desktop widths) is still to run on that branch before merging it.
