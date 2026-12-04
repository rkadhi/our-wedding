# Raj & Juhi — Royal Romance

Original three-dimensional invitation set and camera animation made for Raj & Juhi. No stock video, paid templates, AI generation credits, or commercial song recordings were used.

## Film production
- Genuine Blender scene with hinged doors, bevelled arch architecture, modelled petal motion, metallic typography and moving camera.
- Source frames: 720 × 1280, sampled at 10 frames per second from a 24fps animation.
- Delivery: 1080 × 1920, 24fps H.264; frame interpolation and Lanczos scaling are applied. This is not native 1080p rendering.
- Duration: 26 seconds.
- Blender 4.3.2 and FFmpeg are free and open-source tools.

## Three edits

- Royal Romance — 26-second complete original 3D opening and invitation reveal.
- Save the Date — 15-second edit of the same animation, with concise opening/reveal/date hold.
- Golden Evening — 20-second warmer colour grade and shorter pacing, using a different phrase of the original score. This is a warm edit of the same daylight scene, not a separately rendered nighttime environment.

The alternative edits use the same original 3D footage.

## Music
An original 26-second piano, string and harp composition created specifically for this film by the provided score.py program. No Bollywood recording or existing song melody was used.

The instruments are rendered with the installed TimGM6mb soundfont, copyright Tim Brechbill (2004) and David Bolton (2010), distributed under GPL version 2. Its source is linked by the Debian package at https://github.com/musescore/musescore-old/commit/90c33ef9d87b3f5ff92efd3b07d89eb455fb1fef . The GPL-2 license is included in LICENSE-AUDIO.txt. The rendered audio is supplied under GPL-2; the composition source (score.py) is provided alongside it.

## Typography
P052 and Nimbus Sans from URW Base35, free fonts included with the rendering environment. Font data is packed in the source .blend. The URW font licensing notices and font embedding exception are included in FONT-LICENSES.txt. The editable scene can also use the fonts-urw-base35 package on Debian/Ubuntu. Fonts remain subject to their own license. The rendered lettering has no remote font dependency.

## Reproduction
Open Raj-Juhi-Royal-Romance.blend in Blender, or execute build_film.py. render.py creates the timed frames. score.py requires libfluidsynth and the TimGM6mb soundfont. Run `python3 score.py`, `blender -b --python build_film.py`, and `blender -b Raj-Juhi-Royal-Romance.blend --python render.py -- 0 260`. Then run `python3 finish.py` to create the three MP4 edits and an exports folder. `render.py` writes all frames locally and can resume interrupted runs. The pack_source.py helper embeds font files into a portable .blend. All source is editable and contains no access credentials.
