# Handoff: India 2026 archive

Read this first, then WORKPLAN.md and REPORT.md. Written 28 December 2026.

- Live site: https://myindia-seven.vercel.app. Vercel deploys every push to `main`.
- Owner: Rohit Sharma. Reply to him in short Hinglish.
- State: 823 events on 359 days, 417 with a second line. 342 events, 25 of them big, still link to exam-preparation sites.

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

The big events listed at the end, then the other events that link to exam-preparation sites.

### B. Research day by day

1. Go through the year in date order, about ten days a round. Note in WORKPLAN.md the last date covered.
2. For each day, look for what is missing: politics, economy, courts, science, defence, sport, films, health, environment, accidents, and news from states with few entries (REPORT.md and WORKPLAN.md list them).
3. Add an event only with a source that gives its date. Search the archive first so that nothing is added twice.
4. Give every new event a second line, and a district in `scripts/places.txt` when the source names one.
5. 4 January and 1 May are empty and hard to fill. 28 to 31 December can be filled only once those days are over.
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

## Big events still to check

1. 1/1: India takes the BRICS chair from Brazil, for the fourth time
2. 15/1: Army Day parade is held in Jaipur, the first outside a cantonment
3. 15/3: Election Commission sets April polls for Assam, Kerala, Tamil Nadu, West Bengal and Puducherry
4. 14/4: PM Modi opens the Delhi-Dehradun corridor
5. 22/5: Balangir and Sasaram touch 48°C and Varanasi 47°C as India has 97 of the world's 100 hottest cities
6. 11/6: Assam and Nagaland agree to explore oil and gas in their disputed border belt
7. 2/7: Maruti Suzuki's Kharkhoda plant in Sonipat is inaugurated with Japan's PM present
8. 7/7: CG Semi opens a chip packaging plant at Sanand
9. 11/7: Stealth frigate INS Mahendragiri joins the Eastern Fleet at Visakhapatnam
10. 26/7: Nandan Nilekani is asked to lead a six-member task force on exam reform
11. 6/8: Punjab ranks first in NITI Aayog's school education index, ahead of Kerala
12. 9/9: Home Ministry proposes a special constitutional chapter and an elected body for Ladakh
13. 25/9: About 526 kg of narcotics is seized at sea west of Lakshadweep and taken to Mumbai
14. 27/9: India's first LNG-powered train is flagged off from Sabarmati, Ahmedabad
15. 11/10: Lakshadweep is declared fully literate
16. 15/10: PM Modi opens Leh's new airport terminal and projects worth about ₹3,350 crore by video link
17. 6/11: Deep-sea submersible MATSYA-6000 finishes trials without crew at Kattupalli, Thiruvallur
18. 8/11: Anuj Shrivatri becomes India's 100th chess grandmaster
19. 14/11: India win the Under-19 Asia Cup in Oman, beating Pakistan by one wicket
20. 17/11: India beat Pakistan 2-1 to win the SAFF Championship in men's football
21. 20/11: The 57th International Film Festival of India opens in Goa
22. 23/11: India and Nepal flag off the Ayodhya-Janakpur Saryu-Kamala Express
23. 25/11: A ₹2,014 crore airport at Doloo in Cachar is approved
24. 4/12: Four cubs born at Kuno on Cheetah Day take the count to 66, 47 of them born in India
25. 12/12: The first fully Indian-made AK-203 rifle is handed over at Korwa, Amethi
