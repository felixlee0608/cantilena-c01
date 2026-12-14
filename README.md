# CANTILENA C-01 — Web Demo / 夜歌 C-01 网页演示

Interactive WebGL demo of the fictional **CANTILENA C-01** analog cassette
deck (Obsidian · Walnut edition). The page is a **generic player**: no
playlist is hard-coded; you can load your own local audio files.

**Demo:** https://felixlee0608.github.io/cantilena-c01/

## The showcase video

`assets/cantilena-c01-full-showcase.mp4` is the **full 2:34 web cut** at
1080p with audio — the complete showcase, not a short highlight.

It contains only **short excerpts (~46 seconds each)** of the three
referenced tracks. These are not complete recordings.

## Copyright / audio notice

- The 41 private reference recordings in the local build are **not**
  included in this repository.
- The full 4K master with the complete mix is **not** included; only the
  compressed web cut above.
- No audio-only files (WAV/MP3/FLAC) are distributed.
- The page's reference tab is empty by design; load your own audio through
  **MY MUSIC → LOAD LOCAL FILES** or the **FILES** panel. Nothing you load
  is uploaded.
- The three titles shown in the demo are metadata only. If you are a rights
  holder of a recording referenced by the showcase, note that only the
  short excerpts inside the web video are present.

## Interaction

Drag to orbit, scroll to zoom. The camera stays exactly where you leave it;
press **R** to reset the view. There is no idle auto-return.

## What is in the repo

- `index.html` — the interactive 3D deck page
- `assets/cantilena-c01-full-showcase.mp4` — full 2:34, 1080p, with audio
- `assets/cantilena-c01-poster.jpg` — poster / social image

## Local use

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

Load your own audio through **MY MUSIC → LOAD LOCAL FILES** or the
**FILES** panel. The generated synth tracks shipped with the page are safe
to play.

## Credits

Design, 3D direction and build: CANTILENA project.
