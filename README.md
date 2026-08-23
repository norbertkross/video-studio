# Video Studio

Design videos as HTML screens you can see and tweak in the browser, then ask an AI agent to turn them into an MP4 with [HyperFrames](https://github.com/heygen-com/hyperframes).

No build step. No web app. Clone → preview → ask an agent to render.

![Storyboard preview — scrub beats, flip 16:9 / 9:16](docs/preview.png)

## What this is for

Most AI video tools jump straight to a final render. This workspace is the step before that:

1. Build each scene as a normal HTML page (layout, type, color, motion).
2. Preview the full story beat-by-beat in your browser (16:9 or 9:16).
3. When it looks right, ask an agent to convert it into a HyperFrames composition and render the video.

Agents read [`AGENTS.md`](./AGENTS.md) (and [`CLAUDE.md`](./CLAUDE.md), which points at it) for standing instructions. Scene motion for the Sailnex ad is specified in [`visual_preview/ad/MOTION.md`](./visual_preview/ad/MOTION.md).

## Quick start

**Requirements:** Node.js 22+ (for the HyperFrames CLI later), and [FFmpeg](https://ffmpeg.org/) on your PATH when you render.

```bash
git clone <your-repo-url>
cd video-studio
npm run preview
```

That opens the sample ad storyboard:

```
http://localhost:4321/ad/index.html?aspect=16-9
```

Use the left sidebar to move between beats, and the top controls to switch **16:9** / **9:16**.

Other useful previews:

```bash
npm run preview -- widgets/index.html          # motion widget catalog
npm run preview -- ad/index.html --aspect=9-16 # portrait from the start
npm run preview -- --port=5050 --no-open       # custom port, no auto-open
```

## What's in the repo

```
visual_preview/
  ad/          Design sandbox — HTML screens + storyboard scrubber
  ad_video/    Same story wired as a HyperFrames project (ready to render)
  widgets/     Reusable motion widgets (16:9 and 9:16)

AGENTS.md      Instructions agents should follow
scripts/       Local preview server (npm run preview)
```

## How to use it with an agent

1. **Preview** your screens with `npm run preview` until the look and pacing feel right.
2. **Open this repo** in Cursor, Claude Code, OpenCode, or another agent tool that reads `AGENTS.md`.
3. **Ask for a video**, for example:
   - “Turn `visual_preview/ad/` into a HyperFrames video and render it.”
   - “Render `visual_preview/ad_video/` as 16:9 and 9:16.”
   - “Add voiceover and music, then render.”
4. The agent should install HyperFrames skills **inside the project folder** it is working on:

```bash
cd visual_preview/ad_video   # or a new folder you create
npx skills add heygen-com/hyperframes --full-depth --yes
```

5. Finished MP4s land in that project's `renders/` folder (gitignored — generate them locally).

## Make your own video

1. Copy `visual_preview/ad/` (or start from `widgets/`) as a new folder under `visual_preview/`.
2. Edit the HTML screens and `STORYBOARD.md`.
3. Preview with:

```bash
npm run preview -- your-folder/index.html
```

4. Ask an agent to convert that folder into a HyperFrames project and render it.

## License

Use and adapt freely for your own projects. Sample Sailnex creative is included as a working example.
