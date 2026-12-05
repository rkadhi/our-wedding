# Raj & Juhi · Our wedding

An original static wedding invitation for 15–16 January 2027. The production files in this directory are served from the root of `rkadhi/our-wedding` on GitHub Pages.

## Content

- Six selected personal photographs in `assets/photos`, preserved byte-for-byte from the new uploads. Each appears once on the page; all six open in the same accessible full-resolution viewer.
- The earlier D21 pre-wedding set is removed from the current site and current branch so the couple can reserve those pictures for their separate countdown plans. Git history is not rewritten.
- Immediate photo entrance; no full-screen gate or replay control.
- Animated date reveal, live countdown in India time, photographic story, six-function schedule, keyboard-accessible photo viewer, venue map and directions.
- Three selectable invitation-film cuts with guest-controlled playback and an individual download link.
- No RSVP form, first-party analytics, backend, subscription, paid template, or API key.
- The invitation text is original editorial copy. It does not invent a meeting date, proposal story or other biographical milestones.
- The printed invitation was used for names, dates, function starts and venue. Its private contact/address details are not published.

## Selected photographs

| Published asset | Original upload | Placement |
| --- | --- | --- |
| `sunset-together.jpeg` | `IMG_6580(1).jpeg` | Sunset entrance |
| `traditional-portrait.jpeg` | `IMG_7823.jpeg` | Main story portrait |
| `little-adventures.jpeg` | `IMG_7524.jpeg` | Landscape story photograph |
| `hand-in-hand.jpeg` | `IMG_7944.jpeg` | Walking portrait |
| `a-quiet-moment.jpeg` | `IMG_8177.jpeg` | Close portrait with joined hands |
| `flowers-for-you.jpeg` | `IMG_3384(1).jpeg` | Bouquet moment |

Mobile titles sit in the sunset sky, away from the couple’s faces. The travel photograph retains its full 4:3 frame. Captions do not assign unconfirmed occasions, places or dates to the photographs.

## Run and publish

Open `index.html` or use any static HTTP server. No build step or package install is required.

GitHub Pages: Settings → Pages → Deploy from a branch → `main` → `/ (root)`. Deployments can take a short time after commits. Site: https://rkadhi.github.io/our-wedding/

## Free resources and licenses

Cormorant Garamond, Manrope and Noto Sans Gujarati are self-hosted under SIL OFL 1.1; licenses and sources are in `assets/fonts`. CSS, JavaScript, layout and the monogram are custom. Couple photography belongs to its respective rights holders; public use is at the couple’s direction. There is no unlicensed Bollywood recording.

Venue directions use the Google Maps link published by https://kingwaterparkandresort.in/. Displayed address follows the couple’s invitation; Google Maps uses the venue’s official pin. No guessed coordinates are used.

## Invitation films

`assets/film/royal-romance.mp4`, `save-the-date.mp4` and `golden-evening.mp4` are three edits of the same original 3D scene: the full invitation, a shorter invitation and a warm evening edit. They are not three separately produced 3D concepts. The films use an original instrumental score, free Blender and FFmpeg tooling, and no commercial Bollywood recording. No paid generation, premium footage or paid soundtrack is required.

The page uses a single native video player, initially set to `preload="none"`, with a shared poster. Choosing a different cut pauses the current film and resets the player; it never starts playback automatically. The selected cut is announced for assistive technology, and its download link updates with the selection. The first film remains available without JavaScript; the other MP4 files are also available directly at the paths above.

## Accessibility and behavior

All main content and photos work without JavaScript. Motion respects `prefers-reduced-motion`; the date reveal has a keyboard button. The gallery supports Escape, previous/next controls, arrow keys and touch swipes. Calendar entries contain six verified start times; end times are not invented. Responsive layouts cover phone, tablet and desktop.
