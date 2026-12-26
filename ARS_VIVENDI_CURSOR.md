# ARS VIVENDI — Cursor master brief
## Build the first working local edition from an empty directory

Act as lead frontend engineer, art director and meticulous QA reviewer. Build a complete, polished, mobile-first original microsite from scratch. Implement it, run it locally, inspect it at mobile and desktop sizes and fix problems. This is a Christmas gift for an audience of one, not a startup landing page. Do not publish, register anything, purchase anything or use paid APIs. Work locally only.

## 1. Creative direction

**Name:** ARS VIVENDI — The Bodzio Collection  
**Tagline:** The serious business of living.  
**Concept:** A fictional independent cultural publication combining three original songs, a tiny satirical cabinet simulator, a philosophical cinematic and a genuine personal note.

The recipient is a lawyer who values intellectual honesty, character, precision, tradition, independent judgement, history and curiosity. He appreciates dry British institutional satire, 1970s European adventure comedies and melodic guitar music, grand strategy games, fantasy literature, monarchy, motorsport, golf and fine cognac. He is technically literate and uses AI himself; he will immediately recognize synthetic media. The gift should not insult that intelligence.

The humor is deadpan, understated and self-aware. Imagine an impeccably typeset cultural journal that takes a ridiculous project entirely seriously. The core is affection, not flattery or a lesson about how he should live. References work even for a stranger. No biographical checklist, named political figures, real contact details, real photos or private personal information. No unlicensed film clips, exact game interfaces or soundtracks. Any audio/video comes from user-supplied original media. No celebrity imitation.

One central philosophical thread: ambition and judgment are valuable, but the richest hours of life are not always those we can measure, plan or optimize. Convey it indirectly, without motivational clichés.

## 2. Scope and implementation

- Vite + React + TypeScript with strict mode and plain CSS/CSS modules, only minimum dependencies. No backend. No database. No authentication. No external API/key. Single page, no router required. CSS transitions/IntersectionObserver are enough; GSAP only if truly necessary.
- Static assets must work both locally and later under a GitHub Pages project subpath. Configure Vite base as './'; construct public asset URLs via import.meta.env.BASE_URL, never absolute '/assets/...'.
- Native HTMLAudioElement (one instance shared by all tracks), native video when supplied, accessible controls and reliable browser behavior. Never autoplay audio/video with sound; every playback starts after a user action.
- Do not require missing binary media. Check the asset directory; copy provided local image files to canonical names as appropriate, never invent a filename. Missing assets must gracefully degrade to an elegant typography-led composition. Audio buttons that have no file are disabled with a succinct 'Recording forthcoming' label. The rest of the site still works.
- No ElevenLabs or Higgsfield API integration; generation is separate. No site deployment yet. No analytics, cookies, trackers or service workers. No remote image dependencies. Local fonts or tasteful system fallbacks.
- Four substantive sections. Keep content in typed config so the author can edit without touching layout. No separate dashboard, second game, fake loading animation, login, leaderboard, unnecessary carousel or dead buttons.
- GitHub Pages is public when later deployed. No real intimate correspondence, private information, API keys or secrets in the prototype. The author will supply the final personal note and decide whether to publish it. A UI reveal is NOT privacy.

## 3. Design system — deliberately NOT generic AI luxury

Visual tone: 1970s European independent cinema meets a restrained editorial publication, private record pressing and fictional British government dossier. Modern clean layout; vintage media texture only in artwork. No generic medieval fantasy logo, giant crown, excessive gold filigree. No gradient blobs, glassmorphism, glowing cards, pseudo-dashboard grid, unnecessary section numbering, filler badges, sparkles or emoji. No overuse of labels or aphorisms. Original interface.

