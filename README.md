# Raj & Juhi · Our wedding

An original static wedding invitation for 15–16 January 2027. The production files in this directory are served from the root of `rkadhi/our-wedding` on GitHub Pages.

## Content

- Six selected personal photographs in `assets/photos`, preserved byte-for-byte from the new uploads. Each appears once on the page; all six open in the same accessible full-resolution viewer.
- The earlier D21 pre-wedding set is removed from the current site and current branch so the couple can reserve those pictures for their separate countdown plans. Git history is not rewritten.
- Warm ivory double doors against a floral wedding setting, with a small burgundy R&J mark, a softly recessed frame and simple brass pulls. Both the entire doorway and the prominent “Enter our celebration” button open the invitation, with immediate “Opening…” feedback. Both controls support keyboard activation; Escape dismisses immediately, and direct section links bypass the entrance. There is no visible Skip entrance control.
- A prominent countdown at the very top of the invitation, calculated against the ceremony at 18:30 local time on 16 January 2027. There is no header, desktop navigation or mobile menu.
- Animated date reveal, photographic story, six-function schedule, keyboard-accessible photo viewer, venue map and directions.
- Video section, film navigation, player, selection controls and playback code removed at the couple’s request. The page loads no video.
- An original transparent R&J monogram on the entrance gates, date seal, closing and footer.
- A background request counts invitation page loads, including refreshes. The report is owner-only. The tracker respects Global Privacy Control and Do Not Track.
- The invitation text is original editorial copy. It does not invent a meeting date, proposal story or other biographical milestones.
- The printed invitation was used for names, dates, function starts and venue. Its private contact/address details are not published.

## Selected photographs

| Published asset | Original upload | Placement |
| --- | --- | --- |
| `sunset-together.jpeg` | `IMG_6580(1).jpeg` | Sunset entrance |
| `traditional-portrait.jpeg` | `IMG_7823.jpeg` | Main story portrait |
| `little-adventures.jpeg` | `IMG_7524.jpeg` | Landscape story photograph |
| `garden-evening.jpeg` | `IMG_0100.jpeg` | Garden portrait |
| `a-quiet-moment.jpeg` | `IMG_8177.jpeg` | Close portrait with joined hands |
| `everyday-smiles.jpeg` | `IMG_7380.jpeg` | Daylight casual selfie |

Each selected photo has a different setting/outfit combination. The repeated traditional walking image and second rose-session image have been replaced. The gallery uses a staggered editorial composition on desktop and a featured portrait with two smaller images on mobile. Mobile titles sit in the sunset sky, away from the couple’s faces. The travel photograph retains its full 4:3 frame. Captions do not assign unconfirmed occasions, places or dates to the photographs.

## Run and publish

Open `index.html` or use any static HTTP server. No build step or package install is required.

GitHub Pages: Settings → Pages → Deploy from a branch → `main` → `/ (root)`. Deployments can take a short time after commits. Site: https://rkadhi.github.io/our-wedding/

## Free resources and licenses

Cormorant Garamond, Manrope and Noto Sans Gujarati are self-hosted under SIL OFL 1.1; licenses and sources are in `assets/fonts`. CSS, JavaScript, layout and the monogram are custom. Couple photography belongs to its respective rights holders; public use is at the couple’s direction. There is no unlicensed Bollywood recording.

Venue directions use the Google Maps link published by https://kingwaterparkandresort.in/. Displayed address follows the couple’s invitation; Google Maps uses the venue’s official pin. No guessed coordinates are used.

## Archived invitation films

`assets/film/royal-romance.mp4`, `save-the-date.mp4` and `golden-evening.mp4` are three edits of the same original 3D scene: the full invitation, a shorter invitation and a warm evening edit. They are not three separately produced 3D concepts. The films use an original instrumental score, free Blender and FFmpeg tooling, and no commercial Bollywood recording. No paid generation, premium footage or paid soundtrack is required.

These previous deliverables remain in the repository for preservation. The website contains no film section, player, download link or reference to these files.

## Monogram and design direction

### Wedding entrance backdrop

Original desktop and mobile backdrops were made with the built-in image-generation tool on 6 December 2026 and encoded to WebP for the website. These are decorative artwork, not photographs of the booked wedding venue. Source images are preserved in the working project; deployed assets are `assets/entrance/wedding-garden-desktop.webp` and `assets/entrance/wedding-garden-mobile.webp`. No stock subscription, external API key, or purchased asset was used.

Desktop generation prompt:

