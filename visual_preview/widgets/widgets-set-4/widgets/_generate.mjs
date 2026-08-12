#!/usr/bin/env node
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dir = dirname(fileURLToPath(import.meta.url));
const COMP = join(__dir, "components");
mkdirSync(COMP, { recursive: true });

function shell({ id, title, theme = "", body, style, script }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title} · widgets-set-4</title>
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
    <div class="widget" id="${id}" data-widget-id="${id}" data-ref-set="widgets-set-4">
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

widgets.push({
  file: "sales-chart.html",
  meta: { id: "sales-chart", title: "Sales Chart", blurb: "Weekly sales dual-line comparison", ref: "06eab3…" },
  html: shell({
    id: "sales-chart",
    title: "Sales Chart",
    style: `
    .sc { width: min(480px, 96vw); background: #fff; border-radius: 18px; padding: 20px; box-shadow: var(--shadow); }
    .top { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; }
    .badge { height: 22px; padding: 0 8px; border-radius: 999px; background: var(--green-soft); color: var(--green); font-size: 11px; font-weight: 700; display: grid; place-items: center; }
    .tabs { margin-left: auto; display: flex; background: #f3f4f6; border-radius: 999px; padding: 3px; }
    .tabs button { height: 28px; padding: 0 12px; border-radius: 999px; font-size: 12px; color: var(--muted); font-weight: 600; }
    .tabs .on { background: #fff; color: var(--ink); box-shadow: var(--shadow-sm); }
    .vals { display: flex; gap: 28px; margin-bottom: 12px; }
    .vals strong { display: block; font-size: 26px; }
    .vals .g { color: var(--green); }
    .vals span { font-size: 12px; color: var(--muted); }
    .chart { height: 140px; }
    .chart svg { width: 100%; height: 100%; }
    .axis { display: flex; justify-content: space-between; font-size: 11px; color: var(--muted); margin-top: 4px; }`,
    body: `
      <div class="sc">
        <div class="top mw-a"><strong>Sales</strong><span class="badge">+ 19.6%</span>
          <div class="tabs"><button class="on">Weekly</button><button>Monthly</button><button>Quaterly</button></div>
        </div>
        <div class="vals mw-b">
          <div><strong class="g" id="a">$0</strong><span>Sep 5 – Sep 12, 2020</span></div>
          <div><strong id="b">$0</strong><span>Aug 28 – Sep 4, 2020 ▾</span></div>
        </div>
        <div class="chart mw-c">
          <svg viewBox="0 0 420 140" fill="none">
            <path id="cmp" d="M10 90 C50 80, 80 100, 120 70 S180 40, 220 60 280 100, 320 50 380 40, 410 55" stroke="#9fd9d0" stroke-width="2"/>
            <path id="cur" d="M10 100 C45 95, 75 60, 115 75 S175 110, 215 45 275 30, 315 70 370 90, 410 35" stroke="var(--green)" stroke-width="3" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="axis"><span>SEP 5</span><span>SEP 12</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("sales-chart"), (gsap, tl, root, { countUp }) => {
      ["#cmp","#cur"].forEach((sel) => { const p = root.querySelector(sel); const len = p.getTotalLength(); gsap.set(p, { strokeDasharray: len, strokeDashoffset: len }); });
      const a = countUp(root.querySelector("#a"), 24542, { prefix: "$", decimals: 0 });
      const b = countUp(root.querySelector("#b"), 20121.5, { prefix: "$", decimals: 2 });
      // format with comma via custom
      const fmt = (n, d=0) => "$" + n.toLocaleString(undefined,{minimumFractionDigits:d,maximumFractionDigits:d});
      a.apply = () => { root.querySelector("#a").textContent = fmt(a.proxy.v, 2); };
      b.apply = () => { root.querySelector("#b").textContent = fmt(b.proxy.v, 2); };
      tl.from(root.querySelector(".sc"), { y: 18, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(a.proxy, { v: 24542, duration: 1, ease: "power2.out", onUpdate: a.apply }, 0.15)
        .to(b.proxy, { v: 20121.5, duration: 1, ease: "power2.out", onUpdate: b.apply }, 0.2)
        .to("#cmp", { strokeDashoffset: 0, duration: 1.1, ease: "power2.out" }, 0.25)
        .to("#cur", { strokeDashoffset: 0, duration: 1.2, ease: "power2.out" }, 0.35)
        .to({}, { duration: 1.1 });
    });`,
  }),
});

