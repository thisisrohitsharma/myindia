# myindia: India 2026

A static, searchable archive of India in 2026. Next.js (App Router), TypeScript, Three.js and Fuse.js.

The site is non-commercial: no ads, sponsors or sales. Visits are counted without cookies. The code is open source under the [MIT licence](LICENSE). Who owns the text, photos, fonts and map data is in [CREDITS.md](CREDITS.md). Questions: hello@rohitsharma.live.

## Run

```
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the finished site to out/
```

Upload the contents of `out/` to any static host. For a subfolder such as `/india-2026`, build with `NEXT_PUBLIC_BASE_PATH=/india-2026 npm run build`.

## Put it online

**Vercel:** import this repository at vercel.com and press Deploy. No settings need changing.

**Live site:** https://myindia-seven.vercel.app. Vercel rebuilds it after every push to `main`.

**GitHub Pages (not in use):** in Settings, Pages, set Source to "GitHub Actions". Then open Actions, "Deploy to GitHub Pages", Run workflow. The site appears at `https://thisisrohitsharma.github.io/myindia/`.

## Add the Prime Minister's photo

1. Pick a photo you may use, for example an official one with its terms of use.
2. Save it as `public/img/pm.jpg` (`.webp` and `.png` also work). A portrait shape fits best.
3. Write the credit line in `public/img/pm-credit.txt`.
4. Push, or run `npm run build`. The photo appears on the home page and the PM visits page.

## Site address

Vercel fills in the address for the sitemap and share image by itself. On another host, build with `NEXT_PUBLIC_SITE_URL=https://your-site.in npm run build`.

What is done and what is open: see [WORKPLAN.md](WORKPLAN.md) and [REPORT.md](REPORT.md).

## Add or fix an event

Add a line to `scripts/new-events.txt`:

```
MMDD|STATE|SECTOR|MAJOR|One plain sentence|https://source|Hindi text
1228|BR/UP|P|1|Example event text|https://example.com/story|उदाहरण
```

Use `00` for the day when the source gives only the month. State codes are in `scripts/generate.py`, sector letters in `src/data/labels.ts`. Then run:

```
python3 scripts/generate.py
npm run check
npm run build
```

After adding later dates, change `LAST` in `src/data/labels.ts`.

## Where things are

- `scripts/places.txt`: place names and the district each belongs to. `python3 scripts/generate.py --miss` lists events without a district
- `src/data/districts`: one map file per state
- `src/data/more.ts`: IPOs, cricket, exams, fuel, Budget, state GDP, festivals
- `src/data`: events by month, bills, PM visits, prices, rankings, videos
- `src/locales`: one JSON file per language. Missing keys fall back to English. Edit the source in `scripts/lang.py`
- `src/app`: pages. `src/components`: map, 3D ring, charts, search, navigation

`generate.py` needs Python 3 and the installed node packages.

## Embed in another site

Host `out/`, then add:

```html
<iframe src="https://YOUR-SITE/india-2026/" title="India 2026" style="width:100%;height:90vh;border:0" allow="fullscreen" loading="lazy"></iframe>
```

To change the Hindi of an older event, edit the matching line in `scripts/hindi.txt`. Its lines follow `events.txt`, then `extra-events.txt`.