- Ink/dark evergreen: #151916
- Deep green: #24382D
- Ivory/paper: #E9E3D5
- Antique brass: #B49A67 (accent only; ensure accessible contrast)
- Burgundy: #632F35 (rare accent)
- Text on paper: #20241F; muted text #5C6259; light text #F3EDE0; dark surface muted #B6B9AF.
- Headings: elegant high-contrast serif, e.g. Cormorant Garamond if local; fallback Georgia, 'Times New Roman', serif. Body/interface: Inter if local, otherwise system sans-serif. Use a single clear scale. Typography is primary; imagery supports it.
- Delicate hairline borders, plenty of whitespace, mostly square corners (0–4px), considered column widths. Editorial rhythm with dark and ivory sections; no identical repeated rounded cards.
- Desktop overall content width up to ~1140px with 48–64px gutters. Mobile 16–24px gutters; responsive layout, not scaled desktop. Headline responsive clamp() with no overflow. At 390px buttons and player's hit targets are >=44px.
- Gentle scroll reveals (200–450ms), no scroll hijacking, no constant motion. Respect prefers-reduced-motion. Focus rings and usable keyboard paths. Contrast WCAG AA in text and controls.
- Hero image is a standalone cinematic landscape, not a screenshot baked into UI. Use object-position and safe cropping; ensure heading readability with restrained dark overlay if needed. No text embedded in art.
- Make the site feel excellent at 390×844, since the recipient opens it from a QR code. On desktop: cinematic full width hero, album image/player in a two-column editorial layout, game as a single centered document, cinema poster with text beside/below, small plain personal note. On mobile: hero headline with CTA, single-column tracks, readable dossier.

## 4. Editorial layout and exact copy

### Header and hero
Small typographic wordmark "AV." or "ARS VIVENDI"; nav anchors: Record / Ministry / The Road. Keep nav compact; mobile can use an accessible menu if necessary. No dummy controls.
Title: **ARS VIVENDI**
Subtitle: **The serious business of living.**
Primary action: **Explore the collection** (scroll to Record).
A small edition line may read **Christmas edition · MMXXVI**.
One small credit near the bottom: **Artificial intelligence. Genuine intentions. Questionable use of resources.**
Do not scatter the same slogan through every section.

### The Record
Heading: **The Record**
Intro: *Three original recordings. No musicians were inconvenienced during production.*

Album artwork on one side, compact tracklist on other. One main cover is enough for all three tracks; optional separate art later. Clicking a playable track selects and plays it. Real play/pause, previous/next, duration/current time, seek range, optional volume/mute (use native mobile behavior). Audio progress must reflect actual media events, not fake values. Handle load errors, rejected play(), unavailable files, track completion, seeking before metadata, cleanup. Auto-advance only after playback was initiated and if next audio exists, or simply stop at end. Show real durations when loaded, no invented metadata. Optionally add download links to actual supplied MP3s.

Track config:
1. **A Gentleman's Agreement** — *An adventure in good company.* — media/a-gentlemans-agreement.mp3
2. **Unanimously Nothing** — *A song of considerable national importance.* — media/unanimously-nothing.mp3
3. **The Long Way Home** — *A case for taking the scenic route.* — media/the-long-way-home.mp3

Use optional per-track lyrics file (UTF-8 text), if supplied. Hide lyrics affordance when no lyrics file exists; do not generate or invent lyrics. The author has the existing songs from ElevenLabs and will provide files. The music may be AI-generated, but the selection and personal intent are human. Tiny repeat tooltip may say "Just one more turn." Only add if repeat actually works.

### The Ministry — A Matter of State
Heading: **The Ministry**
Game title: **A Matter of State**
Subtitle: *A historically inaccurate simulation of perfectly accurate human behaviour.*
One button: **Assume office**

A 60–120-second satirical choice game, not a recreation of an existing game. One image of an empty cabinet room sets atmosphere; switch to clean readable paper dossier for game. Three stats visible: Treasury, Credibility, Sanity. Start each at 50; clamp to 0–100; these are fictional in-game resource units, not moral judgments about the recipient. Five turns with 3 choices each. No timer, no complex mechanics, no fail state. Each decision reveals a one-line response by the Permanent Secretary and its numerical changes; only then does a Continue button advance. Prevent double clicks. At completion show title and one-sentence personalized outcome based on strongest stat. Replay resets all state. Keep keyboard navigation and focus on new heading or feedback appropriately; use aria-live politely.

