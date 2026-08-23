# Motion language — Sailnex / Video Studio

Standing instructions for any agent that **edits, updates, or creates scenes** in `visual_preview/ad/`, `visual_preview/ad_video/`, or a HyperFrames project that references this work.

Read this file **before** writing or changing composition HTML, GSAP, or storyboard beats. Keep motion graphics. Do not flatten scenes into static slides. Do not reuse one entrance for every element.

## Goal

Professional, dynamic motion — not a catalog of identical fade-up cards. Each beat should feel directed: camera, type, and plates move with intent. Dense copy must never compete with a graphic on the same frame.

## Density rule (split first)

If a beat would show a long headline **and** a graphic (widget, collage, chart, photo, video, UI card) at once, **split it**:

1. **Media beat** — picture or video alone (or with a tiny eyebrow). Slow Ken Burns zoom in *or* zoom out. Optional fly/zoom-from-out entrance.
2. **Type beat** — headline / lede alone. Kinetic words that **zoom or fly while they appear**. No wall of body copy.

Also split when:

- More than ~12 words of display type sit next to a plate
- A lede paragraph plus a headline plus a widget share one layout
- Eight or more labeled cards would read as a spreadsheet

Prefer **two shorter clips** (2.5–4s) over one crowded 6–7s card. Keep the same VO/message; retiming the storyboard is expected. Intra-scene subsections (graphic hold → text flies in after the plate settles) are valid when a hard cut would break a locked VO bed — still sequence them, do not stack.

Allowed layouts: media only · type only · media + short line (≤8 words). Never media + paragraph + widget grid.

## Motion vocabulary (required)

Use `MotionWidget` in `shared/motion.js`. Mix **at least two** of these per scene. Do not default every node to `rise` / `fade`.

| Token | What it does | Typical use |
| --- | --- | --- |
| `zoomIn` | In-frame scale ~0.72 → 1 | Headlines, words, UI chips |
| `zoomOut` | In-frame scale ~1.28 → 1 (settle from large) | Hero plates, orb, map |
| `flyIn` | Off-frame translate → rest (`from`: left / right / up / down / corners) | Cards, tools, verbs |
| `flyOut` | Rest → off-frame | Intra-scene subsection handoff |
| `zoomFromOut` | Off-frame **and** small (~0.28) → rest | Hero graphic arriving from outside the canvas |
| `zoomToOut` | Rest → scale ~1.65 and drift off | Push-through / leave frame (subsection or **final** clip only) |
| `kenBurns` | Slow scale 1 → ~1.08–1.12 on an **inner** media node | Photos, collages, maps, charts, video plates |
| `words()` | Split display type into `.w` spans | Every headline |

Directions: `from: "left" | "right" | "up" | "down" | "up-left" | "up-right" | "down-left" | "down-right"`.

### Scene recipe

1. **Enter** the focal plate (`zoomFromOut` or `flyIn` from alternating sides).
2. **Hold** with `kenBurns` on an inner `.media-zoom` (or equivalent) — never Ken Burns the same node you just entered on `scale`.
3. **Type** arrives after the plate has settled: `api.words(headline)` then `enter(..., { type: "zoomIn" | "zoomFromOut", stagger })`.
4. **Subsection** (optional): `exit` the plate (`flyOut` / `zoomToOut` / `zoomOut`) then `enter` the next block. Overlap 2–4 frames.
5. **Do not** empty a HyperFrames clip before `data-duration` ends so the next scene can transition. Whole-scene exits are banned except the last CTA clip (`hyperframes-animation` transition contract).

Vary origin: left / right / up / down across consecutive beats. Consecutive scenes must not share the same enter type **and** the same direction.

## Type

- Wrap headlines with `api.words(el)` and stagger ~0.05–0.08s (group stagger cap ~0.5s unless the line is the whole shot).
- Animate scale on words (`zoomIn` / `zoomFromOut`), not opacity-only fades.
- Eyebrows fade or slide; they are not the hero.
- Ledes belong on a **type beat**, not under a busy widget. If the lede is long, it is its own clip.
- No `<br>` in body copy for HyperFrames clips (headlines may keep a single break). Prefer two lines as two animated groups.

## Media (picture / video / widget)

- Overflow-clip the plate (`.orbit`, `.collage`, `.map`, `.panel`, `.shot { overflow: hidden }`).
- Inner node gets Ken Burns; outer node gets fly/zoom enter.
- Photos and videos: slow zoom (4s+ ease `none` or `sine.inOut`), not a snap scale.
- Alternate zoom **in** (1 → 1.1) and zoom **out** (1.12 → 1) on successive media beats.

## Easing and craft

- Entrances: `power3.out`, `power4.out`, `expo.out`. Exits: `power3.in` / `power4.in`.
- `back.out` / bounce / elastic: rare, never the default (enterprise tone).
- `gsap.fromTo` only. No CSS `transition` on animated nodes. No CSS `transform` on a node GSAP will tween (wrap rotated art).
- Transforms only (`x`, `y`, `scale`, `rotation`, `opacity`). No `width` / `height` / `top` / `left` tweens — use `scaleX` for bars.
- Finite repeats only. No `Math.random`, clocks, or `repeat: -1` in HyperFrames.
- Seek-safe: pin the start pose with `gsap.set`, then animate with `.to()` (not delayed `fromTo` / `from`). Delayed `fromTo` on a timeline reverts to the CSS rest layout at `seek(0)`, which flashes assembled widgets before motion.
- **First frame is the start of the move**, not the finished card. Hide `[data-widget-id]` until `data-ready`, pin enter from-states, `seek(0)`, then play (preview) or leave paused (HyperFrames). Do not fade the assembled widget in and then replay the timeline.

## HyperFrames-specific

- One paused timeline per composition, registered on `window.__timelines[id]`.
- `ad_video` `mount()` is **synchronous** (GSAP in `<head>`). Preview `ad/` may load GSAP async.
- Registry key in `ad_video` is the enclosing `data-composition-id`.
- Scene-to-scene handoff is a **transition**, not a per-element fade-out. Intra-scene `exit()` is for subsections only.
- After structural edits: `npx hyperframes check` in `visual_preview/ad_video`.
- Keep `ad/` screens and `ad_video/compositions/frames/` in lockstep (same choreography, same splits).

## Anti-patterns

- Every element `enter({ y: 16 })` / `type: "rise"`
- Headline + lede + 3+ widgets on one frame
- CSS `@keyframes` for primary motion (preview-only loops are leftover; convert to GSAP)
- `gsap.from()` or delayed `fromTo` without a prior `gsap.set` of the start pose
- Ken Burns fighting an entrance on the same node
- Identical fly-from-bottom on five scenes in a row
- `back.out` on every card
- Rest-pose FOUC: widgets visible at their final layout for a frame, then they jump/fly. If you see that, from-states are not pinned at t=0.

## Checklist for a new or edited beat

- [ ] Density rule applied (split or sequenced subsections)
- [ ] Headline uses `words()` + zoom or fly
- [ ] Graphic uses fly/zoom-from-out **or** Ken Burns (or both on nested nodes)
- [ ] Direction / type differs from the previous beat
- [ ] No whole-scene exit except the final CTA
- [ ] Previewed at 16:9 and 9:16
