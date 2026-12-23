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

Speckled paper with ruled lines, line-drawn computers, and a painted marsh behind the paper. The specks are starlings:
they gather into a voice, the voice into a sentence, and the paper tears open on a day at the marsh, from nine in the
morning until night.

- `src/App.jsx` lists the home page's sections, in order; `src/home/` holds them, and `src/content.js` their words.
  `src/Site.jsx` picks the page for an address, `src/Guide.jsx` and `src/FilmPage.jsx` draw the others, and
  `src/Parts.jsx` holds what every page shares.
- `src/motion.js` holds all scroll motion. It writes a few numbers (`--page`, `--lift`, `--drawn`, `--grown`) for
  `src/styles.css` to move things by. `index.html` puts `moving` on `<html>` before the page is drawn; without it
  (less motion asked for, or no JavaScript) nothing is pinned and every scene is laid out in full.
- `src/flocks.js` draws the starlings and the stars on canvases. `src/marsh.js` paints the marsh on the day's canvas:
  as pictures of their own its layers needed more memory than Chrome gives a page, and blocks of them went missing.
- `src/home/Orb.jsx` is the app's own Live orb: the same layers, colours, sizes and speeds as `LiveBar.swift` and
  `TaskCursor.swift` in the app repo, where 1em is one of the app's points. Change it when the app's changes.
- `src/schedule.js` reads "every weekday at 9:30, open my calendar" for the list visitors can try.
- `public/art/` is the marsh in layers, at dawn, day and dusk, painted by `scripts/marsh.c`. It writes raw RGBA,
  2400 by 1350, which is then saved as WebP.
- `src/releases.js` is the "Recent releases" list. Add a line when you publish a release.
- `src/release.js` holds the download links and fetches the latest release's version and size.
- `public/og.png` is the picture in link previews, 1200 by 630.
- Type: Host Grotesk, served from `public/fonts` (SIL Open Font License, `OFL.txt` beside it).
- Colours: paper `#dfddd7`, ink `#171614`, night `#15132a`, and the brand coral `#ff6f61`.
