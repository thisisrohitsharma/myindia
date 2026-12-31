# Handoff: India 2026 archive

Read this first, then WORKPLAN.md and REPORT.md. Written 30 December 2026.

- Live site: https://myindia-seven.vercel.app. Vercel deploys every push to `main`.
- Owner: Rohit Sharma. Reply to him in short Hinglish.
- State: 1387 events on 363 days, 1315 with a second line. 12 events, none of them big, still link to exam-preparation sites.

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
2. Check the date, the numbers and the wording. Of 345 checked so far, 90 were wrong, mostly in the date.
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

The big events listed at the end, then the other events that link to exam-preparation sites.

### B. Research day by day

1. Go through the year in date order, about ten days a round. Note in WORKPLAN.md the last date covered.
2. For each day, look for what is missing: politics, economy, courts, science, defence, sport, films, health, environment, accidents, and news from states with few entries (REPORT.md and WORKPLAN.md list them).
3. Add an event only with a source that gives its date. Search the archive first so that nothing is added twice.
4. Give every new event a second line, and a district in `scripts/places.txt` when the source names one.
5. 30 and 31 December can be filled only once those days are over.
6. Then: events for Daman and Diu.

### C. Improve the interface

One improvement a round, finished and tested, rather than many half done. Look at the live site first, on a phone width and a desktop width, and pick what helps a reader most. Ideas:

- Home page: a clearer first screen, and a lighter page (it loads about 3.5 to 4.5 MB)
- Day page: easier to scan when a day has many events
- State and sector pages: a short summary at the top, then the events
- Filters and search: easier to use with one hand on a phone
- Smoother motion on the 3D map and charts, switched off for people who ask for reduced motion

Keep the dark tricolour look, the Ashok Chakra footer, both languages, the credits and every existing page. Keep text readable and buttons big enough to tap. Take a screenshot before and after at 360 and 1280 pixels and look at both.

Design and speed, since 30 December:
- Link with `@/components/Go`, not `next/link`. It loads the next page on hover or touch only. The default link made the home page download 9.6 MB.
- The home and states maps fetch `/lite.json` when they come near the screen. Do not pass the full event list into them.
- `public/audio/desh.mp3` is an original tune written by `scripts/music.py`, so it needs no licence. It is off until someone presses Music, and it stops when a video starts. Do not swap in the national anthem, Vande Mataram or a film song.
- The legal pages are in `src/data/legal.ts`, in English and Hindi. They say visits are counted with Vercel Web Analytics and that there are no cookies, ads or forms. If you add any of these, change the privacy page first and its date.
- The footer जय हिन्द is saffron, white and green on navy in both themes, so the white stays readable.
- `src/components/Visits.tsx` counts visits, only in builds made by Vercel. The numbers are in the Vercel dashboard under Analytics. The Google Search Console code is in `src/app/layout.tsx`.
- Colours are the variables at the top of `src/app/globals.css`, one set for dark and one for light.

### Limits

At most three rounds a day, to spare the plan's usage limits. Tell Rohit once, at the end: what was added, corrected and improved, the counts before and after, and what needs him.

## Waiting for Rohit

- Videos: Rohit confirmed on 28 December that the video on /day/2026-03-28/ plays for him.
- The Prime Minister's photo and credit, as described in README.md.

## Big events still to check

None. Next: check dates of the smaller events that link to exam-preparation sites. Of 300 smaller ones checked on 28 December, 85 were wrong.

## Where the newer pages get their data

- `src/data/topics.json`: words that put an event in a topic
- `src/data/ministries.json`: words and sectors that put an event in a ministry, and the Budget amounts
- `src/data/proud.ts`: starts of headlines on the Proud India page. Change a headline and the build stops until this matches.
- District pages are made from `scripts/places.txt`.