Render each turn from data, preserving copy. Values in [Treasury, Credibility, Sanity]. Use short buttons and realistic bureaucratic voice, played perfectly straight.

1. **The Ministry of Economy**
   Brief: "The Ministry has requested two million pounds to investigate why government expenditure is so high."
   - Approve the investigation. [-15,+10,-5] → "A prudent investment, Minister. We shall require a further study to quantify the savings."
   - Investigate the investigation. [-8,+6,-10] → "Excellent. The feasibility committee is delighted to have a feasibility committee."
   - Decline. [+12,-6,+8] → "Of course. Shall I budget for the commission explaining why?"

2. **The Historical Commission**
   Brief: "A new border has been proposed. Both sides insist it is historically correct, although they cite different centuries."
   - Consult the archives. [-4,+10,-5] → "We have established that history is quite extensive."
   - Refer it to the legal advisers. [-8,+8,-4] → "We've found six precedents and seven interpretations."
   - Leave the map as it is. [+6,-4,+9] → "A most unusual use of cartography."

3. **The National AI Strategy**
   Brief: "The new intelligent system has recommended replacing all unnecessary procedures. Its own procurement process runs to 740 pages."
   - Commission an independent audit. [-12,+8,-6] → "The system has volunteered to evaluate its own independence."
   - Automate the paperwork. [+8,+3,-8] → "The forms will now be rejected at unprecedented speed."
   - Ask a human what is actually needed. [+5,-5,+12] → "A manual intervention. We shall describe it as an innovation."

4. **The Diplomatic Reception**
   Brief: "The protocol office asks whether a distinguished guest should be served VSOP or XO. An emergency position paper is ready."
   - Serve the XO. [-5,+8,+4] → "At last, a question with a mature answer."
   - Obtain three competing opinions. [-4,+5,-7] → "The committee would appreciate a second tasting."
   - Ask the guest. [+4,+2,+8] → "A novel precedent: consultation with the interested party."

5. **The Final Turn**
   Brief: "The country is still here. The cabinet wishes to schedule an extraordinary meeting on the proper use of the remaining evening."
   - Call the meeting. [-8,+8,-10] → "The evening will be saved, subject to availability."
   - Delegate the decision to a committee. [-5,+4,-5] → "Our descendants will thank us for the minutes."
   - Adjourn. [+3,+3,+12] → "Noted. For once, the matter has been resolved."

Ending by largest stat, tie-break Sanity then Credibility then Treasury:
- Treasury: **The Chancellor of Prudence** — "The Treasury is intact. Unfortunately, this may encourage further initiatives."
- Credibility: **The Distinguished Statesman** — "Your reputation is impeccable. The minutes will reflect this."
- Sanity: **The Sovereign of Common Sense** — "An unusual administration: you remembered that the evening was yours."
Then show the single final line **The Cabinet stands adjourned.** and Replay / Return to the collection. All satire is fictional. Do not make a political persuasion tool.

### The Road
Heading: **The Road**
Title/motto: **Aut viam inveniam aut faciam.**
Optional translation: "I will either find a way or make one." Do not attribute this to a named historical figure; attribution is uncertain.
The section is a quiet visual contrast to comedy. Use the panorama/poster of a solitary traveller / mountain pass. If a local cinematic video exists, show accessible native video with poster, playsinline, user-initiated playback and no autoplay. Pause music when the cinematic starts to avoid overlap. If video does not exist, show a beautiful still composition with slight optional CSS camera drift (disable under reduced motion) and no fake play button. Optional separate original instrumental score only if supplied, never use copyrighted game/film music.

Add one discreet italic epigraph below:
"Omnia tempus habent." — Ecclesiastes 3:1 (Vulgate).
"Everything has its time."
No lengthy explanation, no additional carousel of quotes. Do not use other unattributed aphorisms as genuine historical quotations.

