# Murmur product website

A standalone React/Vite site for Murmur, drawn as speckled paper over a painted marsh (the name is a starling murmuration).

## Run locally

```bash
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`, with every page already rendered (see below).

## Where downloads come from

Murmur is published as GitHub releases of the app repo,
[shubhamsWEB/murmur-app](https://github.com/shubhamsWEB/murmur-app/releases). Every release carries `Murmur.dmg`,
and the Download buttons link to `releases/latest/download/Murmur.dmg`, so they always get the newest version.
To publish one, run `./scripts/release.sh` in the app repo.

The version and size on the page come from the latest release: once when the site is built, and again in the
visitor's browser, so a new release shows up without redeploying. Set `VITE_DOWNLOAD_URL` to link somewhere else.

## The launch film

The film plays in [Video.js](https://videojs.org) (`@videojs/react`, `src/FilmPlayer.jsx`). The page shows only the
poster and a button until then. The player loads in the background once the page has loaded and the film is near
the screen, and takes over on the click.

- **Streamed** (HLS, `public/media/film/master.m3u8`): 1080p, 720p, 480p and 360p, chosen for the connection and the
  player's size, or picked in the settings menu. Where streaming isn't possible, or the stream fails, the MP4 in
  `public/media/murmur-film.mp4` plays from the same point.
- **Chapters** on the timeline (`public/media/film/chapters.vtt`, written by hand), and a preview frame while
  scrubbing (`storyboard.jpg` and `storyboard.vtt`).
- **Captions** (`public/media/film/captions.vtt`, written by hand), off until they're turned on in the player.

For a new film, put its master MP4 through `scripts/film.sh` (it needs ffmpeg). Then write its chapters and captions, and replace
`murmur-film.mp4` and `murmur-film.jpg`.

## Search engines and AI assistants

Most crawlers, and almost every AI assistant's, read a page without running its JavaScript. So `npm run build` renders
every page to finished HTML: it builds the site, builds `src/entry-server.jsx` for Node, and runs
`scripts/prerender.mjs`, which writes each page's `index.html` with its own title, description, canonical address,
link previews and structured data (schema.org JSON-LD, from `src/seo.js`). In the browser, React takes over the HTML
that's there. `npm run dev` still renders in the browser, without any of that.

- **Pages**: the home page, and the guides in `src/guides.js`, one page each for what people search for: a Wispr Flow
  alternative, voice typing on Mac, on Windows, Hinglish voice typing, offline speech to text. Each is listed in the
  sitemap and linked from every page's footer. To add one, add it to `guides`; it gets its address, head and sitemap
  entry from there. The comparison's prices are dated (`comparedOn`): check them again before changing them.
- **Also written**: `sitemap.xml`, `robots.txt` (every crawler welcome, AI assistants' included), `llms.txt` (a plain
  summary for AI assistants and coding agents) and `404.html` (not indexed).
- **IndexNow**: after each deploy, `scripts/indexnow.mjs` asks Bing and the other IndexNow engines to crawl the
  pages again. The key is the file `public/<key>.txt`; it's public by design.
- The site's address comes from `VITE_SITE_URL` (the Pages workflow sets it), otherwise https://usemurmur.org.

## Deploying

**GitHub Pages** (live at https://usemurmur.org): every push to `main` builds and publishes
the site through `.github/workflows/pages.yml`. One-time setup: repo **Settings → Pages → Build and deployment →
Source: GitHub Actions**. The workflow sets the base path and the full address for link previews itself, and still
works if you change the custom domain.

**The old address**, usemurmur.live, sends every page to the same one here (a redirect rule in Cloudflare, where its DNS
is). Keep that domain: old links and install commands use it, and `cloud.usemurmur.live` is Murmur Cloud's address in
every copy of the app.

Any other static host works too (Vercel, Netlify): build command `npm run build`, output directory `dist`.
Elsewhere, set `VITE_SITE_URL` to the site's address.

## How it's put together

Speckled paper with ruled lines, line-drawn computers, and a painted marsh behind the paper. The home page plays
itself: press a key on it once, or the space bar, and it runs from start to end, out loud. A person asks, the starling
does it and says so. From then on every part starts when it's scrolled to. Another press pauses. There's one starling, and
it comes along: scroll on, and it flies out of the page and to the next part, in 3D.

- `src/App.jsx` lists the home page's parts, in order. `src/home/` draws them, `src/play/` runs them, and their styles
  are in `src/stage.css`.
- `src/play/show.js` decides what plays: the press that starts it, pausing, the part that's in front of the visitor, the
  sound switch, and the reminder that finds them later.
- `src/play/player.js` is what every part shares: a clock that stops while it's paused (`clock.js`), the lines being said,
  and the bird (`starling.js`), which finds its places by their `data-at` names, so the same play runs on a phone. Each
  part's own story is its `play()`: `director.js` and `plays.js` for the first screen, then `live.js`, `later.js`,
  `languages.js` and `privacy.js`.
- `src/play/along.js` is the starling's way down the page. Every part has a bird to play with, and only the one where the
  starling is shows. In between it flies over the page, and keeps up with a visitor who scrolls too fast for it to land. On
  the way it may sit on a key, on torn paper, on a line or on a headline's tall letters: `src/home/Along.jsx` has the list.
  Nothing on it may put the starling in front of words, in any size of window. A part starts once it's there. The reminder
  borrows it.
- `src/play/solid.js` draws the starling while it flies: the app's 3D model, trimmed to 45 KB, its wings and its shadow on
  the page, in WebGL and without a library. `src/play/aloft.js` says how it holds itself: where it heads, how far it leans
  into a turn, when it beats its wings, glides or brakes. On the ground it's in pictures, which the 3D one matches, so that
  nobody sees where the one takes over from the other. Where there's no WebGL, or only a slow one, it flies in pictures too.
- What's said is in `src/play/lines.js`, with the second each word starts and how loud it is, for the words on the key,
  its bars and the bird's beak. The recordings are in `public/media/say/`, one for each line: change a line in both.
  Murmur speaks in its own voice (`murmur-engine voice-service` in the app repo); the person is Sarvam's Deven and Priya
  its Zarina, both Bulbul v4. `src/play/voice.js` plays them.
- If a recording doesn't come, or the sound is off, the show runs the same with its words on the key. With less motion
  asked for, every part has its own bird, which is simply where it was going. Without JavaScript each part shows how it
  starts.
- `public/art/starling/` has the bird's pictures, ten to a row: its four moves, the app's own (`shell/starling` in the app
  repo); `bird-talk.webp`, the first ten frames of it waiting with the beak open a little, more and wide; `bird-step.webp`,
  leaving and arriving; and `bird-fly.webp`, flying, for where it can't be in 3D. `solid.bin` is its shape and `solid.webp`
  how the light falls on it. All of it comes from the app's Blender file, which isn't here, with `scripts/starling/`:
  `fly.py` gives the bird its wings and says how to run the three. Do it again when the app's bird changes.
- `src/Features.jsx` is `/features/`, all of it in words, with its sections in `src/features/`. Addresses given out
  before the home page played itself (`/#meetings` and so on) go there: `src/play/old-places.js`.
- `src/Site.jsx` picks the page for an address, `src/Guide.jsx` and `src/FilmPage.jsx` draw the others, and
  `src/Parts.jsx` holds what every page shares.
- `src/motion.js` holds the scroll motion. It writes a few numbers (`--drawn`, `--grown`) on the parts they're for, and
  `src/styles.css` moves things by them. Never on `<html>`: that styles the whole page again on every frame, and
  scrolling stutters. It also fetches each painting two and a half screens ahead. `index.html` puts `moving` on `<html>`
  before the page is drawn; without it (less motion asked for, or no JavaScript) nothing is pinned and every scene is
  laid out in full.
- `src/flocks.js` draws the starlings that gather into a voice (`/features/`), the flock at dusk and the stars in the
  footer, on canvases.
- `src/schedule.js` reads "every weekday at 9:30, open my calendar" for the list visitors can try.
- `public/art/` is the marsh, painted by `scripts/marsh.c`, which writes it in layers of raw RGBA, 2400 by 1350. The day
  is saved as one WebP; dusk keeps its layers, so that the night and its stars can come between them in the footer.
- `src/releases.js` is the "Recent releases" list. Add a line when you publish a release.
- `src/release.js` holds the download links and fetches the latest release's version and size.
- `public/og.png` is the picture in link previews, 1200 by 630.
- Type: Host Grotesk, served from `public/fonts` (SIL Open Font License, `OFL.txt` beside it).
- Colours: paper `#dfddd7`, ink `#171614`, night `#15132a`, and the brand coral `#ff6f61`.
