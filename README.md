# CANTILENA C-01 — Web Demo / 夜歌 C-01 网页演示

Interactive WebGL demo of the fictional **CANTILENA C-01** analog cassette deck
(Obsidian · Walnut edition). Built as a single self-contained page with a
small silent 45-second showcase video.

**Demo:** https://felixlee0608.github.io/cantilena-c01/

## ⚠️ Copyrighted audio is not included

This repository contains **no copyrighted music and no reference recordings**.

- The local build contains 41 private reference recordings; they are **not**
  included here, and the playable reference list has been removed.
- The 4K showcase film's soundtrack is made of licensed recordings; it is
  **not** published here and remains local-only.
- The web showcase video is **silent** — the visuals only, with the audio
  stripped.
- The three playlist titles shown in the UI are metadata/placeholders only.
  The player lets you load **your own local audio files** through the
  `FILES` panel; nothing you load is uploaded.

If you are the rights holder of a recording shown in the private local build,
please note that no recording file is distributed through this repository.

## What is in the demo

- `index.html` — the interactive 3D deck page
- `assets/cantilena-c01-silent-demo.mp4` — silent 45s 1080p visual showcase
- `assets/cantilena-c01-poster.jpg` — poster / social image
- `left-playlist.js` — the compact left playlist overlay

## Local use

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

Load your own audio through **MY MUSIC → LOAD LOCAL FILES** or the **FILES**
panel. The generated synth tracks shipped with the page are safe to play.

## Credits

Design, 3D direction and build: CANTILENA project.  
No third-party music is distributed with this repository.
