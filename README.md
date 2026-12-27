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
| `public/assets/record.png` | Album cover |
| `public/assets/ministry.png` | Cabinet room for the game introduction |
| `public/assets/road.png` | Cinematic poster / still fallback |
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

## Current asset status

Present in this local edition:

- All four images in `public/assets/`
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

Awaiting later: optional cinematic video, optional road instrumental, and the author-written personal note.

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
