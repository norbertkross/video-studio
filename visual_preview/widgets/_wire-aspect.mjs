#!/usr/bin/env node
/**
 * Wire 16:9 / 9:16 aspect viewing across all widget sets.
 * - Copies shared aspect assets into each set
 * - Patches component + gallery HTML to load switcher
 * - Builds widgets/index.html, 1920by1080/, 9by16/
 */
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = dirname(fileURLToPath(import.meta.url));
const SHARED = join(ROOT, "shared");
const SETS = ["widgets-set-1", "widgets-set-2", "widgets-set-3", "widgets-set-4"];

const ASPECT_CSS = `<link rel="stylesheet" href="../shared/aspect.css" />`;
const ASPECT_JS = `<script src="../shared/aspect-switcher.js"></script>`;
const ASPECT_CSS_ROOT = (depth) =>
  `<link rel="stylesheet" href="${"../".repeat(depth)}shared/aspect.css" />`;
const ASPECT_JS_ROOT = (depth) =>
  `<script src="${"../".repeat(depth)}shared/aspect-switcher.js"></script>`;

function ensureDir(p) {
  mkdirSync(p, { recursive: true });
}

function patchHtml(filePath, { cssHref, jsHref }) {
  let html = readFileSync(filePath, "utf8");
  let changed = false;

  if (!html.includes("aspect.css")) {
    if (html.includes('href="../shared/base.css"')) {
      html = html.replace(
        '<link rel="stylesheet" href="../shared/base.css" />',
        `<link rel="stylesheet" href="../shared/base.css" />\n  <link rel="stylesheet" href="${cssHref}" />`
      );
      changed = true;
    } else if (html.includes('href="shared/base.css"')) {
      html = html.replace(
        '<link rel="stylesheet" href="shared/base.css" />',
        `<link rel="stylesheet" href="shared/base.css" />\n  <link rel="stylesheet" href="${cssHref}" />`
      );
      changed = true;
    } else if (html.includes("</head>")) {
      html = html.replace("</head>", `  <link rel="stylesheet" href="${cssHref}" />\n</head>`);
      changed = true;
    }
  }

  if (!html.includes("aspect-switcher.js")) {
    if (html.includes("../shared/motion.js")) {
      // after motion.js block end — append before </body>
      html = html.replace("</body>", `  <script src="${jsHref}"></script>\n</body>`);
      changed = true;
    } else if (html.includes("</body>")) {
      html = html.replace("</body>", `  <script src="${jsHref}"></script>\n</body>`);
      changed = true;
    }
  }

  // gallery toolbar hook
  if (html.includes('class="gallery"') && !html.includes("gallery-toolbar")) {
    html = html.replace(
      /<p class="lede">[\s\S]*?<\/p>/,
      (m) => `${m}\n    <div class="gallery-toolbar"></div>`
    );
    changed = true;
  }

  if (changed) writeFileSync(filePath, html);
  return changed;
}

function loadCatalogs() {
  return SETS.map((set) => {
    const catalogPath = join(ROOT, set, "widgets", "catalog.json");
    const catalog = existsSync(catalogPath)
      ? JSON.parse(readFileSync(catalogPath, "utf8"))
      : { set, widgets: [] };
    return {
      set,
      title: set.replace("widgets-", "").replace("-", " "),
      catalog,
      indexRel: `../${set}/widgets/index.html`,
      componentsRoot: `../${set}/widgets/`,
    };
  });
}