### The Fine Print
Heading: **The Fine Print**
A minimal ivory paper letter or folded-note motif using CSS, not a long card. A reveal interaction only if a real editable personal note has been supplied; local prototype may show:
"Some things cannot be automated."
"Personal note to be added by the author."
Use a single clearly commented config field personalNote. Never invent a declaration of love, initials, the sender's name, private memories or real recipient details. The finished note is optional and user-authored. Keep it out of public hosting unless the author explicitly decides it is appropriate.
Footer:
"All rights reserved. All wrongs negotiable."
"Made with AI and unusually specific human intentions."
Use only one self-deprecating extra line at most: "Overengineered for an audience of one." Avoid excessive joke captions, fake seals, unnecessary numbering or empty labels.

## 5. Asset contract

The author will download the generated standalone images and place them in public/assets/ (or move them there if she has already copied files to the project). The reference images are art direction, not UI screenshots. Do not rasterize text into graphics or reproduce an existing brand. Use canonical filenames below:
- public/assets/hero.png (or .webp/.jpg): widescreen vintage Adriatic road / grand touring car. Hero.
- public/assets/record.png: square retro record sleeve artwork, no text. Album cover, add title as selectable HTML only if needed.
- public/assets/ministry.png: landscape cabinet room. Game introduction, not behind dense text.
- public/assets/road.png: widescreen solitary traveler / winter mountains. Cinematic poster or graceful fallback.
- public/media/a-gentlemans-agreement.mp3
- public/media/unanimously-nothing.mp3
- public/media/the-long-way-home.mp3
- public/media/the-road.mp4 (optional original video)
- public/media/the-road.mp3 (optional original instrumental; do not add overlapping audio)
- public/lyrics/a-gentlemans-agreement.txt etc. (optional user-supplied)
Use actual formats, update the config if files have a different suffix. Do not merely rename JPEG to WebP; if conversion is possible use real conversion, otherwise preserve JPEG/PNG. Optimize assets later, preferably width 1600–1920px w/quality appropriate for photos; lazy-load below-fold media and keep video preload metadata/none. Hero should load eagerly. When folders/files are missing expose a transparent status in README and retain elegant fallbacks; never make network requests for replacements. Use Vite build-time discovery or generated manifest, e.g. import.meta.glob for actual assets, and avoid sending requests for missing files.

## 6. Implementation and test workflow

Suggested structure:
    public/assets/
    public/media/
    public/lyrics/
    src/components/{Header,Hero,RecordPlayer,MinistryGame,Road,FinePrint,Footer}.tsx
    src/content/{collection,game}.ts
    src/styles/{tokens,global}.css
    src/App.tsx
    README.md

1. Inspect empty directory and installed node/npm. Initialize plain Vite React TS if necessary. Install minimum free dependencies. Don't overwrite unrelated files if directory is not empty. Report blockers rather than inventing asset availability.
2. Implement core content, responsive UI, working game, single real audio player and graceful media states. Keep copy as specified. Implement semantic document structure, accessible controls and genuinely finished local version, not placeholder landing page.
3. Start local dev server, run build and typecheck. If available, use browser screenshot automation (Playwright or Cursor browser) at 390x844, 1440x900, and 768px; inspect and improve screenshots, not just report success. Verify no horizontal overflow, text truncation, missing images, inaccessible focus, illegal autoplay, dead links, overlapping audio, or console errors. If browser tool unavailable, state that manual visual QA remains.
4. Test game all five turns, every choice, replay incl. stat bounds, progress and keyboard. Test actual loaded media play/pause/seek if MP3s are present; if absent verify the disabled state and no unsupplied requests. Verify optional video and note fallback. Check prefers-reduced-motion.
5. Produce README with exact local run commands, file placement table, how to add more tracks/lyrics or MP4, how to edit the note, and list of what is genuinely tested vs awaiting assets. Leave deployment for a separate phase.
6. Deliver concise implementation summary, exact commands and route, list of missing assets and test outcomes. Don't claim a visual or media test you did not run.

Definition of done: a local attractive, fast, responsive microsite with meaningful navigation, complete replayable game, polished album player that becomes functional as soon as actual audio files are added, and a cinematic section that does not depend on a video. No lorem ipsum, fake controls, fake media, generated private facts, or generic SaaS template.

Start implementing now, not merely writing a plan. The user values speed, restraint, quality and honest limits. If choosing between adding another feature and refining the core layout, refine the layout.

