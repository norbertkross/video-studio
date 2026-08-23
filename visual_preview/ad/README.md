# Sailnex Ad — HTML story assets

Premium light-theme HTML screens for a **90-second** Sailnex master brand ad.

These are **design assets** for preview and for a later HyperFrames render — not the final MP4 project (see `../ad_video/`).

## Concept

**Your Business. With an AI Workforce.**

## Preview

From the repo root:

```bash
npm run preview
# opens visual_preview/ad/index.html?aspect=16-9
```

Or:

```bash
npm run preview -- ad/index.html --aspect=9-16
```

Keyboard in the scrubber: ← / → or Space to move between screens. Use the top controls for 16:9 / 9:16.

## Contents

| Path | Role |
|------|------|
| `index.html` | Storyboard scrubber |
| `STORYBOARD.md` | Timecodes + narrative arc |
| `MOTION.md` | **Required** motion language for agents (zoom / fly / Ken Burns / split density) |
| `shared/tokens.css` | Design tokens + fixed stage |
| `shared/stage-fit.js` | Fits the stage into the preview frame |
| `shared/motion.js` | GSAP mount helper |
| `shared/aspect-9-16.css` | Portrait overrides |
| `screens/*.html` | Individual beats |
