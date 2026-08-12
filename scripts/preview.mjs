#!/usr/bin/env node
// Zero-dependency static file server for previewing visual_preview/ workspaces
// in a real browser (fonts, ES modules, and iframe query params behave more
// reliably over http:// than over file://).
//
// Usage:
//   node scripts/preview.mjs                          # serves visual_preview/ad/index.html?aspect=16-9
//   node scripts/preview.mjs ad_video/index.html       # serve a different entry point
//   node scripts/preview.mjs widgets/index.html
//   node scripts/preview.mjs ad/index.html --aspect=9-16
//   node scripts/preview.mjs --port=5050 --no-open
//
// Or via npm: npm run preview -- ad_video/index.html --aspect=9-16

import http from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { exec } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "visual_preview");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

function parseArgs(argv) {
  const opts = { entry: "ad/index.html", aspect: "16-9", port: 4321, open: true };
  for (const arg of argv) {
    if (arg === "--no-open") opts.open = false;
    else if (arg.startsWith("--port=")) opts.port = Number(arg.slice(7));
    else if (arg.startsWith("--aspect=")) opts.aspect = arg.slice(9);
    else if (!arg.startsWith("--")) opts.entry = arg;
  }
  return opts;
}

async function resolveSafePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0].split("#")[0]);
  const rel = decoded === "/" ? "" : decoded.replace(/^\/+/, "");
  const full = path.normalize(path.join(ROOT, rel));
  if (full !== ROOT && !full.startsWith(ROOT + path.sep)) return null; // block path traversal
  return full;
}

async function serveFile(res, filePath) {
  try {
    const st = await stat(filePath);
    if (st.isDirectory()) filePath = path.join(filePath, "index.html");
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "Cache-Control": "no-cache",
    });
    createReadStream(filePath).pipe(res);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end(`404 Not Found: ${path.relative(ROOT, filePath)}`);
  }
}

function openBrowser(url) {
  const cmd =
    process.platform === "darwin" ? `open "${url}"` :
    process.platform === "win32" ? `start "" "${url}"` :
    `xdg-open "${url}"`;
  exec(cmd, () => {});
}

const opts = parseArgs(process.argv.slice(2));

const server = http.createServer(async (req, res) => {
  const filePath = await resolveSafePath(req.url || "/");
  if (!filePath) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  await serveFile(res, filePath);
});

server.listen(opts.port, () => {
  const url = `http://localhost:${opts.port}/${opts.entry}?aspect=${opts.aspect}`;
  console.log(`\n  visual_preview server`);
  console.log(`  serving:  ${ROOT}`);
  console.log(`  open:     ${url}\n`);
  console.log(`  Ctrl+C to stop\n`);
  if (opts.open) openBrowser(url);
});
