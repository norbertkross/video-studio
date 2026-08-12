#!/usr/bin/env node
/**
 * Generates self-contained motion widgets for widgets-set-1.
 * Run: node _generate.mjs
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dir = dirname(fileURLToPath(import.meta.url));
const COMP = join(__dir, "components");
mkdirSync(COMP, { recursive: true });

function shell({ id, title, theme = "", body, style, script, wide = false }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title} · widgets-set-1</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../shared/tokens.css" />
  <link rel="stylesheet" href="../shared/base.css" />
  <link rel="stylesheet" href="../shared/aspect.css" />
  <style>
${style}
  </style>
</head>
<body>
  <div class="stage"${theme ? ` data-theme="${theme}"` : ""}>
    <div class="widget${wide ? " widget-wide" : ""}" id="${id}" data-widget-id="${id}" data-ref-set="widgets-set-1">
${body}
    </div>
  </div>
  <script src="../shared/motion.js"></script>
  <script>
${script}
  </script>
  <script src="../shared/aspect-switcher.js"></script>
</body>
</html>
`;
}

const widgets = [];

// ── 1. profile-banner ──────────────────────────────────────────
widgets.push({
  file: "profile-banner.html",
  meta: { id: "profile-banner", title: "Profile Banner", blurb: "Creator profile + media + floating story card", ref: "08ad76…" },
  html: shell({
    id: "profile-banner",
    title: "Profile Banner",
    theme: "lavender",
    wide: true,
    style: `
    .pb {
      display: grid;
      grid-template-columns: 1.05fr 1fr;
      gap: 28px;
      width: min(920px, 96vw);
      padding: 32px;
      background: #fff;
      border-radius: 28px;
      box-shadow: var(--shadow-float);
      position: relative;
    }
    .pb-name { font-weight: 700; font-size: 15px; margin-bottom: 10px; display: flex; align-items: center; gap: 10px; }
    .pb-headline { font-size: clamp(1.35rem, 2.4vw, 1.85rem); font-weight: 700; line-height: 1.2; letter-spacing: -0.02em; max-width: 18ch; }
    .pb-stats { display: flex; gap: 16px; margin: 18px 0 22px; color: var(--muted); font-size: 13px; flex-wrap: wrap; }
    .pb-actions { display: flex; gap: 10px; align-items: center; }
    .pb-more { width: 40px; height: 40px; border-radius: 12px; border: 1px solid var(--line-strong); display: grid; place-items: center; color: var(--muted); }
    .pb-media { position: relative; border-radius: 22px; overflow: hidden; min-height: 280px; background: linear-gradient(145deg, #2a2438, #6b4e71 40%, #c9a8a0); }
    .pb-media-art {
      position: absolute; inset: 0;
      background:
        radial-gradient(circle at 30% 40%, rgba(255,120,180,.35), transparent 40%),
        radial-gradient(circle at 70% 70%, rgba(120,200,255,.25), transparent 45%),
        linear-gradient(160deg, #3a2f4a, #8a6b78 50%, #e8c4b0);
    }
    .pb-pro {
      position: absolute; top: -8px; left: -8px; width: 72px; height: 72px;
      border-radius: 50%; background: #fff; border: 2px solid #cfcfd8;
      display: grid; place-items: center; font-size: 10px; font-weight: 800; letter-spacing: .08em;
      box-shadow: var(--shadow-sm); z-index: 2;
    }
    .pb-pro span { font-size: 18px; display: block; text-align: center; }
    .pb-story {
      position: absolute; right: -18px; bottom: -28px; width: 148px; height: 220px;
      border-radius: 22px; overflow: hidden; background: #1c1c24; box-shadow: var(--shadow-float);
      border: 3px solid #fff;
    }
    .pb-story-fill {
      position: absolute; inset: 0;
      background: linear-gradient(180deg, #6b5a70, #d4b0a8 55%, #2a2430);
    }
    .pb-story .spk { position: absolute; top: 12px; right: 12px; width: 28px; height: 28px; border-radius: 50%; background: rgba(255,255,255,.9); display: grid; place-items: center; font-size: 12px; }
    .pb-story .cta { position: absolute; left: 12px; right: 12px; bottom: 14px; height: 34px; border-radius: 999px; background: #111; color: #fff; font-size: 11px; font-weight: 600; }
    @media (max-width: 720px) {
      .pb { grid-template-columns: 1fr; }
      .pb-story { position: relative; right: auto; bottom: auto; margin: 16px auto 0; }
    }`,
    body: `
      <div class="pb">
        <div class="pb-copy">
          <div class="pb-name mw-a"><span class="avatar sm" aria-hidden="true"></span> Kirk! Wallace</div>
          <h1 class="pb-headline mw-b">Constantly Commissioned Independent Commercial Art Studio. 🌙</h1>
          <div class="pb-stats mw-c">
            <span>71,073 followers</span><span>378 following</span><span>3,511 likes</span>
          </div>
          <div class="pb-actions mw-d">
            <button class="pill pill-primary">Get in touch</button>
            <button class="pill pill-ghost">Follow</button>
            <button class="pb-more" aria-label="More">•••</button>
          </div>
        </div>
        <div class="pb-media mw-e">
          <div class="pb-pro"><span>🏀</span>PRO</div>
          <div class="pb-media-art" aria-hidden="true"></div>
          <div class="pb-story mw-f">
            <div class="pb-story-fill"></div>
            <div class="spk">🔊</div>
            <button class="cta">Get in touch</button>
          </div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("profile-banner"), (gsap, tl, root) => {
      tl.from(root.querySelectorAll(".mw-a, .mw-b, .mw-c, .mw-d"), { y: 28, opacity: 0, duration: 0.55, stagger: 0.1, ease: "power3.out" }, 0)
        .from(root.querySelector(".mw-e"), { x: 40, opacity: 0, duration: 0.7, ease: "power3.out" }, 0.15)
        .from(root.querySelector(".mw-f"), { y: 60, scale: 0.88, opacity: 0, duration: 0.65, ease: "back.out(1.6)" }, 0.45)
        .from(root.querySelector(".pb-pro"), { scale: 0, rotation: -25, duration: 0.5, ease: "back.out(2)" }, 0.55)
        .to({}, { duration: 1.8 });
    });`,
  }),
});

// ── 2. freelancer-row ──────────────────────────────────────────
widgets.push({
  file: "freelancer-row.html",
  meta: { id: "freelancer-row", title: "Freelancer Row", blurb: "Avatar + PRO badge + message action", ref: "0d081d…" },
  html: shell({
    id: "freelancer-row",
    title: "Freelancer Row",
    style: `
    .fr {
      width: min(520px, 94vw);
      display: flex; align-items: center; gap: 16px;
      padding: 16px 18px; background: #fff; border-radius: 22px; box-shadow: var(--shadow-sm);
    }
    .fr-info { flex: 1; min-width: 0; }
    .fr-top { display: flex; align-items: center; gap: 8px; margin-bottom: 4px; }
    .fr-name { font-weight: 700; font-size: 16px; }
    .fr-meta { color: var(--muted); font-size: 13px; display: flex; align-items: center; gap: 6px; }
    .fr .icon-btn { background: #7b7aa1; }`,
    body: `
      <div class="fr">
        <div class="avatar lg mw-a" aria-hidden="true"></div>
        <div class="fr-info">
          <div class="fr-top mw-b"><span class="fr-name">Breno Bitencourt</span><span class="badge-pro">PRO</span></div>
          <div class="fr-meta mw-c"><span>✓</span> 16 projects completed</div>
        </div>
        <button class="icon-btn mw-d" aria-label="Message">✉</button>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("freelancer-row"), (gsap, tl, root) => {
      tl.from(root.querySelector(".fr"), { y: 24, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelectorAll(".mw-a, .mw-b, .mw-c, .mw-d"), { y: 12, opacity: 0, stagger: 0.08, duration: 0.4, ease: "power2.out" }, 0.1)
        .to({}, { duration: 1.6 });
    });`,
  }),
});

// ── 3. payout-summary ──────────────────────────────────────────
widgets.push({
  file: "payout-summary.html",
  meta: { id: "payout-summary", title: "Payout Summary", blurb: "Fee strike-through + total payout count-up", ref: "22a9b9…" },
  html: shell({
    id: "payout-summary",
    title: "Payout Summary",
    style: `
    .pay { width: min(360px, 92vw); background: #fff; border-radius: 18px; padding: 28px 26px; box-shadow: var(--shadow); }
    .pay-row { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 16px; font-size: 15px; }
    .pay-row.total { margin-top: 10px; margin-bottom: 0; font-size: 22px; font-weight: 700; }
    .pay-sub { color: var(--accent); font-size: 12px; margin-top: 4px; }
    .strike { position: relative; color: var(--ink); font-weight: 700; }
    .strike::after {
      content: ""; position: absolute; left: -2px; right: -2px; top: 50%; height: 2px;
      background: var(--accent); transform: scaleX(0); transform-origin: left center;
    }
    .strike.is-on::after { transform: scaleX(1); transition: transform 0.45s var(--ease); }
    .info { display: inline-grid; place-items: center; width: 14px; height: 14px; border-radius: 50%; border: 1px solid var(--muted-2); font-size: 9px; color: var(--muted); margin-left: 4px; }`,
    body: `
      <div class="pay">
        <div class="pay-row mw-a"><span>Project Cost</span><strong id="cost">$0</strong></div>
        <div class="pay-row mw-b">
          <div>
            <div>Dribbble Platform Fee <span class="info">i</span></div>
            <div class="pay-sub">0% with your PRO subscription.</div>
          </div>
          <span class="strike" id="fee">- $105</span>
        </div>
        <div class="pay-row total mw-c"><span>Total Payout</span><span id="total">$0</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("payout-summary"), (gsap, tl, root, { countUp }) => {
      const cost = countUp(root.querySelector("#cost"), 3000, { prefix: "$", from: 0 });
      const total = countUp(root.querySelector("#total"), 3000, { prefix: "$", from: 0 });
      tl.from(root.querySelectorAll(".mw-a, .mw-b, .mw-c"), { y: 18, opacity: 0, stagger: 0.12, duration: 0.45, ease: "power2.out" })
        .to(cost.proxy, { v: 3000, duration: 0.9, ease: "power2.out", onUpdate: cost.apply }, 0.2)
        .to(total.proxy, { v: 3000, duration: 0.9, ease: "power2.out", onUpdate: total.apply }, 0.35)
        .add(() => root.querySelector("#fee").classList.add("is-on"), 0.55)
        .to({}, { duration: 1.4 });
    });`,
  }),
});

// ── 4. search-pill ─────────────────────────────────────────────
widgets.push({
  file: "search-pill.html",
  meta: { id: "search-pill", title: "Search Pill", blurb: "Pill search bar + pink magnifier", ref: "4f39e7…" },
  html: shell({
    id: "search-pill",
    title: "Search Pill",
    theme: "lavender",
    style: `
    .sp {
      width: min(480px, 92vw); height: 64px; padding: 8px 10px 8px 28px;
      display: flex; align-items: center; justify-content: space-between;
      background: #fff; border-radius: 999px; box-shadow: var(--shadow);
    }
    .sp-text { font-size: 17px; font-weight: 500; color: var(--ink); letter-spacing: -0.01em; }
    .sp-btn {
      width: 48px; height: 48px; border-radius: 50%; background: var(--accent);
      display: grid; place-items: center; color: #fff; box-shadow: 0 8px 20px rgba(233,78,137,.35);
    }
    .sp-btn svg { width: 20px; height: 20px; }`,
    body: `
      <div class="sp">
        <div class="sp-text" id="q"></div>
        <button class="sp-btn mw-b" aria-label="Search">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
        </button>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("search-pill"), (gsap, tl, root) => {
      const full = "Landing Page Designers";
      const el = root.querySelector("#q");
      const state = { i: 0 };
      tl.from(root.querySelector(".sp"), { scale: 0.92, opacity: 0, duration: 0.5, ease: "back.out(1.5)" })
        .from(root.querySelector(".mw-b"), { scale: 0, duration: 0.4, ease: "back.out(2)" }, 0.15)
        .to(state, {
          i: full.length, duration: 1.1, ease: "none",
          onUpdate: () => { el.textContent = full.slice(0, Math.round(state.i)); }
        }, 0.35)
        .to({}, { duration: 1.5 });
    });`,
  }),
});

// ── 5. ai-summarize-card ───────────────────────────────────────
widgets.push({
  file: "ai-summarize-card.html",
  meta: { id: "ai-summarize-card", title: "AI Summarize Card", blurb: "Sparkle icon + summarize CTA", ref: "28ea21…" },
  html: shell({
    id: "ai-summarize-card",
    title: "AI Summarize Card",
    style: `
    .ai {
      width: min(300px, 90vw); padding: 36px 28px 28px; text-align: center;
      background: #fff; border-radius: 28px; box-shadow: var(--glow-purple), var(--shadow);
    }
    .ai-icon-wrap { position: relative; width: 88px; height: 88px; margin: 0 auto 22px; }
    .ai-icon {
      width: 88px; height: 88px; border-radius: 22px; background: #fff;
      box-shadow: 0 0 0 10px rgba(138,92,245,.08), var(--shadow-sm);
      display: grid; place-items: center; position: relative; overflow: hidden;
    }
    .ai-icon svg { width: 64px; }
    .spark { position: absolute; color: var(--accent-2); font-size: 14px; }
    .spark.l { left: -10px; top: 18px; }
    .spark.r { right: -8px; bottom: 20px; }
    .ai h2 { font-size: 20px; line-height: 1.25; margin-bottom: 22px; letter-spacing: -0.02em; }
    .ai .pill { width: 100%; height: 48px; }`,
    body: `
      <div class="ai">
        <div class="ai-icon-wrap mw-a">
          <span class="spark l">✦</span>
          <div class="ai-icon">
            <svg viewBox="0 0 64 64" fill="none">
              <rect x="12" y="16" width="22" height="4" rx="2" fill="#c5c5d4"/>
              <rect x="12" y="24" width="16" height="4" rx="2" fill="#c5c5d4"/>
              <circle cx="44" cy="22" r="8" fill="#d8d8e6"/>
              <path d="M10 40 C18 34, 26 48, 34 40 S50 34, 56 44" stroke="#8a5cf5" stroke-width="3" fill="none" stroke-linecap="round" id="graph"/>
            </svg>
          </div>
          <span class="spark r">✦</span>
        </div>
        <h2 class="mw-b">Generate candidate interview summary</h2>
        <button class="pill pill-primary mw-c">✦ Summarize</button>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("ai-summarize-card"), (gsap, tl, root) => {
      const path = root.querySelector("#graph");
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      tl.from(root.querySelector(".ai"), { y: 30, opacity: 0, scale: 0.94, duration: 0.55, ease: "power3.out" })
        .from(root.querySelectorAll(".spark"), { scale: 0, stagger: 0.1, duration: 0.35, ease: "back.out(2)" }, 0.2)
        .to(path, { strokeDashoffset: 0, duration: 0.8, ease: "power2.out" }, 0.25)
        .from(root.querySelector(".mw-b"), { y: 14, opacity: 0, duration: 0.4 }, 0.35)
        .from(root.querySelector(".mw-c"), { y: 16, opacity: 0, duration: 0.4, ease: "back.out(1.4)" }, 0.5)
        .to(root.querySelectorAll(".spark"), { scale: 1.25, yoyo: true, repeat: 3, duration: 0.35, ease: "sine.inOut" }, 0.9)
        .to({}, { duration: 1 });
    });`,
  }),
});

// ── 6. credit-gauge ────────────────────────────────────────────
widgets.push({
  file: "credit-gauge.html",
  meta: { id: "credit-gauge", title: "Credit Gauge", blurb: "Semi-circle score gauge with count-up", ref: "30d852…" },
  html: shell({
    id: "credit-gauge",
    title: "Credit Gauge",
    style: `
    .cg { width: min(340px, 92vw); background: #fff; border-radius: 28px; padding: 28px 24px 32px; box-shadow: var(--shadow); text-align: center; }
    .cg-gauge { position: relative; width: 240px; height: 140px; margin: 0 auto 8px; }
    .cg-gauge svg { width: 100%; height: 100%; overflow: visible; }
    .cg-score { position: absolute; left: 0; right: 0; bottom: 8px; font-size: 48px; font-weight: 700; letter-spacing: -0.03em; }
    .cg h3 { font-size: 18px; margin-bottom: 4px; }
    .cg p { color: var(--muted); font-size: 13px; }`,
    body: `
      <div class="cg">
        <div class="cg-gauge mw-a">
          <svg viewBox="0 0 240 140">
            <path d="M28 120 A92 92 0 0 1 212 120" fill="none" stroke="#e8ebe7" stroke-width="22" stroke-linecap="round"/>
            <path id="arc" d="M28 120 A92 92 0 0 1 212 120" fill="none" stroke="url(#g)" stroke-width="22" stroke-linecap="round"/>
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#86efac"/><stop offset="100%" stop-color="#15803d"/>
              </linearGradient>
            </defs>
            <line id="needle" x1="120" y1="120" x2="120" y2="42" stroke="#14532d" stroke-width="3" stroke-linecap="round"/>
          </svg>
          <div class="cg-score" id="score">0</div>
        </div>
        <h3 class="mw-b">Good CIBIL Score</h3>
        <p class="mw-c">Keep going – you’re on track</p>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("credit-gauge"), (gsap, tl, root, { countUp }) => {
      const arc = root.querySelector("#arc");
      const len = arc.getTotalLength();
      gsap.set(arc, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set("#needle", { transformOrigin: "120px 120px", rotate: -90 });
      const sc = countUp(root.querySelector("#score"), 756);
      tl.from(root.querySelector(".cg"), { y: 24, opacity: 0, duration: 0.5, ease: "power3.out" })
        .to(arc, { strokeDashoffset: len * 0.22, duration: 1.1, ease: "power2.out" }, 0.15)
        .to("#needle", { rotate: 48, duration: 1.1, ease: "power2.out" }, 0.15)
        .to(sc.proxy, { v: 756, duration: 1.1, ease: "power2.out", onUpdate: sc.apply }, 0.15)
        .from(root.querySelectorAll(".mw-b, .mw-c"), { y: 10, opacity: 0, stagger: 0.08, duration: 0.4 }, 0.7)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

// ── 7. accident-gauge ──────────────────────────────────────────
widgets.push({
  file: "accident-gauge.html",
  meta: { id: "accident-gauge", title: "Accident Gauge", blurb: "Alert semi-gauge with needle + %", ref: "9d87c6…" },
  html: shell({
    id: "accident-gauge",
    title: "Accident Gauge",
    theme: "lavender",
    style: `
    .ag { width: min(320px, 92vw); background: #fff; border-radius: 28px; padding: 28px 22px 30px; box-shadow: var(--shadow); text-align: center; }
    .ag h2 { font-size: 20px; margin-bottom: 4px; }
    .ag .alert { color: var(--red); font-size: 13px; margin-bottom: 12px; font-weight: 500; }
    .ag-gauge { position: relative; width: 220px; height: 130px; margin: 0 auto; }
    .ag-gauge svg { width: 100%; height: 100%; overflow: visible; }
    .ag-val { font-size: 36px; font-weight: 700; margin-top: 4px; }
    .ag-val span { font-size: 22px; }`,
    body: `
      <div class="ag">
        <h2 class="mw-a">Accident Frequency</h2>
        <div class="alert mw-b">High accident frequency detected</div>
        <div class="ag-gauge mw-c">
          <svg viewBox="0 0 220 130">
            <path d="M24 114 A86 86 0 0 1 196 114" fill="none" stroke="#ececf2" stroke-width="18" stroke-linecap="round"/>
            <path id="arc" d="M24 114 A86 86 0 0 1 196 114" fill="none" stroke="url(#rg)" stroke-width="18" stroke-linecap="round"/>
            <defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#ff8a80"/><stop offset="100%" stop-color="#ff3b30"/></linearGradient></defs>
            <polygon id="needle" points="110,114 106,48 114,48" fill="#ff3b30"/>
            <circle cx="110" cy="114" r="7" fill="#d8d8e0"/>
          </svg>
        </div>
        <div class="ag-val mw-d"><span id="pct">0</span><span>%</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("accident-gauge"), (gsap, tl, root, { countUp }) => {
      const arc = root.querySelector("#arc");
      const len = arc.getTotalLength();
      gsap.set(arc, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set("#needle", { transformOrigin: "110px 114px", rotate: -90 });
      const pct = countUp(root.querySelector("#pct"), 60);
      tl.from(root.querySelector(".ag"), { y: 22, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelector(".mw-b"), { opacity: 0, duration: 0.35 }, 0.15)
        .to(arc, { strokeDashoffset: len * 0.4, duration: 1, ease: "power2.out" }, 0.2)
        .to("#needle", { rotate: 18, duration: 1, ease: "power2.out" }, 0.2)
        .to(pct.proxy, { v: 60, duration: 1, ease: "power2.out", onUpdate: pct.apply }, 0.2)
        .to(root.querySelector(".mw-b"), { opacity: 0.45, yoyo: true, repeat: 3, duration: 0.35 }, 1.1)
        .to({}, { duration: 1 });
    });`,
  }),
});

// ── 8. appointments-timeline ───────────────────────────────────
widgets.push({
  file: "appointments-timeline.html",
  meta: { id: "appointments-timeline", title: "Appointments Timeline", blurb: "List + NOW timeline bars", ref: "6d38f3…" },
  html: shell({
    id: "appointments-timeline",
    title: "Appointments Timeline",
    wide: true,
    style: `
    .ap { width: min(720px, 96vw); background: #fff; border-radius: 24px; padding: 28px; box-shadow: var(--shadow); display: grid; grid-template-columns: 1fr 1.15fr; gap: 28px; }
    .ap h2 { font-size: 22px; margin-bottom: 18px; }
    .row { display: flex; gap: 12px; align-items: center; margin-bottom: 16px; padding-left: 10px; border-left: 3px solid #a8d4ff; }
    .row.pink { border-color: #f5b8c8; }
    .row .meta { color: var(--muted); font-size: 13px; margin-top: 2px; }
    .more { font-weight: 700; font-size: 14px; margin-top: 8px; }
    .tl-head { display: grid; grid-template-columns: 1fr 1fr 1fr; color: var(--muted); font-size: 11px; letter-spacing: .06em; margin-bottom: 10px; }
    .tl-body { position: relative; height: 120px; border-top: 1px solid var(--line); }
    .tl-body::before, .tl-body::after { content: ""; position: absolute; top: 0; bottom: 0; width: 1px; background: var(--line); }
    .tl-body::before { left: 33.33%; }
    .tl-body::after { left: 66.66%; }
    .now { position: absolute; top: -6px; left: 0; width: 2px; height: calc(100% + 6px); background: var(--red); }
    .now::before { content: ""; position: absolute; top: 0; left: -5px; width: 12px; height: 12px; border: 2px solid var(--red); border-radius: 50%; background: #fff; }
    .bar { position: absolute; height: 28px; border-radius: 8px; left: 0; }
    .bar.blue { top: 28px; width: 30%; background: #c7e4ff; }
    .bar.pink { top: 68px; left: 33%; width: 30%; background: #f8cdd8; }
    @media (max-width: 640px) { .ap { grid-template-columns: 1fr; } }`,
    body: `
      <div class="ap">
        <div>
          <h2 class="mw-a">Appointments</h2>
          <div class="row mw-b"><div class="avatar sm"></div><div><strong>Toni Pepperoni</strong><div class="meta">12:00 – 12:55 PM</div></div></div>
          <div class="row pink mw-c"><div class="avatar sm"></div><div><strong>Emily Kimchi</strong><div class="meta">1:00 – 1:55 PM</div></div></div>
          <div class="more mw-d">see 5 more</div>
        </div>
        <div class="mw-e">
          <div class="tl-head"><span>NOW</span><span>1 PM</span><span>2 PM</span></div>
          <div class="tl-body">
            <div class="now"></div>
            <div class="bar blue" id="b1"></div>
            <div class="bar pink" id="b2"></div>
          </div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("appointments-timeline"), (gsap, tl, root) => {
      gsap.set("#b1, #b2", { scaleX: 0, transformOrigin: "left center" });
      tl.from(root.querySelector(".ap"), { y: 20, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from(root.querySelectorAll(".mw-a, .mw-b, .mw-c, .mw-d"), { x: -16, opacity: 0, stagger: 0.1, duration: 0.4 }, 0.1)
        .from(root.querySelector(".mw-e"), { opacity: 0, duration: 0.35 }, 0.25)
        .to("#b1", { scaleX: 1, duration: 0.55, ease: "power2.out" }, 0.35)
        .to("#b2", { scaleX: 1, duration: 0.55, ease: "power2.out" }, 0.5)
        .from(root.querySelector(".now"), { scaleY: 0, transformOrigin: "top", duration: 0.4 }, 0.3)
        .to({}, { duration: 1.4 });
    });`,
  }),
});

// ── 9. book-call-pill ──────────────────────────────────────────
widgets.push({
  file: "book-call-pill.html",
  meta: { id: "book-call-pill", title: "Book Call Pill", blurb: "Duration + gradient Book a Call", ref: "2acbc5…" },
  html: shell({
    id: "book-call-pill",
    title: "Book Call Pill",
    style: `
    .bc {
      display: flex; align-items: center; gap: 18px; padding: 10px 10px 10px 22px;
      background: #fff; border-radius: 999px; box-shadow: var(--shadow); width: min(420px, 94vw);
    }
    .bc-time { font-size: 16px; color: var(--ink-soft); display: flex; align-items: center; gap: 8px; }
    .bc-time strong { font-size: 20px; color: var(--ink); }
    .bc-cta {
      margin-left: auto; height: 48px; padding: 0 22px; border-radius: 999px; color: #fff; font-weight: 700;
      background: var(--gradient-book); box-shadow: 0 10px 24px rgba(142,92,246,.3);
      position: relative; overflow: hidden;
    }
    .bc-cta::after {
      content: ""; position: absolute; inset: 0;
      background: linear-gradient(120deg, transparent 30%, rgba(255,255,255,.35), transparent 70%);
      transform: translateX(-120%);
    }`,
    body: `
      <div class="bc">
        <div class="bc-time mw-a">1 hour <strong>30</strong> mins <span aria-hidden="true">▴▾</span></div>
        <button class="bc-cta mw-b">Book a Call</button>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("book-call-pill"), (gsap, tl, root) => {
      tl.from(root.querySelector(".bc"), { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelector(".mw-a"), { x: -12, opacity: 0, duration: 0.4 }, 0.1)
        .from(root.querySelector(".mw-b"), { scale: 0.85, opacity: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.2)
        .to(root.querySelector(".bc-cta::after") || root.querySelector(".mw-b"), { x: 0, duration: 0.01 })
        .fromTo(root.querySelector(".mw-b"), { "--x": 0 }, { duration: 0.01 })
        .to({}, { duration: 0.2 })
        .add(() => {
          const el = root.querySelector(".mw-b");
          el.style.setProperty("background-size", "200% 100%");
        })
        .to({}, { duration: 1.6 });
      // shimmer via pseudo isn't tweenable easily — pulse scale instead
      tl.to(root.querySelector(".mw-b"), { scale: 1.04, yoyo: true, repeat: 1, duration: 0.35, ease: "sine.inOut" }, 0.9);
    });`,
  }),
});

// ── 10. daily-tasks ────────────────────────────────────────────
widgets.push({
  file: "daily-tasks.html",
  meta: { id: "daily-tasks", title: "Daily Tasks", blurb: "Gradient clock + glass morning card", ref: "2acbc5…" },
  html: shell({
    id: "daily-tasks",
    title: "Daily Tasks",
    style: `
    .dt {
      width: min(280px, 88vw); height: 300px; border-radius: 32px; overflow: hidden; position: relative;
      box-shadow: var(--shadow); background: linear-gradient(160deg, #ff9d4d, #f2668b 55%, #c44dff);
    }
    .dt-time { position: absolute; top: 36px; left: 0; right: 0; text-align: center; color: #fff; font-size: 42px; font-weight: 600; letter-spacing: -0.02em; text-shadow: 0 8px 24px rgba(0,0,0,.15); }
    .dt-glass {
      position: absolute; left: 14px; right: 14px; bottom: 14px; padding: 18px 16px;
      border-radius: 22px; background: rgba(255,255,255,.82); backdrop-filter: blur(12px);
      box-shadow: 0 10px 30px rgba(0,0,0,.08);
    }
    .dt-hi { color: var(--muted); font-size: 11px; letter-spacing: .08em; margin-bottom: 8px; }
    .dt-body { font-size: 15px; line-height: 1.35; color: var(--ink-soft); }
    .dt-body strong { color: var(--ink); }`,
    body: `
      <div class="dt">
        <div class="dt-time mw-a">9:41 AM</div>
        <div class="dt-glass mw-b">
          <div class="dt-hi">☀ MORNING JOHN</div>
          <div class="dt-body">You have to start <strong>doing tasks</strong>, now go <strong>carpe diem</strong> :)</div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("daily-tasks"), (gsap, tl, root) => {
      tl.from(root.querySelector(".dt"), { scale: 0.9, opacity: 0, duration: 0.55, ease: "power3.out" })
        .from(root.querySelector(".mw-a"), { y: -16, opacity: 0, duration: 0.45 }, 0.15)
        .from(root.querySelector(".mw-b"), { y: 40, opacity: 0, duration: 0.55, ease: "power3.out" }, 0.25)
        .to({}, { duration: 1.6 });
    });`,
  }),
});

// ── 11. daily-files ────────────────────────────────────────────
widgets.push({
  file: "daily-files.html",
  meta: { id: "daily-files", title: "Daily Files", blurb: "Folder card with media counts", ref: "2acbc5…" },
  html: shell({
    id: "daily-files",
    title: "Daily Files",
    style: `
    .df { width: min(260px, 88vw); background: #fff; border-radius: 28px; padding: 22px; box-shadow: var(--shadow); }
    .df-top { display: flex; justify-content: space-between; margin-bottom: 28px; }
    .folder {
      width: 52px; height: 40px; border-radius: 10px 10px 8px 8px;
      background: var(--gradient-folder); position: relative;
      box-shadow: 0 8px 18px rgba(142,92,246,.3);
    }
    .folder::before {
      content: ""; position: absolute; top: -8px; left: 0; width: 22px; height: 12px;
      background: inherit; border-radius: 6px 6px 0 0; filter: brightness(1.05);
    }
    .dots { color: var(--muted-2); letter-spacing: 2px; }
    .label { color: var(--muted); font-size: 12px; letter-spacing: .08em; }
    .title { font-size: 26px; font-weight: 700; margin: 4px 0 22px; letter-spacing: -0.02em; }
    .counts { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; color: var(--muted); font-size: 12px; text-align: center; }
    .counts div { display: grid; gap: 4px; justify-items: center; }
    .counts i { font-style: normal; font-size: 16px; }`,
    body: `
      <div class="df">
        <div class="df-top mw-a"><div class="folder"></div><div class="dots">⋮</div></div>
        <div class="label mw-b">NEW</div>
        <div class="title mw-c">Daily Files</div>
        <div class="counts mw-d">
          <div><i>🖼</i>88</div><div><i>📷</i>12</div><div><i>🎵</i>16</div><div><i>📄</i>85</div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("daily-files"), (gsap, tl, root) => {
      tl.from(root.querySelector(".df"), { y: 24, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelector(".folder"), { scale: 0.6, opacity: 0, duration: 0.45, ease: "back.out(1.8)" }, 0.1)
        .from(root.querySelectorAll(".mw-b, .mw-c"), { y: 12, opacity: 0, stagger: 0.08, duration: 0.4 }, 0.2)
        .from(root.querySelectorAll(".counts div"), { y: 10, opacity: 0, stagger: 0.06, duration: 0.35 }, 0.35)
        .to({}, { duration: 1.4 });
    });`,
  }),
});

// ── 12. morning-toast ──────────────────────────────────────────
widgets.push({
  file: "morning-toast.html",
  meta: { id: "morning-toast", title: "Morning Toast", blurb: "Horizontal morning notification pill", ref: "2acbc5…" },
  html: shell({
    id: "morning-toast",
    title: "Morning Toast",
    style: `
    .mt {
      width: min(560px, 94vw); display: flex; align-items: center; gap: 14px;
      padding: 16px 22px; background: #fff; border-radius: 999px; box-shadow: var(--shadow-sm);
    }
    .mt-hi { color: var(--muted); font-size: 11px; letter-spacing: .08em; white-space: nowrap; }
    .mt-msg { font-size: 14px; color: var(--ink-soft); line-height: 1.35; }
    .mt-msg strong { color: var(--ink); }`,
    body: `
      <div class="mt">
        <div class="mt-hi mw-a">☀ MORNING JOHN</div>
        <div class="mt-msg mw-b">You should <strong>finish your portfolio</strong> today, what do you think? Can you do it <strong>today</strong>?</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("morning-toast"), (gsap, tl, root) => {
      tl.from(root.querySelector(".mt"), { x: 40, opacity: 0, duration: 0.55, ease: "power3.out" })
        .from(root.querySelectorAll(".mw-a, .mw-b"), { opacity: 0, stagger: 0.1, duration: 0.35 }, 0.15)
        .to({}, { duration: 1.6 });
    });`,
  }),
});

// ── 13. add-tile ───────────────────────────────────────────────
widgets.push({
  file: "add-tile.html",
  meta: { id: "add-tile", title: "Add Tile", blurb: "Gradient plus action tile", ref: "2acbc5…" },
  html: shell({
    id: "add-tile",
    title: "Add Tile",
    style: `
    .at {
      width: 120px; height: 120px; border-radius: 28px; background: #fff; box-shadow: var(--shadow);
      display: grid; place-items: center;
    }
    .plus {
      width: 48px; height: 48px; border-radius: 14px;
      background: var(--gradient-plus);
      display: grid; place-items: center; color: #fff; font-size: 32px; font-weight: 300; line-height: 1;
      box-shadow: 0 10px 22px rgba(76,131,255,.35);
    }`,
    body: `<div class="at"><div class="plus mw-a">+</div></div>`,
    script: `
    MotionWidget.mount(document.getElementById("add-tile"), (gsap, tl, root) => {
      tl.from(root.querySelector(".at"), { scale: 0.8, opacity: 0, duration: 0.45, ease: "back.out(1.6)" })
        .from(root.querySelector(".mw-a"), { scale: 0, rotation: -90, duration: 0.5, ease: "back.out(2)" }, 0.1)
        .to(root.querySelector(".mw-a"), { scale: 1.08, yoyo: true, repeat: 1, duration: 0.3 }, 0.7)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

// ── 14. sales-stack ────────────────────────────────────────────
widgets.push({
  file: "sales-stack.html",
  meta: { id: "sales-stack", title: "Sales Stack", blurb: "Dark glass chart over cyan % card", ref: "46d0e0…" },
  html: shell({
    id: "sales-stack",
    title: "Sales Stack",
    theme: "dark",
    style: `
    .ss { width: min(280px, 88vw); position: relative; padding-bottom: 54px; }
    .ss-top {
      position: relative; z-index: 2; background: rgba(20,20,28,.88); border: 1px solid rgba(255,255,255,.08);
      border-radius: 22px; padding: 20px; color: #fff; backdrop-filter: blur(12px);
      box-shadow: 0 20px 40px rgba(0,0,0,.45);
    }
    .ss-amt { font-size: 28px; font-weight: 700; margin-bottom: 12px; }
    .ss-chart { height: 64px; margin-bottom: 12px; }
    .ss-chart svg { width: 100%; height: 100%; }
    .ss-label { font-size: 12px; color: rgba(255,255,255,.55); }
    .ss-back {
      position: absolute; left: 10px; right: 10px; bottom: 0; height: 90px; z-index: 1;
      border-radius: 22px; background: var(--gradient-sales-cyan);
      display: flex; align-items: flex-end; justify-content: space-between; padding: 16px 18px;
      color: #1a2430; box-shadow: 0 0 40px rgba(45,226,230,.35);
    }
    .ss-back strong { font-size: 32px; }
    .ss-chip { background: rgba(255,255,255,.25); color: #fff; padding: 6px 12px; border-radius: 999px; font-size: 12px; font-weight: 600; }`,
    body: `
      <div class="ss">
        <div class="ss-top mw-a">
          <div class="ss-amt" id="amt">$ 0</div>
          <div class="ss-chart">
            <svg viewBox="0 0 220 64" fill="none">
              <path id="line" d="M4 48 C30 44, 40 20, 60 28 S95 50, 120 30 160 10, 180 22 210 40, 216 18" stroke="#2de2e6" stroke-width="2.5" stroke-linecap="round"/>
              <path d="M4 48 C30 44, 40 20, 60 28 S95 50, 120 30 160 10, 180 22 210 40, 216 18 V64 H4Z" fill="url(#cg)" opacity=".35"/>
              <defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2de2e6"/><stop offset="100%" stop-color="transparent"/></linearGradient></defs>
            </svg>
          </div>
          <div class="ss-label">New Sales Last Period</div>
        </div>
        <div class="ss-back mw-b"><strong id="pct">0%</strong><span class="ss-chip">Sales</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("sales-stack"), (gsap, tl, root, { countUp }) => {
      const line = root.querySelector("#line");
      const len = line.getTotalLength();
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
      const amt = countUp(root.querySelector("#amt"), 24333, { prefix: "$ " });
      const pct = countUp(root.querySelector("#pct"), 45, { suffix: "%" });
      tl.from(root.querySelector(".mw-b"), { y: 30, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from(root.querySelector(".mw-a"), { y: -20, opacity: 0, duration: 0.55, ease: "power3.out" }, 0.1)
        .to(line, { strokeDashoffset: 0, duration: 1, ease: "power2.out" }, 0.25)
        .to(amt.proxy, { v: 24333, duration: 1, ease: "power2.out", onUpdate: amt.apply }, 0.2)
        .to(pct.proxy, { v: 45, duration: 0.8, ease: "power2.out", onUpdate: pct.apply }, 0.35)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

// ── 15. sales-bars ─────────────────────────────────────────────
widgets.push({
  file: "sales-bars.html",
  meta: { id: "sales-bars", title: "Sales Bars", blurb: "Green glass bar chart card", ref: "46d0e0…" },
  html: shell({
    id: "sales-bars",
    title: "Sales Bars",
    theme: "dark",
    style: `
    .sb {
      width: min(240px, 86vw); aspect-ratio: 1; border-radius: 26px; padding: 22px;
      background: var(--gradient-sales-green); color: #fff; box-shadow: var(--glow-green);
      display: flex; flex-direction: column;
    }
    .sb-amt { font-size: 28px; font-weight: 700; }
    .sb-bars { flex: 1; display: flex; align-items: flex-end; gap: 5px; padding: 18px 0 12px; }
    .sb-bars i { flex: 1; display: block; border-radius: 4px 4px 2px 2px; background: rgba(255,255,255,.75); height: var(--h, 40%); transform-origin: bottom; }
    .sb-label { font-size: 12px; opacity: .85; }`,
    body: `
      <div class="sb">
        <div class="sb-amt mw-a" id="amt">$ 0</div>
        <div class="sb-bars mw-b">
          ${[35, 55, 40, 70, 48, 82, 60, 90, 52, 75, 45, 68].map((h) => `<i style="--h:${h}%"></i>`).join("")}
        </div>
        <div class="sb-label mw-c">Sales by Day</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("sales-bars"), (gsap, tl, root, { countUp }) => {
      const amt = countUp(root.querySelector("#amt"), 1587, { prefix: "$ " });
      gsap.set(root.querySelectorAll(".sb-bars i"), { scaleY: 0 });
      tl.from(root.querySelector(".sb"), { scale: 0.9, opacity: 0, duration: 0.5, ease: "power3.out" })
        .to(amt.proxy, { v: 1587, duration: 0.9, ease: "power2.out", onUpdate: amt.apply }, 0.1)
        .to(root.querySelectorAll(".sb-bars i"), { scaleY: 1, stagger: 0.04, duration: 0.45, ease: "power2.out" }, 0.2)
        .from(root.querySelector(".mw-c"), { opacity: 0, duration: 0.3 }, 0.5)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

// ── 16. concentric-rings ───────────────────────────────────────
widgets.push({
  file: "concentric-rings.html",
  meta: { id: "concentric-rings", title: "Concentric Rings", blurb: "Multi-ring progress on gradient card", ref: "46d0e0…" },
  html: shell({
    id: "concentric-rings",
    title: "Concentric Rings",
    theme: "dark",
    style: `
    .cr {
      width: min(220px, 80vw); height: 300px; border-radius: 28px; padding: 24px;
      background: var(--gradient-sales-purple); color: #fff; box-shadow: 0 0 48px rgba(168,85,247,.4);
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px;
    }
    .cr-wrap { position: relative; width: 160px; height: 160px; }
    .cr-wrap svg { width: 100%; height: 100%; transform: rotate(-90deg); }
    .cr-val { position: absolute; inset: 0; display: grid; place-items: center; font-size: 28px; font-weight: 700; transform: rotate(0); }
    .cr-label { font-size: 12px; opacity: .9; }`,
    body: `
      <div class="cr">
        <div class="cr-wrap mw-a">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="54" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="4"/>
            <circle cx="60" cy="60" r="42" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="4"/>
            <circle cx="60" cy="60" r="30" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="4"/>
            <circle cx="60" cy="60" r="18" fill="none" stroke="rgba(255,255,255,.2)" stroke-width="4"/>
            <circle class="ring" data-r="54" cx="60" cy="60" r="54" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
            <circle class="ring" data-r="42" cx="60" cy="60" r="42" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
            <circle class="ring" data-r="30" cx="60" cy="60" r="30" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
            <circle class="ring" data-r="18" cx="60" cy="60" r="18" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
          </svg>
          <div class="cr-val" id="val">0%</div>
        </div>
        <div class="cr-label mw-b">Sales by Day</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("concentric-rings"), (gsap, tl, root, { countUp }) => {
      const rings = [...root.querySelectorAll(".ring")];
      const fills = [0.76, 0.55, 0.4, 0.85];
      rings.forEach((c, i) => {
        const r = +c.getAttribute("r");
        const circ = 2 * Math.PI * r;
        gsap.set(c, { strokeDasharray: circ, strokeDashoffset: circ });
        c._circ = circ; c._target = circ * (1 - fills[i]);
      });
      const val = countUp(root.querySelector("#val"), 76, { suffix: "%" });
      tl.from(root.querySelector(".cr"), { y: 24, opacity: 0, duration: 0.5, ease: "power3.out" })
        .to(rings.map((c) => c), {
          strokeDashoffset: (i, t) => t._target, duration: 1, stagger: 0.08, ease: "power2.out"
        }, 0.15)
        .to(val.proxy, { v: 76, duration: 1, ease: "power2.out", onUpdate: val.apply }, 0.15)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

// ── 17. raised-metric ──────────────────────────────────────────
widgets.push({
  file: "raised-metric.html",
  meta: { id: "raised-metric", title: "Raised Metric", blurb: "Glass fundraising metric + avatars", ref: "4f4e16…" },
  html: shell({
    id: "raised-metric",
    title: "Raised Metric",
    theme: "paper",
    style: `
    .rm {
      width: min(260px, 88vw); aspect-ratio: 1; border-radius: 32px; padding: 28px 22px;
      background: rgba(255,255,255,.72); backdrop-filter: blur(14px);
      box-shadow: var(--shadow); border: 1px solid rgba(255,255,255,.65);
      display: flex; flex-direction: column; align-items: center; justify-content: space-between;
      position: relative; overflow: hidden;
    }
    .rm::after {
      content: ""; position: absolute; left: 10%; right: 10%; bottom: -20%; height: 45%;
      background: radial-gradient(ellipse, rgba(163,230,53,.55), transparent 70%); pointer-events: none;
    }
    .rm-label { font-size: 11px; letter-spacing: .12em; color: var(--muted); font-weight: 600; position: relative; z-index: 1; }
    .rm-val { font-family: var(--font-display); font-size: 42px; position: relative; z-index: 1; }
    .rm-avs { display: flex; align-items: flex-end; gap: 0; position: relative; z-index: 1; }
    .rm-avs .avatar { border: 3px solid #fff; margin-left: -8px; }
    .rm-avs .avatar:first-child { margin-left: 0; }
    .rm-avs .mid { width: 48px; height: 48px; position: relative; }
    .plus {
      position: absolute; top: -4px; left: 50%; transform: translateX(-50%);
      width: 18px; height: 18px; border-radius: 50%; background: #84cc16; color: #fff;
      font-size: 12px; display: grid; place-items: center; border: 2px solid #fff;
    }`,
    body: `
      <div class="rm">
        <div class="rm-label mw-a">RAISED THIS YEAR</div>
        <div class="rm-val mw-b" id="val">$0</div>
        <div class="rm-avs mw-c">
          <div class="avatar"></div>
          <div class="avatar mid"><span class="plus">+</span></div>
          <div class="avatar"></div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("raised-metric"), (gsap, tl, root, { countUp }) => {
      const val = countUp(root.querySelector("#val"), 50000, { prefix: "$" });
      tl.from(root.querySelector(".rm"), { y: 28, opacity: 0, duration: 0.55, ease: "power3.out" })
        .from(root.querySelector(".mw-a"), { opacity: 0, duration: 0.3 }, 0.15)
        .to(val.proxy, { v: 50000, duration: 1.1, ease: "power2.out", onUpdate: val.apply }, 0.2)
        .from(root.querySelectorAll(".rm-avs .avatar"), { y: 16, opacity: 0, stagger: 0.08, duration: 0.4, ease: "back.out(1.4)" }, 0.55)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

// ── 18. appointment-pill ───────────────────────────────────────
widgets.push({
  file: "appointment-pill.html",
  meta: { id: "appointment-pill", title: "Appointment Pill", blurb: "Toast-style appointment chip", ref: "4f4e16…" },
  html: shell({
    id: "appointment-pill",
    title: "Appointment Pill",
    theme: "paper",
    style: `
    .app {
      display: flex; align-items: center; gap: 12px; width: min(360px, 92vw);
      padding: 12px 18px 12px 12px; background: #fff; border-radius: 999px; box-shadow: var(--shadow-sm);
    }
    .app strong { display: block; font-size: 14px; }
    .app span { display: block; font-size: 11px; color: var(--muted); letter-spacing: .04em; margin-top: 2px; }`,
    body: `
      <div class="app">
        <div class="avatar sm mw-a"></div>
        <div class="mw-b"><strong>Dental Checkup</strong><span>3PM — ASHIKUR RAHMAN</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("appointment-pill"), (gsap, tl, root) => {
      tl.from(root.querySelector(".app"), { x: -36, opacity: 0, duration: 0.55, ease: "power3.out" })
        .from(root.querySelectorAll(".mw-a, .mw-b"), { opacity: 0, stagger: 0.08, duration: 0.3 }, 0.12)
        .to({}, { duration: 1.6 });
    });`,
  }),
});

// ── 19. book-appointment-cta ───────────────────────────────────
widgets.push({
  file: "book-appointment-cta.html",
  meta: { id: "book-appointment-cta", title: "Book Appointment CTA", blurb: "Wide pill CTA with arrow", ref: "4f4e16…" },
  html: shell({
    id: "book-appointment-cta",
    title: "Book Appointment CTA",
    theme: "paper",
    style: `
    .ba {
      display: flex; align-items: center; justify-content: space-between; gap: 16px;
      width: min(380px, 92vw); height: 56px; padding: 0 10px 0 24px;
      background: #fff; border-radius: 999px; box-shadow: var(--shadow-sm);
      font-size: 13px; font-weight: 700; letter-spacing: .06em;
    }
    .ba-arrow {
      width: 40px; height: 40px; border-radius: 50%; background: #1a2e1a; color: #fff;
      display: grid; place-items: center;
    }`,
    body: `
      <button class="ba">
        <span class="mw-a">BOOK AN APPOINTMENT</span>
        <span class="ba-arrow mw-b">→</span>
      </button>`,
    script: `
    MotionWidget.mount(document.getElementById("book-appointment-cta"), (gsap, tl, root) => {
      tl.from(root.querySelector(".ba"), { y: 18, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelector(".mw-b"), { x: -8, opacity: 0, duration: 0.35 }, 0.15)
        .to(root.querySelector(".mw-b"), { x: 4, yoyo: true, repeat: 3, duration: 0.28, ease: "sine.inOut" }, 0.6)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

// ── 20. stat-percent ───────────────────────────────────────────
widgets.push({
  file: "stat-percent.html",
  meta: { id: "stat-percent", title: "Stat Percent", blurb: "Hero % with caption", ref: "6c56dd…" },
  html: shell({
    id: "stat-percent",
    title: "Stat Percent",
    theme: "lavender",
    style: `
    .st { width: min(200px, 80vw); background: #fff; border-radius: 24px; padding: 22px 18px; box-shadow: var(--shadow); }
    .bar { width: 28px; height: 4px; background: #12121a; border-radius: 2px; margin-bottom: 16px; }
    .val { font-size: 42px; font-weight: 700; letter-spacing: -0.03em; margin-bottom: 6px; }
    .cap { font-size: 13px; color: var(--muted); line-height: 1.3; }`,
    body: `
      <div class="st">
        <div class="bar mw-a"></div>
        <div class="val mw-b" id="val">0%</div>
        <div class="cap mw-c">Of People Dealing With Anxiety.</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("stat-percent"), (gsap, tl, root, { countUp }) => {
      const val = countUp(root.querySelector("#val"), 97, { suffix: "%" });
      tl.from(root.querySelector(".st"), { scale: 0.9, opacity: 0, duration: 0.5, ease: "back.out(1.5)" })
        .to(val.proxy, { v: 97, duration: 1, ease: "power2.out", onUpdate: val.apply }, 0.15)
        .from(root.querySelector(".mw-c"), { y: 8, opacity: 0, duration: 0.35 }, 0.4)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

// ── 21. schedule-day ───────────────────────────────────────────
widgets.push({
  file: "schedule-day.html",
  meta: { id: "schedule-day", title: "Schedule Day", blurb: "Day card with clinic meetup chip", ref: "6c56dd…" },
  html: shell({
    id: "schedule-day",
    title: "Schedule Day",
    theme: "lavender",
    style: `
    .sd { width: min(320px, 92vw); background: #fff; border-radius: 24px; padding: 20px 22px; box-shadow: var(--shadow); }
    .sd-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }
    .sd-top span { font-size: 12px; color: var(--muted); }
    .chip { background: #1a1228; color: #fff; font-size: 10px; font-weight: 700; letter-spacing: .06em; padding: 8px 12px; border-radius: 999px; }
    .day { font-family: var(--font-display); font-size: 40px; margin-bottom: 6px; }
    .time { font-size: 13px; color: var(--muted); }`,
    body: `
      <div class="sd">
        <div class="sd-top mw-a"><span>A Days In A Week</span><span class="chip">Clinic Meetup</span></div>
        <div class="day mw-b">Sunday</div>
        <div class="time mw-c">From 3:00 Pm–3:50 Pm</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("schedule-day"), (gsap, tl, root) => {
      tl.from(root.querySelector(".sd"), { x: 30, opacity: 0, duration: 0.55, ease: "power3.out" })
        .from(root.querySelectorAll(".mw-a, .mw-b, .mw-c"), { y: 12, opacity: 0, stagger: 0.1, duration: 0.4 }, 0.12)
        .to({}, { duration: 1.5 });
    });`,
  }),
});

// ── 22. health-heart-rate ──────────────────────────────────────
widgets.push({
  file: "health-heart-rate.html",
  meta: { id: "health-heart-rate", title: "Heart Rate", blurb: "Health card with ECG line", ref: "60b571…" },
  html: shell({
    id: "health-heart-rate",
    title: "Heart Rate",
    style: `
    .hh { width: min(240px, 86vw); background: #fff; border-radius: 24px; padding: 20px; box-shadow: var(--shadow-sm); }
    .hh-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
    .hh-title { font-weight: 700; }
    .hh-sub { color: var(--muted); font-size: 12px; margin-top: 2px; }
    .hh-ico { width: 36px; height: 36px; border-radius: 50%; background: #ff3b30; color: #fff; display: grid; place-items: center; box-shadow: 0 0 16px rgba(255,59,48,.35); }
    .hh-chart { height: 72px; margin: 8px 0 12px; }
    .hh-chart svg { width: 100%; height: 100%; }
    .hh-val { font-size: 32px; font-weight: 700; }
    .hh-val span { font-size: 14px; color: var(--muted); font-weight: 500; margin-left: 4px; }`,
    body: `
      <div class="hh">
        <div class="hh-top mw-a"><div><div class="hh-title">Heart Rate</div><div class="hh-sub">30/08</div></div><div class="hh-ico">♡</div></div>
        <div class="hh-chart mw-b">
          <svg viewBox="0 0 200 72" fill="none">
            <path id="ecg" d="M0 40 H30 L40 40 L48 12 L58 60 L68 40 H95 L105 40 L113 18 L122 55 L132 40 H200" stroke="#ff3b30" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M0 40 H30 L40 40 L48 12 L58 60 L68 40 H95 L105 40 L113 18 L122 55 L132 40 H200 V72 H0Z" fill="url(#hg)" opacity=".35"/>
            <defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ff3b30"/><stop offset="100%" stop-color="transparent"/></linearGradient></defs>
          </svg>
        </div>
        <div class="hh-val mw-c"><span id="bpm">0</span><span>bpm</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("health-heart-rate"), (gsap, tl, root, { countUp }) => {
      const path = root.querySelector("#ecg");
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      const bpm = countUp(root.querySelector("#bpm"), 84);
      tl.from(root.querySelector(".hh"), { y: 20, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(path, { strokeDashoffset: 0, duration: 1.1, ease: "power1.inOut" }, 0.15)
        .to(bpm.proxy, { v: 84, duration: 0.9, ease: "power2.out", onUpdate: bpm.apply }, 0.25)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

// ── 23. health-hydration ───────────────────────────────────────
widgets.push({
  file: "health-hydration.html",
  meta: { id: "health-hydration", title: "Hydration", blurb: "Liquid circle fill meter", ref: "60b571…" },
  html: shell({
    id: "health-hydration",
    title: "Hydration",
    style: `
    .hy { width: min(240px, 86vw); background: #fff; border-radius: 24px; padding: 20px; box-shadow: var(--shadow-sm); }
    .hy-top { display: flex; justify-content: space-between; margin-bottom: 12px; }
    .hy-title { font-weight: 700; }
    .hy-sub { color: var(--muted); font-size: 12px; }
    .hy-ico { width: 36px; height: 36px; border-radius: 50%; background: #3b82f6; color: #fff; display: grid; place-items: center; }
    .vessel {
      width: 110px; height: 110px; margin: 8px auto 14px; border-radius: 50%;
      border: 6px solid #dbeafe; position: relative; overflow: hidden; background: #eff6ff;
    }
    .water {
      position: absolute; left: -20%; right: -20%; bottom: 0; height: 0%;
      background: linear-gradient(180deg, #60a5fa, #2563eb); border-radius: 40% 40% 0 0;
    }
    .hy-val { text-align: center; font-size: 22px; font-weight: 700; }
    .hy-val span { font-size: 13px; color: var(--muted); font-weight: 500; }`,
    body: `
      <div class="hy">
        <div class="hy-top mw-a"><div><div class="hy-title">Hydration</div><div class="hy-sub">1 hr ago</div></div><div class="hy-ico">💧</div></div>
        <div class="vessel mw-b"><div class="water" id="water"></div></div>
        <div class="hy-val mw-c"><span id="ml">0</span><span> / 2000 ml</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("health-hydration"), (gsap, tl, root, { countUp }) => {
      const ml = countUp(root.querySelector("#ml"), 250);
      tl.from(root.querySelector(".hy"), { y: 20, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(root.querySelector("#water"), { height: "18%", duration: 1, ease: "power2.out" }, 0.2)
        .to(ml.proxy, { v: 250, duration: 0.9, ease: "power2.out", onUpdate: ml.apply }, 0.2)
        .to(root.querySelector("#water"), { borderRadius: "45% 40% 0 0", yoyo: true, repeat: 3, duration: 0.4, ease: "sine.inOut" }, 1)
        .to({}, { duration: 1 });
    });`,
  }),
});

// ── 24. upload-progress ────────────────────────────────────────
widgets.push({
  file: "upload-progress.html",
  meta: { id: "upload-progress", title: "Upload Progress", blurb: "Dark uploading status bar", ref: "9c41fc…" },
  html: shell({
    id: "upload-progress",
    title: "Upload Progress",
    theme: "lavender",
    style: `
    .up {
      width: min(360px, 92vw); background: #111114; color: #fff; border-radius: 22px; padding: 18px 20px;
      box-shadow: var(--shadow);
    }
    .up-row { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
    .cloud { width: 36px; height: 36px; border-radius: 50%; border: 1px solid rgba(255,255,255,.2); display: grid; place-items: center; }
    .up-main { flex: 1; }
    .up-label { font-size: 14px; font-weight: 600; margin-bottom: 6px; }
    .bar { height: 4px; background: rgba(255,255,255,.12); border-radius: 999px; overflow: hidden; }
    .bar > i { display: block; height: 100%; width: 0; background: var(--green); border-radius: inherit; }
    .pause { opacity: .7; }
    .hint { color: rgba(255,255,255,.55); font-size: 12px; }`,
    body: `
      <div class="up">
        <div class="up-row mw-a">
          <div class="cloud">☁</div>
          <div class="up-main">
            <div class="up-label"><span id="pct">0</span>% Uploading...</div>
            <div class="bar"><i id="fill"></i></div>
          </div>
          <div class="pause">⏸</div>
        </div>
        <div class="hint mw-b">Your file is almost finished</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("upload-progress"), (gsap, tl, root, { countUp }) => {
      const pct = countUp(root.querySelector("#pct"), 75);
      tl.from(root.querySelector(".up"), { y: 18, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(root.querySelector("#fill"), { width: "75%", duration: 1.1, ease: "power2.out" }, 0.15)
        .to(pct.proxy, { v: 75, duration: 1.1, ease: "power2.out", onUpdate: pct.apply }, 0.15)
        .from(root.querySelector(".mw-b"), { opacity: 0, duration: 0.3 }, 0.5)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

// ── 25. earnings-chart ─────────────────────────────────────────
widgets.push({
  file: "earnings-chart.html",
  meta: { id: "earnings-chart", title: "Earnings Chart", blurb: "Weekly earnings with line draw", ref: "9c41fc…" },
  html: shell({
    id: "earnings-chart",
    title: "Earnings Chart",
    theme: "lavender",
    style: `
    .ec { width: min(300px, 90vw); background: #fff; border-radius: 24px; padding: 22px; box-shadow: var(--shadow); }
    .ec-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 6px; }
    .ec-amt { font-size: 32px; font-weight: 700; letter-spacing: -0.03em; }
    .ec-delta { color: var(--green-deep); font-size: 12px; font-weight: 600; margin-top: 4px; }
    .ec-dd { font-size: 12px; color: var(--muted); border: 1px solid var(--line); border-radius: 999px; padding: 6px 10px; }
    .ec-chart { height: 90px; margin: 14px 0 8px; }
    .ec-chart svg { width: 100%; height: 100%; }
    .ec-axis { display: flex; justify-content: space-between; color: var(--muted); font-size: 11px; }`,
    body: `
      <div class="ec">
        <div class="ec-top mw-a">
          <div><div class="ec-amt" id="amt">$0</div><div class="ec-delta">+12% compared to last week</div></div>
          <div class="ec-dd">Weekly ▾</div>
        </div>
        <div class="ec-chart mw-b">
          <svg viewBox="0 0 260 90" fill="none">
            <path id="line" d="M8 70 C40 66, 55 40, 80 48 S130 78, 160 42 210 20, 252 28" stroke="#34d399" stroke-width="3" stroke-linecap="round"/>
            <path d="M8 70 C40 66, 55 40, 80 48 S130 78, 160 42 210 20, 252 28 V90 H8Z" fill="url(#eg)" opacity=".3"/>
            <defs><linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#34d399"/><stop offset="100%" stop-color="transparent"/></linearGradient></defs>
          </svg>
        </div>
        <div class="ec-axis mw-c"><span>22</span><span>23</span><span>24</span><span>25</span><span>26</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("earnings-chart"), (gsap, tl, root, { countUp }) => {
      const line = root.querySelector("#line");
      const len = line.getTotalLength();
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
      const amt = countUp(root.querySelector("#amt"), 145.32, { prefix: "$", decimals: 2 });
      tl.from(root.querySelector(".ec"), { y: 20, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(amt.proxy, { v: 145.32, duration: 1, ease: "power2.out", onUpdate: amt.apply }, 0.1)
        .to(line, { strokeDashoffset: 0, duration: 1.1, ease: "power2.out" }, 0.2)
        .from(root.querySelector(".mw-c"), { opacity: 0, duration: 0.3 }, 0.5)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

// ── 26. metric-pill ────────────────────────────────────────────
widgets.push({
  file: "metric-pill.html",
  meta: { id: "metric-pill", title: "Metric Pill", blurb: "Glass ring metric toast", ref: "46d0e0…" },
  html: shell({
    id: "metric-pill",
    title: "Metric Pill",
    theme: "dark",
    style: `
    .mp {
      display: flex; align-items: center; gap: 14px; width: min(280px, 90vw);
      padding: 14px 20px 14px 14px; border-radius: 999px;
      background: rgba(30,30,38,.85); border: 1px solid rgba(255,255,255,.08);
      box-shadow: 0 0 28px rgba(52,211,153,.35); color: #fff; backdrop-filter: blur(10px);
    }
    .ring { width: 48px; height: 48px; }
    .ring svg { width: 100%; height: 100%; transform: rotate(-90deg); }
    .mp strong { display: block; font-size: 22px; }
    .mp span { display: block; font-size: 12px; color: rgba(255,255,255,.55); margin-top: 2px; }`,
    body: `
      <div class="mp">
        <div class="ring mw-a">
          <svg viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="18" fill="none" stroke="rgba(255,255,255,.12)" stroke-width="4"/>
            <circle id="prog" cx="24" cy="24" r="18" fill="none" stroke="#34d399" stroke-width="4" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="mw-b"><strong id="val">0%</strong><span>Sales by Day</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("metric-pill"), (gsap, tl, root, { countUp }) => {
      const circ = 2 * Math.PI * 18;
      gsap.set("#prog", { strokeDasharray: circ, strokeDashoffset: circ });
      const val = countUp(root.querySelector("#val"), 67, { suffix: "%" });
      tl.from(root.querySelector(".mp"), { x: -24, opacity: 0, duration: 0.5, ease: "power3.out" })
        .to("#prog", { strokeDashoffset: circ * 0.33, duration: 1, ease: "power2.out" }, 0.15)
        .to(val.proxy, { v: 67, duration: 1, ease: "power2.out", onUpdate: val.apply }, 0.15)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

// ── 27. calendar-month ─────────────────────────────────────────
widgets.push({
  file: "calendar-month.html",
  meta: { id: "calendar-month", title: "Calendar Month", blurb: "Month grid with selected day", ref: "9c41fc…" },
  html: shell({
    id: "calendar-month",
    title: "Calendar Month",
    theme: "lavender",
    style: `
    .cal { width: min(280px, 90vw); background: #fff; border-radius: 24px; padding: 20px; box-shadow: var(--shadow); }
    .cal-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; font-weight: 700; }
    .nav { color: var(--muted); }
    .dow, .days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 6px; text-align: center; }
    .dow { color: var(--muted); font-size: 11px; margin-bottom: 8px; }
    .days span {
      aspect-ratio: 1; display: grid; place-items: center; font-size: 13px; border-radius: 50%;
    }
    .days .sel { background: #12121a; color: #fff; font-weight: 700; }
    .days .mute { color: var(--muted-2); }`,
    body: `
      <div class="cal">
        <div class="cal-head mw-a"><span class="nav">‹</span><span>June 2020</span><span class="nav">›</span></div>
        <div class="dow mw-b"><span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span></div>
        <div class="days mw-c">
          <span class="mute">31</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span>
          <span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span>
          <span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span class="sel">19</span><span>20</span>
          <span>21</span><span>22</span><span>23</span><span>24</span><span>25</span><span>26</span><span>27</span>
          <span>28</span><span>29</span><span>30</span><span class="mute">1</span><span class="mute">2</span><span class="mute">3</span><span class="mute">4</span>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("calendar-month"), (gsap, tl, root) => {
      tl.from(root.querySelector(".cal"), { y: 18, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from(root.querySelector(".mw-a"), { opacity: 0, duration: 0.3 }, 0.1)
        .from(root.querySelectorAll(".days span"), { scale: 0.6, opacity: 0, stagger: 0.012, duration: 0.25, ease: "power2.out" }, 0.2)
        .from(root.querySelector(".sel"), { scale: 0.5, duration: 0.35, ease: "back.out(2)" }, 0.55)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

// Write files + index
const catalog = [];
for (const w of widgets) {
  writeFileSync(join(COMP, w.file), w.html);
  catalog.push({ ...w.meta, file: `components/${w.file}` });
  console.log("wrote", w.file);
}

const index = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>widgets-set-1 · Motion Widgets</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="shared/tokens.css" />
  <link rel="stylesheet" href="shared/base.css" />
</head>
<body class="gallery-body">
  <main class="gallery">
    <h1>widgets-set-1</h1>
    <p class="lede">Reusable HTML motion widgets extracted from the set-1 reference boards. Each component is self-contained, GSAP-driven, and exposes <code>window.__timelines[id]</code> for later HyperFrames composition.</p>
    <div class="gallery-grid">
${catalog
  .map(
    (c) => `      <a class="gallery-card" href="${c.file}">
        <strong>${c.title}</strong>
        <span>${c.blurb}</span>
        <code>${c.id}</code>
      </a>`
  )
  .join("\n")}
    </div>
  </main>
</body>
</html>
`;

writeFileSync(join(__dir, "index.html"), index);
writeFileSync(join(__dir, "catalog.json"), JSON.stringify({ set: "widgets-set-1", widgets: catalog }, null, 2) + "\n");

const readme = `# widgets-set-1 — Motion Widgets

Self-contained HTML motion widgets derived from the reference boards in \`widgets/widgets-set-1/*.webp\`.

## Open

\`\`\`bash
open widgets/widgets-set-1/widgets/index.html
\`\`\`

Or open any file under \`components/\`.

## Contract (for later HyperFrames use)

- Root: \`.widget\` with \`data-widget-id\` / \`id\`
- Timeline: paused GSAP on \`window.__timelines[<id>]\` via \`shared/motion.js\`
- Standalone preview autoplays + loops; add \`?seek=1\` to hold at \`t=0\`
- Tokens: \`shared/tokens.css\` — restyle without rewriting motion

## Regenerating

\`\`\`bash
node widgets/widgets-set-1/widgets/_generate.mjs
\`\`\`

## Catalog

${catalog.map((c) => `- **${c.title}** (\`${c.id}\`) — ${c.blurb} · ref ${c.ref}`).join("\n")}
`;

writeFileSync(join(__dir, "README.md"), readme);
console.log(`\n${catalog.length} widgets + index + README`);
