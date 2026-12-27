# ARS VIVENDI — The Bodzio Collection

Christmas microsite. Vite + React + TypeScript. No backend and no analytics. The public site is intended for [https://bodzio.fun](https://bodzio.fun).

## Run locally

```bash
npm install
npm run dev
```

Then open the URL printed by Vite (usually `http://localhost:5173`).

```bash
npm run typecheck
npm run build
npm run preview
```

Vite `base` is `./`, so a later GitHub Pages project subpath can serve the same build.

## File placement

| File | Purpose |
| --- | --- |
| `public/favicon.ico` | Browser tab icon |
| `public/favicon.png` | 32×32 PNG favicon |
| `public/apple-touch-icon.png` | Home-screen icon |
| `public/assets/hero.png` | Hero landscape |
| `public/assets/record.png` | Earlier album cover, kept locally |
| `public/assets/bodzio/record-cover.webp` | The Record artwork |
| `public/assets/ministry.png` | Cabinet room for the game introduction |
| `public/assets/road.png` | Cinematic poster / still fallback |
| `public/assets/bodzio/gift/gift-start.webp` | First frame of the gift opening |
| `public/assets/bodzio/gift/gift-open.mp4` | Muted 3.4s gift-opening film |
| `public/assets/bodzio/gift/gift-finish.webp` | Final open-gift frame under the voucher |
| `public/assets/bodzio/posters/*.webp` | BodzioTube posters |
| `public/media/bodzio-tube/*.mp4` | BodzioTube films with original sound |
| `public/assets/bodzio/doomgram-hero.webp` | Doomgram hero photograph |
| `public/assets/bodzio/feed/*.webp` | Doomgram portraits |
| `public/assets/bodzio/bonus/fantasy-sheet-v2.webp` | NastyHub 2×2 sprite |
| `public/media/a-gentlemans-agreement.mp3` | Track 1 |
| `public/media/unanimously-nothing.mp3` | Track 2 |
| `public/media/the-long-way-home.mp3` | Track 3 |
| `public/media/the-road.mp4` | Optional original cinematic |
| `public/media/the-road.mp3` | Optional original instrumental; not mixed over the songs |
| `public/lyrics/a-gentlemans-agreement.txt` | Optional lyrics |
| `public/lyrics/unanimously-nothing.txt` | Optional lyrics |
| `public/lyrics/the-long-way-home.txt` | Optional lyrics |

Keep these filenames. The site discovers files at build time and does not request missing media. If an MP3 is absent, that track is disabled and labelled **Recording forthcoming**. If the video is absent, The Road shows the still image. If a lyrics file is absent, the lyrics control stays hidden.

## Add more tracks or lyrics

1. Place the audio file in `public/media/`.
2. Optionally place a UTF-8 lyrics file in `public/lyrics/`.
3. Add an entry to `collection.record.tracks` in `src/content/collection.ts` with `mediaFile` and `lyricsFile`.

## Add the cinematic

Place `public/media/the-road.mp4`. Playback starts only after a user action. Starting the film pauses the record player; starting a song pauses the film.

## Edit the personal note

Open `src/content/collection.ts` and edit `finePrint.personalNote`.

- Leave `supplied: false` for the local placeholder.
- Set `supplied: true` and replace `paragraphs` only with the author-written note.

A reveal in the interface is not privacy. Do not publish intimate text unless the author explicitly decides to.

## Gift intro and BodzioTube

On the first visit to the root URL, a gift dialog opens. After it is dismissed, the browser stores `ars-vivendi:gift-opened:v1`. Replay with `?gift=1`, or use **Reopen gift** in Fine Print or the footer. Deep links `#record`, `#ministry`, `#road`, `#reel-life`, `#doomgram`, `#lexagram`, `#after-hours`, `#claude` and `#chatgpt` skip the intro.

The dialog plays the muted opening film, then holds the matching finish still under the voucher. If the film is missing or motion is reduced, the finish still and voucher appear immediately. **Let the doomscrolling begin.** opens BodzioTube at `#reel-life`.

The browser shell holds BodzioTube, Doomgram, The Record, NastyHub, Claude and ChatGPT. Ministry and The Road remain below the shell.

## Current asset status

Present in this local edition:

- All four images in `public/assets/`
- Gift opening film and matching start/finish stills in `public/assets/bodzio/gift/`
- BodzioTube posters and films, Doomgram images, Record cover and NastyHub sprite
- All three MP3s in `public/media/`
- All three lyrics files in `public/lyrics/`

Not yet supplied:

- `public/media/the-road.mp4`
- `public/media/the-road.mp3`
- The finished personal note

## Tested vs awaiting

Tested locally:

- `npm run typecheck` and `npm run build`
- Hero, Record, Ministry, Road, Fine Print and footer at 390×844, 768px and 1440×900
- No horizontal overflow at those widths
- Track play/pause, next track, real duration, seek, and supplied lyrics
- Five cabinet turns, secretary replies, stat changes, ending, and replay
- Missing video fallback: still image, no fake play button
- `prefers-reduced-motion` disables the Road drift
- First-visit gift, skip, Escape, replay with `?gift=1`, deep links, and BodzioTube as the gift destination

Awaiting later: optional cinematic video, optional road instrumental, and the author-written personal note. The gift and browser-shell work stays local until the author approves publishing.

## GitHub Pages and bodzio.fun

Pushes to `main` build and publish through `.github/workflows/pages.yml`.

The custom domain is `bodzio.fun`. At the DNS provider, set:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `tereza-vac.github.io` |

Until those records exist, the temporary address is `https://tereza-vac.github.io/bodzio/`.