function renderHub({ title, lede, aspectDefault, sets, folder }) {
  const aspectAttr = aspectDefault === "9-16" ? "9-16" : "16-9";
  const cards = sets
    .map((s) => {
      const widgets = s.catalog.widgets || [];
      const links = widgets
        .slice(0, 8)
        .map(
          (w) =>
            `<a class="mini" href="${s.componentsRoot}${w.file}?aspect=${aspectAttr}">${w.title}</a>`
        )
        .join("");
      return `
      <section class="set-block">
        <div class="set-head">
          <h2>${s.set}</h2>
          <a class="open-set" href="${s.indexRel}?aspect=${aspectAttr}">Open set gallery →</a>
        </div>
        <p class="set-count">${widgets.length} widgets</p>
        <div class="mini-grid">${links}${
          widgets.length > 8
            ? `<a class="mini more" href="${s.indexRel}?aspect=${aspectAttr}">+${widgets.length - 8} more</a>`
            : ""
        }</div>
      </section>`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html lang="en" data-aspect="${aspectAttr}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../shared/aspect.css" />
  <style>
    :root {
      --ink: #f5f5f8;
      --muted: #9a9aad;
      --line: rgba(255,255,255,.1);
      --card: #16161e;
      --accent: #e94e89;
      --font-sans: "DM Sans", "Avenir Next", sans-serif;
      --font-display: "Instrument Serif", Georgia, serif;
      --ease: cubic-bezier(0.22, 1, 0.36, 1);
    }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      background: #0f0f14;
      color: var(--ink);
      font-family: var(--font-sans);
      -webkit-font-smoothing: antialiased;
    }
    .wrap { max-width: 1100px; margin: 0 auto; padding: 48px 24px 80px; }
    h1 {
      font-family: var(--font-display);
      font-size: clamp(2.2rem, 5vw, 3.4rem);
      font-weight: 400;
      margin-bottom: 8px;
    }
    .lede { color: var(--muted); max-width: 56ch; line-height: 1.5; margin-bottom: 20px; }
    .mode-row { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin-bottom: 36px; }
    .mode-pill {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 10px 16px; border-radius: 999px; text-decoration: none;
      border: 1px solid var(--line); color: var(--muted); font-weight: 700; font-size: 13px;
    }
    .mode-pill.is-active { background: #fff; color: #111; border-color: #fff; }
    .mode-pill:hover { color: #fff; border-color: rgba(255,255,255,.3); }
    .mode-pill.is-active:hover { color: #111; }
    .set-block {
      background: var(--card);
      border: 1px solid var(--line);
      border-radius: 20px;
      padding: 22px;
      margin-bottom: 16px;
    }
    .set-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; flex-wrap: wrap; }
    .set-head h2 { font-size: 1.25rem; }
    .open-set { color: var(--accent); text-decoration: none; font-size: 13px; font-weight: 600; }
    .set-count { color: var(--muted); font-size: 12px; margin: 6px 0 14px; }
    .mini-grid { display: flex; flex-wrap: wrap; gap: 8px; }
    .mini {
      text-decoration: none; color: #d8d8e4; background: #22222c;
      border: 1px solid var(--line); border-radius: 999px; padding: 8px 12px; font-size: 12px;
    }
    .mini:hover { border-color: rgba(233,78,137,.45); color: #fff; }
    .mini.more { color: var(--accent); }
    .nav-home { color: var(--muted); text-decoration: none; font-size: 13px; margin-bottom: 18px; display: inline-block; }
    .nav-home:hover { color: #fff; }
    .frame-note {
      margin-top: 28px; padding: 14px 16px; border-radius: 14px;
      background: rgba(255,255,255,.03); border: 1px solid var(--line);
      color: var(--muted); font-size: 13px; line-height: 1.45;
    }
  </style>
</head>
<body class="gallery-body">
  <div class="wrap">
    <a class="nav-home" href="../index.html">← All widgets</a>
    <h1>${title}</h1>
    <p class="lede">${lede}</p>
    <div class="mode-row gallery-toolbar">
      <a class="mode-pill${aspectDefault === "16-9" ? " is-active" : ""}" href="../1920by1080/index.html">16:9 · 1920×1080</a>
      <a class="mode-pill${aspectDefault === "9-16" ? " is-active" : ""}" href="../9by16/index.html">9:16 · 1080×1920</a>
    </div>
    ${cards}
    <p class="frame-note">Opening a widget from this folder locks preview to <strong>${
      aspectDefault === "9-16" ? "1080×1920" : "1920×1080"
    }</strong>. Use the floating switcher on any preview to flip modes instantly — widgets scale and reflow to fit the frame.</p>
  </div>
  <script src="../shared/aspect-switcher.js"></script>
</body>
</html>
`;
}

function renderRootIndex(sets) {
  const total = sets.reduce((n, s) => n + (s.catalog.widgets?.length || 0), 0);
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>Motion Widgets · Aspect Viewer</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="shared/aspect.css" />
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh; background: #0f0f14; color: #f5f5f8;
      font-family: "DM Sans", "Avenir Next", sans-serif;
      -webkit-font-smoothing: antialiased;
    }
    .wrap { max-width: 960px; margin: 0 auto; padding: 56px 24px 80px; }
    h1 {
      font-family: "Instrument Serif", Georgia, serif;
      font-size: clamp(2.4rem, 6vw, 3.8rem); font-weight: 400; margin-bottom: 10px;
    }
    .lede { color: #9a9aad; max-width: 48ch; line-height: 1.5; margin-bottom: 36px; }
    .modes { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-bottom: 40px; }
    .mode {
      display: block; text-decoration: none; color: inherit;
      background: #16161e; border: 1px solid rgba(255,255,255,.1); border-radius: 22px; padding: 22px;
      transition: transform .25s cubic-bezier(.22,1,.36,1), border-color .25s;
    }
    .mode:hover { transform: translateY(-3px); border-color: rgba(233,78,137,.45); }
    .mode .ratio { font-size: 13px; font-weight: 700; color: #e94e89; letter-spacing: .06em; margin-bottom: 8px; }
    .mode h2 { font-size: 1.4rem; margin-bottom: 6px; }
    .mode p { color: #9a9aad; font-size: 13px; line-height: 1.4; }
    .preview {
      margin-top: 14px; height: 88px; border-radius: 12px; background: #0c0c12;
      border: 1px solid rgba(255,255,255,.08); display: grid; place-items: center;
    }
    .frame {
      border: 2px solid rgba(255,255,255,.35); border-radius: 6px; background: rgba(255,255,255,.04);
    }
    .frame.l { width: 120px; height: 68px; }
    .frame.p { width: 48px; height: 84px; }
    .sets h3 { margin-bottom: 12px; font-size: 14px; color: #9a9aad; letter-spacing: .06em; text-transform: uppercase; }
    .set-links { display: flex; flex-wrap: wrap; gap: 8px; }
    .set-links a {
      color: #d8d8e4; text-decoration: none; background: #22222c; border: 1px solid rgba(255,255,255,.1);
      border-radius: 999px; padding: 8px 12px; font-size: 12px; font-weight: 600;
    }
    .set-links a:hover { border-color: rgba(233,78,137,.45); }
    .stat { margin-top: 28px; color: #6b6b7b; font-size: 13px; }
  </style>
</head>
<body class="gallery-body">
  <div class="wrap">
    <h1>Motion Widgets</h1>
    <p class="lede">Preview every widget inside a locked composition frame. Use the pink <strong>Switch to…</strong> button in the header to flip between 16:9 and 9:16.</p>
    <div class="modes">
      <a class="mode" href="1920by1080/index.html">
        <div class="ratio">LANDSCAPE</div>
        <h2>1920 × 1080</h2>
        <p>16:9 desktop / video master frame</p>
        <div class="preview"><div class="frame l"></div></div>
      </a>
      <a class="mode" href="9by16/index.html">
        <div class="ratio">PORTRAIT</div>
        <h2>1080 × 1920</h2>
        <p>9:16 stories / Reels / TikTok frame</p>
        <div class="preview"><div class="frame p"></div></div>
      </a>
    </div>
    <div class="sets">
      <h3>Sets</h3>
      <div class="set-links">
        ${sets
          .map(
            (s) =>
              `<a href="${s.set}/widgets/index.html">${s.set} · ${s.catalog.widgets?.length || 0}</a>`
          )
          .join("\n        ")}
      </div>
    </div>
    <p class="stat">${total} widgets across ${sets.length} sets · header button flips view mode on every page</p>
  </div>
  <script src="shared/aspect-switcher.js"></script>
</body>
</html>
`;
}

// —— run ——
ensureDir(SHARED);
ensureDir(join(ROOT, "1920by1080"));
ensureDir(join(ROOT, "9by16"));

let patched = 0;
for (const set of SETS) {
  const setShared = join(ROOT, set, "widgets", "shared");
  const components = join(ROOT, set, "widgets", "components");
  const indexPath = join(ROOT, set, "widgets", "index.html");
  if (!existsSync(setShared)) continue;

  copyFileSync(join(SHARED, "aspect.css"), join(setShared, "aspect.css"));
  copyFileSync(join(SHARED, "aspect-switcher.js"), join(setShared, "aspect-switcher.js"));

  if (existsSync(indexPath)) {
    if (
      patchHtml(indexPath, {
        cssHref: "shared/aspect.css",
        jsHref: "shared/aspect-switcher.js",
      })
    )
      patched++;
  }

  if (existsSync(components)) {
    for (const file of readdirSync(components).filter((f) => f.endsWith(".html"))) {
      if (
        patchHtml(join(components, file), {
          cssHref: "../shared/aspect.css",
          jsHref: "../shared/aspect-switcher.js",
        })
      )
        patched++;
    }
  }
  console.log("wired", set);
}

const sets = loadCatalogs();
writeFileSync(join(ROOT, "index.html"), renderRootIndex(sets));
writeFileSync(
  join(ROOT, "1920by1080", "index.html"),
  renderHub({
    title: "1920 × 1080",
    lede: "Landscape composition frame for desktop video and HTML motion transitions. Widgets are centered and scaled into a locked 16:9 stage.",
    aspectDefault: "16-9",
    sets,
    folder: "1920by1080",
  })
);
writeFileSync(
  join(ROOT, "9by16", "index.html"),
  renderHub({
    title: "1080 × 1920",
    lede: "Portrait composition frame for stories and vertical video. Wide widgets stack and scale so they fit the 9:16 stage without clipping.",
    aspectDefault: "9-16",
    sets,
    folder: "9by16",
  })
);

// lightweight README note
writeFileSync(
  join(ROOT, "ASPECT.md"),
  `# Aspect viewing

Folders:

- \`1920by1080/\` — 16:9 · 1920×1080
- \`9by16/\` — 9:16 · 1080×1920

Open the hub:

\`\`\`bash
open widgets/index.html
\`\`\`

Or jump straight to a mode:

\`\`\`bash
open widgets/1920by1080/index.html
open widgets/9by16/index.html
\`\`\`

On every page, use the sticky header **Switch to 16:9 / 9:16** button (also syncs via \`?aspect=16-9\` or \`?aspect=9-16\`).

Re-wire after regenerating a set:

\`\`\`bash
node widgets/_wire-aspect.mjs
\`\`\`
`
);

console.log(`\npatched ${patched} html files`);
console.log("wrote widgets/index.html, 1920by1080/, 9by16/, ASPECT.md");
