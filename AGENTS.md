# Video Studio workspace

This repo has no build step and no web app. It is a collection of HTML/CSS/JS
video workspaces under `visual_preview/`, meant to be previewed in a browser
and rendered with [HyperFrames](https://github.com/heygen-com/hyperframes).

## For agents

1. Read this file first.
2. Preview visuals with `npm run preview` from the repo root (serves `visual_preview/` over http).
3. Each folder under `visual_preview/` is self-contained.
4. **Motion language is mandatory** when editing, updating, or creating scenes in `visual_preview/ad/`, `visual_preview/ad_video/`, or any HyperFrames project that references this ad:
   - Read [`visual_preview/ad/MOTION.md`](./visual_preview/ad/MOTION.md) (copied at `visual_preview/ad_video/MOTION.md`).
   - Keep motion graphics. Split text-heavy beats (media beat vs type beat).
   - Use zoom in / zoom out / fly in / fly out / zoom-from-out / zoom-to-out / Ken Burns / kinetic `words()`.
   - Do not reuse one fade-up pattern on every element.
5. To render or edit a HyperFrames project, `cd` into that project folder and install skills there:
   `npx skills add heygen-com/hyperframes --full-depth --yes`
6. Follow the HyperFrames skill guidance. Do not assume Next.js, React, or a bundler.
7. Put finished videos in that project's `renders/` folder.

See the root `README.md` for the human workflow.
