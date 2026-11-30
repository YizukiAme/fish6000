<div align="center">

# One Fish, Six Thousand Years

<img src="docs/images/cover.jpg" alt="Finale: the eleven artworks arranged on the wall in the shape of a fish" width="100%">

**A fish swims out of a six-thousand-year-old painted pottery basin and through eleven works of Chinese art.<br>Whatever it touches, it becomes.**

[▶ Watch online](https://fish6000.vercel.app) · [⬇ Download the 1080p 40 fps film](../../releases/latest) · [Changelog](CHANGELOG.md) · [中文](README.zh-CN.md)

</div>

---

The film runs 2 minutes 53 seconds. It uses no image assets and no recorded sound.

Every frame is drawn live by Canvas 2D code: the grit of the clay, the cracks in the turtle shell, the ink bloom of a stone rubbing, the weave of silk, the cobalt of blue-and-white porcelain, the frayed edge of cut paper. The score is synthesized sample by sample in Python.

This repository is the film. Clone it, open `film.html` in Chrome, and it plays.

## Eleven stations

<img src="docs/images/stations.jpg" alt="Frames from the eleven stations and the finale" width="100%">

| | Artwork | Period | What the fish becomes |
|:-:|---|---|---|
| 1 | Painted basin with human-face and fish motif | Neolithic · Yangshao culture | A painted pattern |
| 2 | Oracle-bone inscription | Shang | Strokes cut into turtle shell |
| 3 | Fishing scene, stone relief rubbing | Eastern Han | A catch: it swims into the net just as the fisherman lifts it, then leaps free |
| 4 | Bronze basin with twin fish | Eastern Han | Cast bronze |
| 5 | Cizhou pillow, black-on-white fish and weeds | Song–Jin | A few strokes of black brush |
| 6 | Fish among falling petals | Song · ink and color on silk | Drifting on silk with the petals |
| 7 | Blue-and-white dish with fish and weeds | Yuan · Jingdezhen | Painted, fired, turned blue |
| 8 | *Abundance Year after Year* | Qing · Yangliuqing woodblock New Year print | Fills the empty arms of the baby, takes its colours and eye dots, then wriggles free |
| 9 | Twin fish | Folk paper-cut | Cut out of red paper by scissors |
| 10 | *Swim* | Video game · pixels | Shattered into pixels |
| 11 | This station | Code | Only the lines of code that draw it |
| Finale | | | Looking back, the path it took is a fish |

The artworks are redrawn in code after real relics and styles. They are not reproductions.

## Play it yourself

**Just watch:** open `film.html` in Chrome or Edge. Space plays, `[` `]` jump between stations, `,` `.` step one frame, `S` saves the current frame.

**Render to video:** requires Node.js 20+, ffmpeg and Chrome or Edge. The film runs at 40 fps.

```bash
npm install
node render.js video film_silent.mp4 --fps 40 --crf 18 --preset veryfast --jobs 4
ffmpeg -i film_silent.mp4 -i score_film.m4a -map 0:v:0 -map 1:a:0 -c copy -movflags +faststart film.mp4
```

For 4K, run `python3 tools/export-4k.py --jobs 4` (Python 3 required). It writes `film-4k.mp4` at 3840 × 2160 with sound. Every canvas is redrawn at twice the pixel density; nothing is upscaled.

**After editing the source:** run `python build.py` to assemble `film/` into `film.html`.

The full options, how to regenerate the score, which file draws which station, and the pitfalls worth knowing are in [docs/制作说明.md](docs/制作说明.md) (Chinese).

## How it moves

- **Each frame depends only on time.** The film is one function, `render(t)`. It holds no state between frames, so you can scrub anywhere and split rendering across many browsers at once.
- **The fish is a swinging spine.** It follows a path through keyframes. Its body is a chain of joints laid along the path it has just swum, and fins, scales and tail grow from that spine. All eleven styles share the same skeleton.
- **It becomes what it touches.** Each artwork has an outline. The part of the fish inside it takes the new style; the part outside keeps the old one. The change starts at the point of contact and spreads along the body.
- **The sound is computed too.** `score_full.py` synthesizes every note and splash with NumPy and places each one on the picture's timeline.
- **The score is one melody.** Its skeleton is ten notes inside one five-note scale. Each station plays it on a different instrument and in a different mode, and ornaments it the way that instrument would: clay ocarina, stone chimes, panpipes, bronze bells, bamboo flute, guqin, pipa, suona, banhu, chiptune. The fish works the same way: the spine stays, the drawing changes. In the code station, the ten `drawXxx` lines play the bare skeleton one note per line, and the finale plays it whole.

## License

The code is released under the [MIT License](LICENSE).

The embedded fonts are subsets of [Noto Serif CJK SC](licenses/NotoSerifCJK-OFL.txt) and [DejaVu Sans Mono](licenses/DejaVu-LICENSE.txt), each under its own original license. The seal-script characters are glyph outlines from the [Kaiyuan Small Seal Font](https://github.com/frankslin/kaiyuan-small-seal-font) (© Kaiyuan Small Seal Font Contributors), under the [SIL Open Font License 1.1](licenses/OFL-KaiyuanSmallSeal.txt).