widgets.push({
  file: "refunds-bar.html",
  meta: { id: "refunds-bar", title: "Refunds Bar", blurb: "Stacked refund status bar + legend", ref: "06eab3…" },
  html: shell({
    id: "refunds-bar",
    title: "Refunds Bar",
    style: `
    .rf { width: min(300px, 90vw); background: #fff; border-radius: 18px; padding: 18px; box-shadow: var(--shadow); }
    .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }
    .tabs { display: flex; gap: 4px; font-size: 11px; color: var(--muted); }
    .tabs .on { color: var(--ink); font-weight: 700; }
    .num { font-size: 36px; font-weight: 800; letter-spacing: -0.03em; }
    .sub { color: var(--muted); font-size: 13px; margin-bottom: 16px; }
    .bar { display: flex; height: 14px; gap: 3px; border-radius: 999px; overflow: hidden; margin-bottom: 14px; }
    .bar i { display: block; height: 100%; border-radius: 999px; transform-origin: left center; }
    .leg { display: flex; flex-wrap: wrap; gap: 10px 14px; font-size: 11px; color: var(--muted); }
    .leg span::before { content: ""; display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 6px; vertical-align: middle; }`,
    body: `
      <div class="rf">
        <div class="top mw-a"><strong>Refunds</strong><div class="tabs"><span class="on">Weekly</span><span>Monthly</span><span>Quaterly</span></div></div>
        <div class="num mw-b" id="n">0</div>
        <div class="sub mw-b">Quarter 1, 2020 ▾</div>
        <div class="bar mw-c">
          <i style="width:28%;background:#d8d8e0"></i>
          <i style="width:32%;background:var(--blue)"></i>
          <i style="width:25%;background:var(--cyan)"></i>
          <i style="width:15%;background:var(--orange)"></i>
        </div>
        <div class="leg mw-d">
          <span style="--c:#d8d8e0"><i style="display:none"></i>Unresponded</span>
          <span>Under review</span><span>Refunded</span><span>Declined</span>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("refunds-bar"), (gsap, tl, root, { countUp }) => {
      gsap.set(root.querySelectorAll(".bar i"), { scaleX: 0 });
      const n = countUp(root.querySelector("#n"), 15);
      tl.from(root.querySelector(".rf"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(n.proxy, { v: 15, duration: 0.8, ease: "power2.out", onUpdate: n.apply }, 0.1)
        .to(root.querySelectorAll(".bar i"), { scaleX: 1, stagger: 0.1, duration: 0.5, ease: "power2.out" }, 0.25)
        .from(root.querySelector(".mw-d"), { opacity: 0, duration: 0.3 }, 0.55)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "recent-sales.html",
  meta: { id: "recent-sales", title: "Recent Sales", blurb: "Online/Store sales list", ref: "06eab3…" },
  html: shell({
    id: "recent-sales",
    title: "Recent Sales",
    style: `
    .rs { width: min(320px, 92vw); background: #fff; border-radius: 18px; padding: 18px; box-shadow: var(--shadow); }
    h3 { margin-bottom: 12px; }
    .row { display: flex; align-items: center; gap: 8px; padding: 10px 0; border-top: 1px solid var(--line); font-size: 13px; }
    .row:first-of-type { border-top: 0; }
    .row strong { flex: 1; }
    .pill { height: 22px; padding: 0 8px; border-radius: 999px; font-size: 11px; font-weight: 600; display: inline-flex; align-items: center; gap: 4px; }
    .on { background: #dff7f8; color: #0a7a82; }
    .st { background: #f0f0f4; color: var(--muted); }
    .id { color: var(--muted-2); font-size: 11px; }
    .amt { font-weight: 700; margin-left: auto; }`,
    body: `
      <div class="rs">
        <h3 class="mw-a">Recent sales</h3>
        ${[
          ["Emily Weissman","on","#O2412902","$250.00"],
          ["Susan LeGrandeur","st","#O2412881","$89.00"],
          ["Marcus Chen","on","#O2412870","$420.00"],
          ["Priya Nair","st","#O2412855","$65.50"],
          ["Jon Hale","on","#O2412840","$199.00"],
        ].map(([n,t,id,a],i)=>`<div class="row mw-r"><strong>${n}</strong><span class="pill ${t}">${t==="on"?"Online":"🏪 Store"}</span><span class="id">${id}</span><span class="amt">${a}</span></div>`).join("")}
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("recent-sales"), (gsap, tl, root) => {
      tl.from(root.querySelector(".rs"), { y: 16, opacity: 0, duration: 0.4, ease: "power3.out" })
        .from(root.querySelectorAll(".row"), { x: -12, opacity: 0, stagger: 0.08, duration: 0.35 }, 0.1)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "agenda-card.html",
  meta: { id: "agenda-card", title: "Agenda Card", blurb: "May 20 day agenda with event bars", ref: "0f6b90…" },
  html: shell({
    id: "agenda-card",
    title: "Agenda Card",
    style: `
    .ag { width: min(260px, 88vw); background: #fff; border-radius: 28px; padding: 22px; box-shadow: var(--shadow); }
    .head { display: flex; justify-content: space-between; margin-bottom: 18px; }
    .mon { color: var(--muted); font-size: 13px; letter-spacing: .08em; }
    .day { font-size: 42px; font-weight: 800; letter-spacing: -0.03em; color: var(--ink); }
    .ico { color: var(--muted); font-size: 18px; }
    .ev { border-radius: 12px; padding: 12px 14px; color: #fff; margin-bottom: 8px; font-weight: 600; font-size: 14px; }
    .ev small { display: block; font-weight: 500; font-size: 11px; opacity: .85; margin-top: 2px; }
    .e1 { background: #788c68; } .e2 { background: #003333; } .e3 { background: #f0f0f0; min-height: 36px; } .e4 { background: #d87d4a; }`,
    body: `
      <div class="ag">
        <div class="head mw-a"><div><div class="mon">MAY</div><div class="day">20</div></div><div class="ico">▦</div></div>
        <div class="ev e1 mw-b">Daily Standup<small>10:00–10:15 AM</small></div>
        <div class="ev e2 mw-c">Dinner</div>
        <div class="ev e3 mw-d"></div>
        <div class="ev e4 mw-e">Meeting with Atiqur Rahman</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("agenda-card"), (gsap, tl, root) => {
      tl.from(root.querySelector(".ag"), { y: 20, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from(root.querySelectorAll(".ev"), { y: 18, opacity: 0, stagger: 0.1, duration: 0.4, ease: "power2.out" }, 0.15)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "comparison-progress.html",
  meta: { id: "comparison-progress", title: "Comparison Progress", blurb: "Actual vs ideal glowing line chart", ref: "1ac9e3…" },
  html: shell({
    id: "comparison-progress",
    title: "Comparison Progress",
    style: `
    .cp { width: min(480px, 96vw); background: #fff; border-radius: 28px; padding: 22px; box-shadow: var(--shadow); }
    .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; color: var(--muted); font-size: 13px; }
    .leg { display: flex; gap: 18px; color: var(--ink); font-weight: 700; font-size: 13px; }
    .leg i { display: inline-block; width: 18px; height: 3px; margin-right: 6px; vertical-align: middle; border-radius: 2px; }
    .leg .a { background: var(--pink); box-shadow: 0 0 8px var(--pink-glow); }
    .leg .i { background: #bbb; background-image: repeating-linear-gradient(90deg,#bbb 0 4px,transparent 4px 8px); }
    .chart { height: 180px; }
    .chart svg { width: 100%; height: 100%; overflow: visible; }
    .axis { display: flex; justify-content: space-between; font-size: 10px; color: var(--muted-2); margin-top: 8px; letter-spacing: .04em; }`,
    body: `
      <div class="cp">
        <div class="top mw-a"><span>Comparison</span>
          <div class="leg"><span><i class="a"></i>Actual Progress</span><span><i class="i"></i>Ideal Progress</span></div>
        </div>
        <div class="chart mw-b">
          <svg viewBox="0 0 440 180" fill="none">
            <path id="ideal" d="M20 160 L420 20" stroke="#c8c8d0" stroke-width="2" stroke-dasharray="6 6"/>
            <path id="actual" d="M20 155 C60 150, 90 130, 120 125 S180 100, 210 90 270 70, 300 55 360 35, 420 18" stroke="var(--pink)" stroke-width="3.5" stroke-linecap="round" filter="url(#glow)"/>
            <defs><filter id="glow"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>
          </svg>
        </div>
        <div class="axis"><span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span><span>JUL</span><span>AUG</span><span>SEP</span><span>OCT</span><span>NOV</span><span>DEC</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("comparison-progress"), (gsap, tl, root) => {
      const ideal = root.querySelector("#ideal");
      const actual = root.querySelector("#actual");
      const li = ideal.getTotalLength(), la = actual.getTotalLength();
      gsap.set(ideal, { strokeDasharray: "6 6", strokeDashoffset: li });
      gsap.set(actual, { strokeDasharray: la, strokeDashoffset: la });
      tl.from(root.querySelector(".cp"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(ideal, { strokeDashoffset: 0, duration: 1, ease: "power2.out" }, 0.2)
        .to(actual, { strokeDashoffset: 0, duration: 1.3, ease: "power2.out" }, 0.35)
        .to({}, { duration: 1.1 });
    });`,
  }),
});

widgets.push({
  file: "glass-clock.html",
  meta: { id: "glass-clock", title: "Glass Clock", blurb: "Analog + digital Wednesday clock", ref: "212ca6…" },
  html: shell({
    id: "glass-clock",
    title: "Glass Clock",
    theme: "glass",
    style: `
    .gc { width: min(240px, 86vw); aspect-ratio: 1; border-radius: 32px; padding: 20px; position: relative;
      background: radial-gradient(circle at 30% 20%, rgba(255,255,255,.9), rgba(160,200,255,.45)); box-shadow: var(--shadow); backdrop-filter: blur(12px); }
    .dig { position: absolute; top: 18px; right: 22px; text-align: right; font-weight: 800; line-height: 1; }
    .dig .h { font-size: 36px; } .dig .m { font-size: 28px; font-weight: 500; color: #3a5a8a; }
    .face { width: 140px; height: 140px; margin: 36px auto 10px; border-radius: 50%; position: relative; }
    .face::before { content: ""; position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(from 0deg, transparent 0 2deg, #9ab 2deg 3deg, transparent 3deg); opacity: .35; }
    .hand { position: absolute; left: 50%; bottom: 50%; transform-origin: bottom center; border-radius: 999px; background: #3a6fd4; }
    .hour { width: 4px; height: 40px; margin-left: -2px; }
    .min { width: 3px; height: 55px; margin-left: -1.5px; background: #6aa0ff; }
    .day { text-align: center; font-size: 11px; letter-spacing: .12em; font-weight: 700; color: #3a5a8a; }`,
    body: `
      <div class="gc">
        <div class="dig mw-a"><div class="h">08</div><div class="m">54</div></div>
        <div class="face mw-b"><div class="hand hour" id="h"></div><div class="hand min" id="m"></div></div>
        <div class="day mw-c">WEDNESDAY</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("glass-clock"), (gsap, tl, root) => {
      gsap.set("#h", { rotate: -90 }); gsap.set("#m", { rotate: -90 });
      tl.from(root.querySelector(".gc"), { scale: 0.9, opacity: 0, duration: 0.5, ease: "back.out(1.5)" })
        .to("#h", { rotate: 150, duration: 1, ease: "power2.out" }, 0.2)
        .to("#m", { rotate: 234, duration: 1.1, ease: "power2.out" }, 0.2)
        .from(root.querySelector(".mw-c"), { opacity: 0, duration: 0.3 }, 0.5)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "glass-stock.html",
  meta: { id: "glass-stock", title: "Glass Stock", blurb: "Tesla up / Apple down twin cards", ref: "212ca6…" },
  html: shell({
    id: "glass-stock",
    title: "Glass Stock",
    theme: "glass",
    style: `
    .gs { display: flex; gap: 14px; width: min(420px, 96vw); }
    .card { flex: 1; border-radius: 28px; padding: 18px; box-shadow: var(--shadow); min-height: 200px; display: flex; flex-direction: column; }
    .up { background: linear-gradient(160deg, rgba(255,255,255,.85), rgba(180,240,200,.55)); }
    .dn { background: linear-gradient(160deg, rgba(255,255,255,.85), rgba(255,180,190,.5)); }
    .sym { font-size: 13px; font-weight: 800; margin-bottom: 4px; }
    .chg { font-size: 13px; font-weight: 700; }
    .up .chg { color: var(--green); } .dn .chg { color: #e11; }
    .chart { flex: 1; margin: 12px 0; }
    .chart svg { width: 100%; height: 70px; }
    .price { font-size: 22px; font-weight: 800; letter-spacing: -0.02em; }`,
    body: `
      <div class="gs">
        <div class="card up mw-a">
          <div class="sym">TESLA, INC.</div><div class="chg">↑ +2.5%</div>
          <div class="chart"><svg viewBox="0 0 160 70" fill="none"><path id="u" d="M4 50 C30 48, 40 30, 60 35 S95 55, 120 20 145 15, 156 25" stroke="#1f8a4c" stroke-width="2"/><path d="M4 50 C30 48, 40 30, 60 35 S95 55, 120 20 145 15, 156 25 V70 H4Z" fill="rgba(31,138,76,.2)"/></svg></div>
          <div class="price" id="tp">$0</div>
        </div>
        <div class="card dn mw-b">
          <div class="sym">APPLE, INC.</div><div class="chg">↓ -3.2%</div>
          <div class="chart"><svg viewBox="0 0 160 70" fill="none"><path id="d" d="M4 20 C30 25, 45 15, 70 30 S110 55, 130 50 148 60, 156 55" stroke="#e11" stroke-width="2"/><path d="M4 20 C30 25, 45 15, 70 30 S110 55, 130 50 148 60, 156 55 V70 H4Z" fill="rgba(238,17,17,.15)"/></svg></div>
          <div class="price" id="ap">$0</div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("glass-stock"), (gsap, tl, root, { countUp }) => {
      ["#u","#d"].forEach((s) => { const p = root.querySelector(s); const len = p.getTotalLength(); gsap.set(p, { strokeDasharray: len, strokeDashoffset: len }); });
      const tp = countUp(root.querySelector("#tp"), 16392.01, { prefix: "$", decimals: 2 });
      const ap = countUp(root.querySelector("#ap"), 17541.32, { prefix: "$", decimals: 2 });
      tl.from(root.querySelectorAll(".card"), { y: 20, opacity: 0, stagger: 0.12, duration: 0.5, ease: "power3.out" })
        .to("#u", { strokeDashoffset: 0, duration: 1, ease: "power2.out" }, 0.2)
        .to("#d", { strokeDashoffset: 0, duration: 1, ease: "power2.out" }, 0.3)
        .to(tp.proxy, { v: 16392.01, duration: 1, ease: "power2.out", onUpdate: tp.apply }, 0.2)
        .to(ap.proxy, { v: 17541.32, duration: 1, ease: "power2.out", onUpdate: ap.apply }, 0.3)
        .to({}, { duration: 1.1 });
    });`,
  }),
});

widgets.push({
  file: "glass-weather.html",
  meta: { id: "glass-weather", title: "Glass Weather", blurb: "Vancouver big temperature", ref: "212ca6…" },
  html: shell({
    id: "glass-weather",
    title: "Glass Weather",
    theme: "glass",
    style: `
    .gw { width: min(240px, 86vw); aspect-ratio: 1; border-radius: 32px; padding: 22px; box-shadow: var(--shadow);
      background: linear-gradient(160deg, rgba(255,255,255,.9), rgba(140,190,255,.55)); position: relative; overflow: hidden; }
    .waves { position: absolute; left: -20%; top: 20%; width: 70%; height: 60%; opacity: .35;
      background: repeating-radial-gradient(circle at 0 50%, transparent 0 12px, #fff 12px 14px); }
    .loc { position: relative; text-align: right; font-weight: 800; }
    .loc span { display: block; font-weight: 500; font-size: 12px; color: #3a5a8a; }
    .temp { position: relative; font-size: 72px; font-weight: 800; letter-spacing: -0.04em; margin-top: 40px; }`,
    body: `
      <div class="gw">
        <div class="waves"></div>
        <div class="loc mw-a">VANCOUVER<span>CANADA</span></div>
        <div class="temp mw-b"><span id="t">0</span>°</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("glass-weather"), (gsap, tl, root, { countUp }) => {
      const t = countUp(root.querySelector("#t"), -8, { from: 0 });
      // allow negative
      t.apply = () => { root.querySelector("#t").textContent = Math.round(t.proxy.v); };
      tl.from(root.querySelector(".gw"), { scale: 0.9, opacity: 0, duration: 0.5, ease: "back.out(1.4)" })
        .to(t.proxy, { v: -8, duration: 1, ease: "power2.out", onUpdate: t.apply }, 0.2)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "glass-notes.html",
  meta: { id: "glass-notes", title: "Glass Notes", blurb: "Sticky notes corkboard card", ref: "212ca6…" },
  html: shell({
    id: "glass-notes",
    title: "Glass Notes",
    theme: "glass",
    style: `
    .gn { width: min(360px, 94vw); border-radius: 28px; padding: 18px 20px; box-shadow: var(--shadow);
      background: linear-gradient(160deg, rgba(255,255,255,.9), rgba(255,210,140,.5)); }
    .top { display: flex; gap: 10px; align-items: baseline; margin-bottom: 14px; }
    .top strong { font-size: 16px; letter-spacing: .06em; }
    .top span { font-size: 12px; color: var(--muted); }
    .board { display: flex; gap: 10px; min-height: 120px; }
    .note { flex: 1; background: #fffef5; border-radius: 8px; padding: 14px 12px 12px; box-shadow: var(--shadow-sm); font-size: 13px; position: relative; transform: rotate(var(--r)); }
    .note::before { content: "📎"; position: absolute; top: -6px; left: 50%; transform: translateX(-50%); font-size: 12px; }
    .note small { display: block; color: var(--muted); margin-top: 8px; font-size: 11px; }`,
    body: `
      <div class="gn">
        <div class="top mw-a"><strong>NOTES</strong><span>4 ITEMS</span></div>
        <div class="board">
          <div class="note mw-b" style="--r:-2deg">Go grocery shopping<small>Tomorrow</small></div>
          <div class="note mw-c" style="--r:1.5deg">Find a movie to watch<small>Today</small></div>
          <div class="note mw-d" style="--r:-1deg">Clean the house & car<small>Tomorrow</small></div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("glass-notes"), (gsap, tl, root) => {
      tl.from(root.querySelector(".gn"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from(root.querySelectorAll(".note"), { y: 24, rotate: 8, opacity: 0, stagger: 0.1, duration: 0.45, ease: "back.out(1.4)" }, 0.15)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "glass-music.html",
  meta: { id: "glass-music", title: "Glass Music", blurb: "Paranoya player with scrubber", ref: "a543d3…" },
  html: shell({
    id: "glass-music",
    title: "Glass Music",
    theme: "glass",
    style: `
    .gm { width: min(400px, 94vw); display: flex; gap: 14px; align-items: center; padding: 14px; border-radius: 28px;
      background: linear-gradient(110deg, rgba(255,220,235,.8), rgba(255,255,255,.55)); backdrop-filter: blur(14px);
      border: 1px solid rgba(255,255,255,.5); box-shadow: var(--shadow-float); }
    .art { width: 72px; height: 72px; border-radius: 16px; background: linear-gradient(145deg,#3a6a9a,#e8a0c0); position: relative; flex-shrink: 0; }
    .play { position: absolute; right: -6px; bottom: -6px; width: 30px; height: 30px; border-radius: 50%; background: #fff; color: var(--pink); display: grid; place-items: center; font-size: 12px; box-shadow: var(--shadow-sm); }
    .meta { flex: 1; min-width: 0; }
    .genre { font-size: 11px; letter-spacing: .08em; margin-bottom: 2px; }
    .title { font-size: 20px; font-weight: 800; letter-spacing: .04em; }
    .artist { font-size: 13px; margin-bottom: 10px; }
    .scrub { position: relative; height: 4px; background: rgba(0,0,0,.12); border-radius: 999px; }
    .scrub i { display: block; height: 100%; width: 0; background: var(--pink); border-radius: inherit; }
    .time { position: absolute; top: -22px; right: 0; background: #fff; border-radius: 999px; padding: 2px 8px; font-size: 10px; font-weight: 600; box-shadow: var(--shadow-sm); }`,
    body: `
      <div class="gm">
        <div class="art mw-a"><button class="play">▶</button></div>
        <div class="meta">
          <div class="genre mw-b">♪ HIPHOP</div>
          <div class="title mw-b">PARANOYA</div>
          <div class="artist mw-b">Koorosh</div>
          <div class="scrub mw-c"><i id="fill"></i><span class="time" id="t">0:00 / 3:20</span></div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("glass-music"), (gsap, tl, root) => {
      const t = { s: 0 };
      tl.from(root.querySelector(".gm"), { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelector(".mw-a"), { scale: 0.85, duration: 0.4, ease: "back.out(1.5)" }, 0.1)
        .from(root.querySelectorAll(".mw-b"), { y: 8, opacity: 0, stagger: 0.06, duration: 0.3 }, 0.2)
        .to("#fill", { width: "68%", duration: 1.4, ease: "none" }, 0.3)
        .to(t, { s: 135, duration: 1.4, ease: "none", onUpdate: () => {
          const s = Math.round(t.s); root.querySelector("#t").textContent = Math.floor(s/60)+":"+String(s%60).padStart(2,"0")+" / 3:20";
        }}, 0.3)
        .to({}, { duration: 0.9 });
    });`,
  }),
});

widgets.push({
  file: "radar-scanners.html",
  meta: { id: "radar-scanners", title: "Radar Scanners", blurb: "Cross-scanners spider chart + tooltip", ref: "2af86f…" },
  html: shell({
    id: "radar-scanners",
    title: "Radar Scanners",
    style: `
    .rd { width: min(520px, 96vw); background: #fff; border-radius: 20px; padding: 28px; box-shadow: var(--shadow); position: relative; }
    h2 { font-size: 22px; margin-bottom: 8px; }
    .desc { color: var(--muted); font-size: 14px; line-height: 1.45; max-width: 46ch; margin-bottom: 18px; }
    .chart { position: relative; height: 280px; }
    .chart svg { width: 100%; height: 100%; }
    .tip { position: absolute; right: 8%; top: 12%; width: 200px; background: #fff; border-radius: 14px; padding: 14px; box-shadow: var(--shadow); font-size: 12px; }
    .tip h4 { font-size: 11px; letter-spacing: .06em; margin-bottom: 10px; color: var(--muted); }
    .tip .row { margin-bottom: 10px; }
    .tip .row strong { display: flex; justify-content: space-between; margin-bottom: 4px; font-size: 12px; }
    .pbar { height: 8px; background: #eee; border-radius: 4px; overflow: hidden; display: flex; gap: 2px; }
    .pbar i { flex: 1; background: #ddd; border-radius: 2px; }
    .pbar i.on { background: #4ade80; }
    .pbar.purple i.on { background: var(--purple); }`,
    body: `
      <div class="rd">
        <h2 class="mw-a">Cross-Scanners Analysis</h2>
        <p class="desc mw-a">Automatically gather data from all your security scanners, providing a comprehensive, unified view of coverage, threats and security gaps.</p>
        <div class="chart mw-b">
          <svg viewBox="0 0 320 280" fill="none">
            <polygon points="160,40 250,95 230,200 90,200 70,95" stroke="#c5d8f5" stroke-width="1.5" stroke-dasharray="4 4" fill="rgba(197,216,245,.15)"/>
            <polygon id="poly" points="160,70 220,110 200,180 110,175 95,115" stroke="#8b5cf6" stroke-width="2.5" fill="rgba(139,92,246,.18)"/>
            <circle cx="160" cy="140" r="6" fill="#3b6fd4"/>
            <circle class="node" cx="160" cy="70" r="5" fill="#8b5cf6"/>
            <circle class="node" cx="220" cy="110" r="5" fill="#8b5cf6"/>
            <text x="150" y="28" font-size="10" fill="#666">SAST</text>
            <text x="252" y="100" font-size="10" fill="#666">SCA</text>
            <text x="220" y="220" font-size="9" fill="#666">CONTAINER</text>
            <text x="40" y="220" font-size="10" fill="#666">SECRETS</text>
            <text x="20" y="100" font-size="10" fill="#666">IAC</text>
            <text x="70" y="40" font-size="10" fill="#666">LEAKS</text>
          </svg>
          <div class="tip mw-c">
            <h4>CYCODE COVERAGE</h4>
            <div class="row"><strong><span>Scanned Repositories</span><span>120 / 120</span></strong><div class="pbar" id="p1">${"<i></i>".repeat(10)}</div></div>
            <div class="row"><strong><span>Pull Request Checks</span><span>80 / 120</span></strong><div class="pbar" id="p2">${"<i></i>".repeat(10)}</div></div>
            <div class="row"><strong><span>Checkmarx</span><span>42 / 120</span></strong><div class="pbar purple" id="p3">${"<i></i>".repeat(10)}</div></div>
          </div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("radar-scanners"), (gsap, tl, root) => {
      gsap.set(root.querySelector(".tip"), { opacity: 0, y: 10, scale: 0.96 });
      gsap.set(root.querySelectorAll(".pbar i"), { background: "#eee" });
      const fill = (id, n) => root.querySelectorAll("#"+id+" i").forEach((el, i) => { if (i < n) el.classList.add("on"); });
      tl.from(root.querySelector(".rd"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from("#poly", { scale: 0.2, transformOrigin: "160px 140px", opacity: 0, duration: 0.8, ease: "power2.out" }, 0.2)
        .from(root.querySelectorAll(".node"), { scale: 0, stagger: 0.08, duration: 0.3, ease: "back.out(2)" }, 0.5)
        .to(root.querySelector(".tip"), { opacity: 1, y: 0, scale: 1, duration: 0.4 }, 0.7)
        .add(() => { fill("p1", 10); fill("p2", 7); fill("p3", 4); })
        .from(root.querySelectorAll(".pbar i.on"), { scaleY: 0, stagger: 0.02, duration: 0.25, transformOrigin: "bottom" }, 0.85)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "fitness-tracker.html",
  meta: { id: "fitness-tracker", title: "Fitness Tracker", blurb: "30-day steps progress + BPM", ref: "2d7d20…" },
  html: shell({
    id: "fitness-tracker",
    title: "Fitness Tracker",
    style: `
    .ft { width: min(360px, 94vw); background: #fff; border-radius: 22px; padding: 18px 20px; box-shadow: var(--shadow); }
    .top { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
    .heart { width: 32px; height: 32px; border-radius: 50%; background: #f0f0f4; display: grid; place-items: center; color: var(--muted); }
    .top h3 { font-size: 16px; line-height: 1.2; }
    .top h3 span { display: block; font-size: 12px; color: var(--muted); font-weight: 500; }
    .time { margin-left: auto; font-size: 12px; font-weight: 600; }
    .bar { height: 18px; background: #f3f3f5; border-radius: 6px; overflow: hidden; margin-bottom: 14px; position: relative; }
    .bar i { display: block; height: 100%; width: 0; background: repeating-linear-gradient(-45deg, #ff5733, #ff5733 6px, #ff6a4a 6px, #ff6a4a 12px); border-radius: 6px; }
    .bar::after { content: ""; position: absolute; top: 0; bottom: 0; left: 60%; width: 3px; background: #fff; }
    .main { display: flex; align-items: baseline; gap: 10px; margin-bottom: 16px; }
    .main strong { font-size: 36px; letter-spacing: -0.03em; }
    .main em { font-style: normal; font-size: 12px; color: var(--muted); }
    .bpm { margin-left: auto; color: #e11; font-weight: 700; font-size: 14px; }
    .foot { display: flex; justify-content: space-between; font-size: 13px; font-weight: 600; color: var(--ink-soft); }
    .foot span { display: flex; align-items: center; gap: 6px; }`,
    body: `
      <div class="ft">
        <div class="top mw-a"><div class="heart">♡</div><h3>Fitness tracker<span>30 Days</span></h3><div class="time">09:11PM</div></div>
        <div class="bar mw-b"><i id="fill"></i></div>
        <div class="main mw-c"><strong id="steps">0</strong><em>00 Steps</em><div class="bpm">〰 72 BPM</div></div>
        <div class="foot mw-d"><span>🏃 16.2 km</span><span>⏱ 911 Min</span><span>🔥 1572 kCal</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("fitness-tracker"), (gsap, tl, root, { countUp }) => {
      const steps = countUp(root.querySelector("#steps"), 2033);
      tl.from(root.querySelector(".ft"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to("#fill", { width: "60%", duration: 1.1, ease: "power2.out" }, 0.15)
        .to(steps.proxy, { v: 2033, duration: 1.1, ease: "power2.out", onUpdate: steps.apply }, 0.15)
        .from(root.querySelector(".mw-d"), { y: 8, opacity: 0, duration: 0.35 }, 0.5)
        .to(root.querySelector(".heart"), { scale: 1.15, yoyo: true, repeat: 3, duration: 0.3 }, 0.7)
        .to({}, { duration: 1.1 });
    });`,
  }),
});

widgets.push({
  file: "quote-stack.html",
  meta: { id: "quote-stack", title: "Quote Stack", blurb: "Stacked Steve Jobs quote card", ref: "388916…" },
  html: shell({
    id: "quote-stack",
    title: "Quote Stack",
    style: `
    .qs { width: min(340px, 92vw); position: relative; padding-bottom: 14px; }
    .layer { position: absolute; left: 10px; right: 10px; height: 12px; background: #fff; border-radius: 20px; box-shadow: var(--shadow-sm); }
    .l1 { bottom: 0; opacity: .5; } .l2 { bottom: 6px; opacity: .75; }
    .card { position: relative; z-index: 2; background: #fff; border-radius: 32px; padding: 24px 28px 28px; box-shadow: var(--shadow); }
    .bub { width: 40px; height: 40px; border-radius: 50%; background: #3b99f7; color: #fff; display: grid; place-items: center; margin-bottom: 18px; }
    .quote { font-size: 18px; font-weight: 700; line-height: 1.35; margin-bottom: 14px; max-width: 22ch; }
    .by { color: var(--muted); font-size: 14px; }
    .dots { position: absolute; right: 18px; top: 50%; transform: translateY(-50%); display: grid; gap: 6px; }
    .dots i { width: 6px; height: 6px; border-radius: 50%; background: #d0d0d8; display: block; }
    .dots i.on { background: #111; }`,
    body: `
      <div class="qs">
        <div class="layer l1"></div><div class="layer l2"></div>
        <div class="card mw-a">
          <div class="bub mw-b">💭</div>
          <div class="quote mw-c">If today were the last day of your life, would you want to do what you are about to do today?</div>
          <div class="by mw-d">— Steve jobs</div>
          <div class="dots"><i class="on"></i><i></i><i></i></div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("quote-stack"), (gsap, tl, root) => {
      tl.from(root.querySelectorAll(".layer"), { y: 10, opacity: 0, stagger: 0.08, duration: 0.35 }, 0)
        .from(root.querySelector(".mw-a"), { y: 24, opacity: 0, duration: 0.5, ease: "power3.out" }, 0.1)
        .from(root.querySelector(".mw-b"), { scale: 0, duration: 0.4, ease: "back.out(2)" }, 0.25)
        .from(root.querySelectorAll(".mw-c, .mw-d"), { y: 10, opacity: 0, stagger: 0.1, duration: 0.4 }, 0.35)
        .to({}, { duration: 1.4 });
    });`,
  }),
});

widgets.push({
  file: "battery-level.html",
  meta: { id: "battery-level", title: "Battery Level", blurb: "Green glass battery status tile", ref: "4c592f…" },
  html: shell({
    id: "battery-level",
    title: "Battery Level",
    style: `
    .bl { width: min(240px, 86vw); aspect-ratio: 1; border-radius: 36px; padding: 24px; position: relative; overflow: hidden;
      background: var(--battery); box-shadow: var(--shadow-float); }
    .tab { position: absolute; top: -8px; left: 18%; right: 18%; height: 28px; border-radius: 16px; background: rgba(255,255,255,.45); backdrop-filter: blur(8px); }
    .bolt { font-size: 28px; margin-top: 8px; }
    .lvl { position: absolute; top: 28px; right: 24px; text-align: right; }
    .lvl label { display: block; font-size: 12px; font-weight: 600; }
    .lvl strong { font-size: 36px; font-weight: 800; letter-spacing: -0.03em; }
    .stat { position: absolute; left: 24px; bottom: 24px; font-size: 13px; font-weight: 600; display: flex; gap: 8px; align-items: center; }`,
    body: `
      <div class="bl">
        <div class="tab"></div>
        <div class="bolt mw-a">⚡</div>
        <div class="lvl mw-b"><label>Battery level</label><strong id="p">0%</strong></div>
        <div class="stat mw-c">🔋 Status is discharged</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("battery-level"), (gsap, tl, root, { countUp }) => {
      const p = countUp(root.querySelector("#p"), 92, { suffix: "%" });
      tl.from(root.querySelector(".bl"), { scale: 0.88, opacity: 0, duration: 0.55, ease: "back.out(1.5)" })
        .to(p.proxy, { v: 92, duration: 1.1, ease: "power2.out", onUpdate: p.apply }, 0.2)
        .from(root.querySelector(".mw-c"), { y: 10, opacity: 0, duration: 0.35 }, 0.5)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "invest-autopilot.html",
  meta: { id: "invest-autopilot", title: "Invest Autopilot", blurb: "Percent slider + Connect now CTA", ref: "939445…" },
  html: shell({
    id: "invest-autopilot",
    title: "Invest Autopilot",
    style: `
    .ia { width: min(300px, 90vw); background: #fff; border-radius: 24px; padding: 22px; box-shadow: var(--shadow); }
    .top { display: flex; justify-content: space-between; margin-bottom: 18px; }
    label { display: block; font-size: 12px; color: var(--muted); margin-bottom: 6px; }
    .field { height: 44px; border: 1px solid var(--line); border-radius: 12px; display: flex; align-items: center; padding: 0 14px; margin-bottom: 16px; font-weight: 600; }
    .field span { margin-left: auto; color: var(--muted); }
    .pct { font-size: 36px; font-weight: 800; margin-bottom: 10px; }
    .slider { position: relative; height: 6px; background: #eee; border-radius: 999px; margin-bottom: 8px; }
    .slider i { display: block; height: 100%; width: 0; background: var(--grad-cta); border-radius: inherit; }
    .knob { position: absolute; top: 50%; left: 0; width: 28px; height: 28px; margin: -14px 0 0 -14px; border-radius: 50%; background: #fff; box-shadow: var(--shadow-sm); display: grid; place-items: center; font-size: 10px; }
    .hint { text-align: right; font-size: 12px; color: var(--muted); margin-bottom: 14px; }
    .check { display: flex; gap: 8px; align-items: center; font-size: 13px; margin-bottom: 18px; }
    .box { width: 16px; height: 16px; border: 1.5px solid #ccc; border-radius: 4px; }
    .cta { width: 100%; height: 48px; border-radius: 999px; background: var(--grad-cta); color: #fff; font-weight: 700; }`,
    body: `
      <div class="ia">
        <div class="top mw-a"><strong>Invest on autopilot</strong><button aria-label="Close">✕</button></div>
        <label class="mw-b">Income type</label>
        <div class="field mw-b">Monthly<span>▾</span></div>
        <label class="mw-c">Add % to balance</label>
        <div class="pct mw-c" id="pct">0%</div>
        <div class="slider mw-c"><i id="fill"></i><div class="knob" id="knob">↔</div></div>
        <div class="hint mw-c">$200</div>
        <div class="check mw-d"><div class="box"></div>Receive email notification</div>
        <button class="cta mw-e">Connect now</button>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("invest-autopilot"), (gsap, tl, root, { countUp }) => {
      const pct = countUp(root.querySelector("#pct"), 16, { suffix: "%" });
      tl.from(root.querySelector(".ia"), { y: 18, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(pct.proxy, { v: 16, duration: 0.9, ease: "power2.out", onUpdate: pct.apply }, 0.2)
        .to("#fill", { width: "45%", duration: 0.9, ease: "power2.out" }, 0.2)
        .to("#knob", { left: "45%", duration: 0.9, ease: "power2.out" }, 0.2)
        .from(root.querySelector(".mw-e"), { y: 10, opacity: 0, duration: 0.4, ease: "back.out(1.4)" }, 0.5)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "expense-card.html",
  meta: { id: "expense-card", title: "Expense Card", blurb: "Virtual card + transaction list", ref: "939445…" },
  html: shell({
    id: "expense-card",
    title: "Expense Card",
    style: `
    .ex { width: min(300px, 90vw); background: #fff; border-radius: 24px; padding: 18px; box-shadow: var(--shadow); }
    .card { border-radius: 18px; padding: 18px; margin-bottom: 14px; background: #f7f7fb;
      box-shadow: inset 0 0 0 1px rgba(139,92,246,.15), 0 0 24px rgba(249,115,22,.15); }
    .card .logo { font-weight: 800; font-size: 18px; margin-bottom: 18px; }
    .card label { font-size: 12px; color: var(--muted); }
    .card strong { display: block; font-size: 28px; letter-spacing: -0.02em; margin: 2px 0 14px; }
    .mc { width: 36px; height: 22px; margin-left: auto; position: relative; }
    .mc::before, .mc::after { content: ""; position: absolute; width: 18px; height: 18px; border-radius: 50%; top: 2px; }
    .mc::before { left: 0; background: #eb001b; } .mc::after { right: 0; background: #f79e1b; opacity: .9; }
    .row { display: flex; align-items: center; gap: 10px; padding: 12px 0; border-top: 1px solid var(--line); font-size: 13px; }
    .ico { width: 32px; height: 32px; border-radius: 50%; background: #f0f0f4; display: grid; place-items: center; font-size: 14px; }
    .row strong { display: block; } .row span { color: var(--muted); font-size: 11px; }
    .neg { margin-left: auto; color: #e11; font-weight: 700; }
    .pos { margin-left: auto; color: var(--green); font-weight: 700; }`,
    body: `
      <div class="ex">
        <div class="card mw-a">
          <div class="logo">M</div>
          <label>Expense</label>
          <strong id="bal">$0</strong>
          <div class="mc"></div>
        </div>
        <div class="row mw-b"><div class="ico">♫</div><div><strong>Spotify</strong><span>Today</span></div><div class="neg">- $12.00</div></div>
        <div class="row mw-c"><div class="ico">a</div><div><strong>Amazon 27</strong><span>Yesterday</span></div><div class="pos">+ $152.00</div></div>
        <div class="row mw-d"><div class="ico">𝕏</div><div><strong>X Premium</strong><span>29 Jun</span></div><div class="neg">- $15.00</div></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("expense-card"), (gsap, tl, root, { countUp }) => {
      const bal = countUp(root.querySelector("#bal"), 11.92, { prefix: "$", decimals: 3 });
      // display as 11.920 style
      bal.apply = () => { root.querySelector("#bal").textContent = "$" + bal.proxy.v.toFixed(3).replace(".", "."); };
      tl.from(root.querySelector(".ex"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(bal.proxy, { v: 11.92, duration: 1, ease: "power2.out", onUpdate: bal.apply }, 0.15)
        .from(root.querySelectorAll(".row"), { x: -12, opacity: 0, stagger: 0.1, duration: 0.35 }, 0.3)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "chats-inbox.html",
  meta: { id: "chats-inbox", title: "Chats Inbox", blurb: "DM list with tab pills", ref: "c38497…" },
  html: shell({
    id: "chats-inbox",
    title: "Chats Inbox",
    style: `
    .ci { width: min(340px, 92vw); background: #fff; border-radius: 36px; padding: 18px 0 10px; box-shadow: var(--shadow); }
    .head { display: flex; align-items: center; gap: 8px; padding: 0 18px 14px; border-bottom: 1px solid var(--line); }
    .logo { font-size: 20px; }
    .tabs { margin-left: auto; display: flex; gap: 4px; }
    .tabs button { height: 30px; padding: 0 12px; border-radius: 999px; font-size: 13px; font-weight: 600; color: #999; }
    .tabs .on { background: #ededed; color: #111; }
    .row { display: flex; align-items: center; gap: 12px; padding: 12px 18px; font-size: 14px; }
    .av { width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(145deg,#c4b,#789); flex-shrink: 0; }
    .user { color: #999; margin-right: 6px; }
    .msg { color: #111; font-weight: 600; }`,
    body: `
      <div class="ci">
        <div class="head mw-a"><div class="logo">📷</div><div class="tabs"><button class="on">Chats</button><button>Requests</button><button>Mentions</button></div></div>
        ${[
          ["shad.at","Morning peeps 🫡"],
          ["tan.jil","can I move to another task now?"],
          ["rehan","heya 🤠"],
          ["Jamesm","I kinda finished the base version yesterday"],
          ["Vladmir","why not starting a war?"],
          ["user1k","Phew phew 🔫🔫"],
        ].map(([u,m],i)=>`<div class="row mw-r"><div class="av" style="filter:hue-rotate(${i*40}deg)"></div><div><span class="user">${u}</span><span class="msg">${m}</span></div></div>`).join("")}
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("chats-inbox"), (gsap, tl, root) => {
      tl.from(root.querySelector(".ci"), { y: 20, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from(root.querySelectorAll(".row"), { y: 12, opacity: 0, stagger: 0.07, duration: 0.35 }, 0.15)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "ca-art-cards.html",
  meta: { id: "ca-art-cards", title: "CA Art Cards", blurb: "Staggered C / A / S story cards", ref: "98e3cd…" },
  html: shell({
    id: "ca-art-cards",
    title: "CA Art Cards",
    theme: "cream",
    style: `
    .ca { display: flex; align-items: flex-end; gap: 10px; width: min(420px, 96vw); height: 320px; }
    .card { flex: 1; border-radius: 20px 20px 8px 8px; padding: 14px 12px; display: flex; flex-direction: column; box-shadow: var(--shadow-sm); position: relative; overflow: hidden; }
    .c1 { height: 70%; background: #f5d76e; } .c2 { height: 85%; background: #f5f2e8; } .c3 { height: 100%; background: var(--coral); color: #111; }
    .vlab { writing-mode: vertical-rl; transform: rotate(180deg); font-size: 11px; letter-spacing: .06em; opacity: .7; }
    .letter { font-size: 72px; font-weight: 900; letter-spacing: -0.04em; margin: 10px 0 auto; line-height: 1; }
    .photo { height: 90px; border-radius: 10px; background: linear-gradient(145deg,#8a7,#456); margin-top: auto; }
    .c2 .photo { background: linear-gradient(145deg,#c4b,#789); }
    .c3 .photo { background: linear-gradient(145deg,#d4a070,#8a5a3a); }`,
    body: `
      <div class="ca">
        <div class="card c1 mw-a"><div class="vlab">Our Story</div><div class="letter">C</div><div class="photo"></div></div>
        <div class="card c2 mw-b"><div class="vlab">Artists</div><div class="letter">A</div><div class="photo"></div></div>
        <div class="card c3 mw-c"><div class="vlab">Events</div><div class="letter">S</div><div class="photo"></div></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("ca-art-cards"), (gsap, tl, root) => {
      tl.from(root.querySelectorAll(".card"), { y: 80, opacity: 0, stagger: 0.12, duration: 0.65, ease: "power3.out" })
        .from(root.querySelectorAll(".letter"), { scale: 0.6, opacity: 0, stagger: 0.1, duration: 0.4, ease: "back.out(1.6)" }, 0.3)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "digital-boom.html",
  meta: { id: "digital-boom", title: "Digital Boom", blurb: "Agency hero lockup with CTA", ref: "gif-01" },
  html: shell({
    id: "digital-boom",
    title: "Digital Boom",
    style: `
    .db { width: min(520px, 96vw); background: #fff; border-radius: 24px; padding: 18px; box-shadow: var(--shadow); }
    .hero { height: 160px; border-radius: 18px; margin-bottom: 18px;
      background: linear-gradient(120deg, #ff2d8a 0%, #c0267a 40%, #2a2a32 40%, #4a4a55 100%); position: relative; overflow: hidden; }
    .hero::after { content: ""; position: absolute; inset: 20% 45% 15% 10%; background: rgba(255,255,255,.08); border-radius: 12px; }
    .mid { display: grid; grid-template-columns: 1.1fr 1fr; gap: 16px; margin-bottom: 18px; align-items: end; }
    .copy { font-size: 13px; color: var(--muted); line-height: 1.45; margin-bottom: 12px; }
    .cta { height: 36px; padding: 0 16px; border-radius: 999px; background: #111; color: #fff; font-size: 13px; font-weight: 600; }
    .title { font-size: clamp(1.8rem, 5vw, 2.6rem); line-height: .95; text-align: right; }
    .title .d { font-weight: 900; letter-spacing: -0.02em; display: block; }
    .title .b { font-family: var(--font-display); font-style: italic; font-weight: 400; display: block; }
    .nav { display: flex; align-items: center; gap: 14px; font-size: 13px; border-top: 1px solid var(--line); padding-top: 14px; }
    .nav .brand { font-weight: 700; }
    .nav .links { margin-left: auto; display: flex; gap: 14px; color: var(--muted); }
    .ghost { height: 32px; padding: 0 14px; border-radius: 999px; border: 1.5px solid #111; font-weight: 600; font-size: 12px; }`,
    body: `
      <div class="db">
        <div class="hero mw-a"></div>
        <div class="mid">
          <div class="mw-b"><p class="copy">Crafting beautiful websites, elevating brands, and creating digital experiences for the modern world.</p><button class="cta">Get Started</button></div>
          <div class="title mw-c"><span class="d">DIGITAL</span><span class="b">BOOM</span></div>
        </div>
        <div class="nav mw-d"><div class="brand">🌐 Squidx.agency</div><div class="links"><span>Projects</span><span>About</span></div><button class="ghost">Get in Touch</button></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("digital-boom"), (gsap, tl, root) => {
      tl.from(root.querySelector(".db"), { y: 18, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from(root.querySelector(".mw-a"), { scale: 1.06, opacity: 0, duration: 0.6, ease: "power2.out" }, 0.1)
        .from(root.querySelector(".mw-b"), { y: 12, opacity: 0, duration: 0.4 }, 0.3)
        .from(root.querySelectorAll(".title span"), { y: 20, opacity: 0, stagger: 0.1, duration: 0.45, ease: "power3.out" }, 0.35)
        .from(root.querySelector(".mw-d"), { y: 10, opacity: 0, duration: 0.35 }, 0.55)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "prevented-prs.html",
  meta: { id: "prevented-prs", title: "Prevented PRs", blurb: "Security prevented violations card", ref: "security" },
  html: shell({
    id: "prevented-prs",
    title: "Prevented PRs",
    style: `
    .pp { width: min(360px, 94vw); background: #fff; border-radius: 16px; padding: 22px 24px; box-shadow: var(--shadow-sm); border: 1px solid #e5e7eb; }
    .head { color: var(--muted); font-size: 12px; letter-spacing: .08em; margin-bottom: 14px; }
    .row { display: flex; align-items: baseline; gap: 10px; margin-bottom: 16px; }
    .num { font-size: 36px; font-weight: 700; }
    .lab { color: var(--muted); }
    .bar { display: flex; gap: 4px; height: 12px; margin-bottom: 16px; }
    .bar i { display: block; height: 100%; border-radius: 8px; transform-origin: left center; }
    .leg { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; font-size: 11px; color: var(--muted); letter-spacing: .04em; }
    .leg b { display: block; width: 10px; height: 18px; border-radius: 6px; margin-bottom: 6px; }
    .leg strong { display: block; color: var(--ink); font-size: 18px; margin-top: 4px; }`,
    body: `
      <div class="pp">
        <div class="head mw-a">PREVENTED ○</div>
        <div class="row mw-b"><span>⎇</span><span class="num" id="n">0</span><span class="lab">Violations Found In PRs</span></div>
        <div class="bar mw-c"><i style="width:78%;background:#4a72d4"></i><i style="width:22%;background:#6691f2"></i></div>
        <div class="leg mw-d"><div><b style="background:#4a72d4"></b>GITHUB<strong id="g">0%</strong></div><div><b style="background:#6691f2"></b>GITLAB<strong id="l">0%</strong></div></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("prevented-prs"), (gsap, tl, root, { countUp }) => {
      gsap.set(root.querySelectorAll(".bar i"), { scaleX: 0 });
      const n = countUp(root.querySelector("#n"), 846);
      const g = countUp(root.querySelector("#g"), 78, { suffix: "%" });
      const l = countUp(root.querySelector("#l"), 22, { suffix: "%" });
      tl.from(root.querySelector(".pp"), { y: 14, opacity: 0, duration: 0.4, ease: "power3.out" })
        .to(n.proxy, { v: 846, duration: 1, ease: "power2.out", onUpdate: n.apply }, 0.1)
        .to(root.querySelectorAll(".bar i"), { scaleX: 1, stagger: 0.1, duration: 0.5, ease: "power2.out" }, 0.25)
        .to(g.proxy, { v: 78, duration: 0.8, ease: "power2.out", onUpdate: g.apply }, 0.35)
        .to(l.proxy, { v: 22, duration: 0.8, ease: "power2.out", onUpdate: l.apply }, 0.4)
        .to({}, { duration: 1.1 });
    });`,
  }),
});

widgets.push({
  file: "detected-severity.html",
  meta: { id: "detected-severity", title: "Detected Severity", blurb: "Critical / high / medium breakdown", ref: "security" },
  html: shell({
    id: "detected-severity",
    title: "Detected Severity",
    style: `
    .ds { width: min(360px, 94vw); background: #fff; border-radius: 16px; padding: 22px 24px; box-shadow: var(--shadow-sm); border: 1px solid #e5e7eb; }
    .head { color: var(--muted); font-size: 12px; letter-spacing: .08em; margin-bottom: 14px; }
    .row { display: flex; align-items: baseline; gap: 10px; margin-bottom: 16px; }
    .num { font-size: 36px; font-weight: 700; }
    .lab { color: var(--muted); }
    .bar { display: flex; gap: 4px; height: 12px; margin-bottom: 16px; }
    .bar i { display: block; height: 100%; border-radius: 8px; transform-origin: left center; }
    .leg { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; font-size: 11px; color: var(--muted); }
    .leg b { display: block; width: 10px; height: 18px; border-radius: 6px; margin-bottom: 6px; }
    .leg strong { display: block; color: var(--ink); font-size: 18px; margin-top: 4px; }`,
    body: `
      <div class="ds">
        <div class="head mw-a">DETECTED ○</div>
        <div class="row mw-b"><span>🔥</span><span class="num" id="n">0</span><span class="lab">New Violations</span></div>
        <div class="bar mw-c"><i style="width:20%;background:#c54848"></i><i style="width:8%;background:#ee5b5b"></i><i style="width:72%;background:#ff941a"></i></div>
        <div class="leg mw-d">
          <div><b style="background:#c54848"></b>CRITICAL<strong id="c">0</strong></div>
          <div><b style="background:#ee5b5b"></b>HIGH<strong id="h">0</strong></div>
          <div><b style="background:#ff941a"></b>MEDIUM<strong id="m">0</strong></div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("detected-severity"), (gsap, tl, root, { countUp }) => {
      gsap.set(root.querySelectorAll(".bar i"), { scaleX: 0 });
      const n = countUp(root.querySelector("#n"), 140);
      const c = countUp(root.querySelector("#c"), 28);
      const h = countUp(root.querySelector("#h"), 5);
      const m = countUp(root.querySelector("#m"), 107);
      tl.from(root.querySelector(".ds"), { y: 14, opacity: 0, duration: 0.4, ease: "power3.out" })
        .to(n.proxy, { v: 140, duration: 1, ease: "power2.out", onUpdate: n.apply }, 0.1)
        .to(root.querySelectorAll(".bar i"), { scaleX: 1, stagger: 0.1, duration: 0.5, ease: "power2.out" }, 0.25)
        .to(c.proxy, { v: 28, duration: 0.8, ease: "power2.out", onUpdate: c.apply }, 0.35)
        .to(h.proxy, { v: 5, duration: 0.8, ease: "power2.out", onUpdate: h.apply }, 0.4)
        .to(m.proxy, { v: 107, duration: 0.8, ease: "power2.out", onUpdate: m.apply }, 0.45)
        .to({}, { duration: 1.1 });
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
  <title>widgets-set-4 · Motion Widgets</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="shared/tokens.css" />
  <link rel="stylesheet" href="shared/base.css" />
</head>
<body class="gallery-body">
  <main class="gallery">
    <h1>widgets-set-4</h1>
    <p class="lede">Reusable HTML motion widgets from the set-4 boards — commerce analytics, glass iOS tiles, security radar, fitness, finance, inbox, and art/agency lockups. Same HyperFrames-ready contract as sets 1–3.</p>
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
writeFileSync(join(__dir, "catalog.json"), JSON.stringify({ set: "widgets-set-4", widgets: catalog }, null, 2) + "\n");

const readme = `# widgets-set-4 — Motion Widgets

Self-contained HTML motion widgets derived from \`widgets/widgets-set-4/\` webps, security dashboard video, and GIF refs.

## Open

\`\`\`bash
open widgets/widgets-set-4/widgets/index.html
\`\`\`

## Contract

Same as sets 1–3: \`.widget\` + \`data-widget-id\`, paused GSAP on \`window.__timelines[<id>]\`, \`?seek=1\` to hold.

## Regenerating

\`\`\`bash
node widgets/widgets-set-4/widgets/_generate.mjs
\`\`\`

## Catalog

${catalog.map((c) => `- **${c.title}** (\`${c.id}\`) — ${c.blurb} · ref ${c.ref}`).join("\n")}
`;

writeFileSync(join(__dir, "README.md"), readme);
console.log(`\n${catalog.length} widgets + index + README`);