> Use case: stylized-concept. Asset type: original decorative background artwork for Raj and Juhi's elegant Indian wedding invitation website. Create a premium, serene, softly cinematic Indian shaadi welcome setting: a warm ivory and pale champagne plaster wall, delicate cascading white jasmine garlands and lush but restrained arrangements of ivory roses with a little dusty blush, soft green leaves, subtle warm light and small antique brass oil lamps near the lower outer corners. A few natural petals on a pale stone floor. Realistic three-dimensional materials and detailed flowers, refined Indian wedding styling, calm romantic daylight with a warm golden glow. The wall through the middle must be smooth and quiet for a real interactive ivory doorway and its button to be overlaid by the website. Decorations belong around the outer edges and upper corners. This must clearly feel like a beautiful wedding entrance setting even without any words. No people, no letters, no text, no logo, no watermark, no actual door, no doorway, no arch, no window, no columns, no heavy red drapes, no saturated yellow or orange flowers, no garish stage or dense ornaments. Render the setting only, not a website mockup. Composition: wide landscape 3:2, approximately 1536x1024. Floral and jasmine detail should occupy the outer left and right 20 percent and the upper edge, with some tasteful floor floral arrangements at the outer lower corners. The central 50 percent from top to bottom is clear soft champagne wall and floor, ready for overlay. Balanced composition, subtle depth, crisp floral detail.

Mobile generation prompt:

> Use case: stylized-concept. Asset type: original decorative background artwork for Raj and Juhi's elegant Indian wedding invitation website. Create a premium, serene, softly cinematic Indian shaadi welcome setting: a warm ivory and pale champagne plaster wall, delicate cascading white jasmine garlands and lush but restrained arrangements of ivory roses with a little dusty blush, soft green leaves, subtle warm light and small antique brass oil lamps near the lower outer corners. A few natural petals on a pale stone floor. Realistic three-dimensional materials and detailed flowers, refined Indian wedding styling, calm romantic daylight with a warm golden glow. The wall through the middle must be smooth and quiet for a real interactive ivory doorway and its button to be overlaid by the website. Decorations belong around the outer edges and upper corners. This must clearly feel like a beautiful wedding entrance setting even without any words. No people, no letters, no text, no logo, no watermark, no actual door, no doorway, no arch, no window, no columns, no heavy red drapes, no saturated yellow or orange flowers, no garish stage or dense ornaments. Render the setting only, not a website mockup. Composition: tall portrait 9:16, approximately 1024x1792. Designed specifically for a phone screen. Keep a clearly visible soft jasmine-and-ivory-flower garland across the top edge, floral details framing the far left and right edges, and delicate arrangements with small brass lamps in the lower corners. The central 70 percent of the width between 14 and 80 percent height is calm empty pale champagne wall to place a tall interactive ivory door. The lower centre must remain quiet for a burgundy button. Flowers must remain visible around the edges of a narrow portrait phone viewport.

### R&J monogram

The decorative wedding setting uses two generated assets: `assets/entrance/wedding-garden-desktop.webp` and `assets/entrance/wedding-garden-mobile.webp`. The responsive picture selects a portrait composition on phones so the floral setting remains visible around the functional doors. The artwork is decorative, has empty alternative text, never intercepts clicks, and fades away with the entrance. It contains no paid stock asset or template.

`assets/brand/rj-monogram.png` is the original transparent 1312 × 1199 PNG generated specifically for Raj & Juhi using the built-in image-generation tool. Its alpha channel is preserved. No paid stock mark, template, external API key or purchased asset is used.

Generation prompt: “Use case: logo-brand. Asset type: final wedding monogram for the Raj and Juhi wedding website, used in a navigation header, invitation seal and closing signature. Create ONE original sophisticated R&J monogram, not a sheet of options or a mockup. Text exactly: R&J. Large beautifully drawn uppercase R and uppercase J with a graceful smaller ampersand nestled between them. The initials gently intertwine through one elegant sweeping stroke, but the R, ampersand and J must each be unmistakably readable. High-contrast editorial serif lettering, balanced modern heritage wedding identity, finely crafted terminals, generous internal negative space. Medium-weight stems and crisp durable fine strokes that remain clear at small website sizes. Single flat rich burgundy ink (#532e3a), no metallic shading. Centered compact harmonious composition, mark fills about 80% of square canvas, modest even transparent margin. Truly transparent background with alpha. Refined, soft, romantic, contemporary and timeless. Avoid crowns, rings, hearts, flowers, leaves, frames, extra letters, full names, dates, slogans, shadows, emboss mockups, gradients, texture and watermarks. Deliver only the clean transparent monogram artwork.”

Current references reviewed on 6 December 2026 informed the editorial type, custom identity, prominent countdown and paper reveal; no template or artwork was copied:

- [WedSites: Best Wedding Website Examples for 2026](https://blog.wedsites.com/best-wedding-website-examples-for-2026/?amp=1)
- [Paperless Post: Wedding invitation design trends](https://www.paperlesspost.com/blog/wedding-invitation-design-trends/)
- [THE WED: 8 Major Stationery Trends for 2027](https://thewed.com/magazine/major-stationery-trends-for-2027), published 23 November 2026.

## Accessibility and behavior

All main content and photos work without JavaScript; the entrance dialog remains closed when JavaScript is unavailable. With JavaScript, native dialog contains focus until entry, then returns focus to the main invitation. Reduced motion skips the door rotation. Door motion also has a completion timeout. No session or persistent storage prevents guests from seeing the gate on a fresh visit. Motion respects `prefers-reduced-motion`; the date reveal has a keyboard button. The gallery supports Escape, previous/next controls, arrow keys and touch swipes. Calendar entries contain six verified start times; end times are not invented. Responsive layouts cover phone, tablet and desktop.
