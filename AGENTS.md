# Video Studio workspace

This repo has no build step and no web app. It is a collection of HTML/CSS/JS
video workspaces under `visual_preview/`, meant to be previewed in a browser
and rendered with [HyperFrames](https://github.com/heygen-com/hyperframes).

## For agents

1. Read this file first.
2. Preview visuals with `npm run preview` from the repo root (serves `visual_preview/` over http).
3. Each folder under `visual_preview/` is self-contained.
4. To render or edit a HyperFrames project, `cd` into that project folder and install skills there:
   `npx skills add heygen-com/hyperframes --full-depth --yes`
5. Follow the HyperFrames skill guidance. Do not assume Next.js, React, or a bundler.
6. Put finished videos in that project's `renders/` folder.

See the root `README.md` for the human workflow.
