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
  <title>${title} · widgets-set-2</title>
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
    <div class="widget" id="${id}" data-widget-id="${id}" data-ref-set="widgets-set-2">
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
  file: "heart-rate-chart.html",
  meta: { id: "heart-rate-chart", title: "Heart Rate Chart", blurb: "BPM area chart + max/avg/min", ref: "10.07.43" },
  html: shell({
    id: "heart-rate-chart",
    title: "Heart Rate Chart",
    style: `
    .hr { width: min(420px, 94vw); background: #fff; border-radius: 22px; padding: 22px; box-shadow: var(--shadow); }
    .hr-head { display: flex; gap: 8px; align-items: center; color: var(--hr); font-weight: 700; margin-bottom: 2px; }
    .hr-sub { color: var(--muted); font-size: 13px; margin-bottom: 14px; }
    .hr-row { display: flex; align-items: baseline; gap: 12px; margin-bottom: 10px; }
    .hr-bpm { font-size: 36px; font-weight: 700; letter-spacing: -0.03em; }
    .hr-bpm span { font-size: 16px; font-weight: 600; color: var(--muted); }
    .hr-status { color: var(--muted); font-size: 13px; }
    .hr-chart { height: 120px; margin: 8px 0 14px; }
    .hr-chart svg { width: 100%; height: 100%; }
    .hr-axis { display: flex; justify-content: space-between; color: var(--muted-2); font-size: 10px; margin-top: -8px; margin-bottom: 14px; }
    .hr-foot { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; border-top: 1px solid var(--line); padding-top: 12px; }
    .hr-foot div { font-size: 12px; color: var(--muted); }
    .hr-foot strong { display: block; color: var(--ink); font-size: 15px; margin-top: 2px; }`,
    body: `
      <div class="hr">
        <div class="hr-head mw-a">♥ Heart Rate</div>
        <div class="hr-sub mw-a">Keeping the rhythm together!</div>
        <div class="hr-row mw-b"><div class="hr-bpm"><span id="bpm">0</span> <span>BPM</span></div><div class="hr-status">Current pulse is normal</div></div>
        <div class="hr-chart mw-c">
          <svg viewBox="0 0 360 120" fill="none">
            <path id="line" d="M8 78 C40 74, 55 50, 80 55 S120 90, 150 40 200 30, 230 55 280 85, 320 35 350 50, 352 48" stroke="var(--hr)" stroke-width="2.5" stroke-linecap="round"/>
            <path d="M8 78 C40 74, 55 50, 80 55 S120 90, 150 40 200 30, 230 55 280 85, 320 35 350 50, 352 48 V120 H8Z" fill="url(#hrg)" opacity=".35"/>
            <defs><linearGradient id="hrg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e85a5e"/><stop offset="100%" stop-color="transparent"/></linearGradient></defs>
          </svg>
        </div>
        <div class="hr-axis"><span>7 AM</span><span>11 AM</span><span>3 PM</span><span>7 PM</span><span>11 PM</span></div>
        <div class="hr-foot mw-d"><div>Max<strong>126 BPM</strong></div><div>Average<strong>92 BPM</strong></div><div>Min<strong>58 BPM</strong></div></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("heart-rate-chart"), (gsap, tl, root, { countUp }) => {
      const path = root.querySelector("#line");
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      const bpm = countUp(root.querySelector("#bpm"), 78);
      tl.from(root.querySelector(".hr"), { y: 22, opacity: 0, duration: 0.5, ease: "power3.out" })
        .to(bpm.proxy, { v: 78, duration: 0.9, ease: "power2.out", onUpdate: bpm.apply }, 0.15)
        .to(path, { strokeDashoffset: 0, duration: 1.2, ease: "power2.out" }, 0.2)
        .from(root.querySelector(".mw-d"), { y: 10, opacity: 0, duration: 0.35 }, 0.7)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "steps-ring.html",
  meta: { id: "steps-ring", title: "Steps Ring", blurb: "Circular progress toward step goal", ref: "10.07.43" },
  html: shell({
    id: "steps-ring",
    title: "Steps Ring",
    style: `
    .st { width: min(260px, 88vw); background: #fff; border-radius: 22px; padding: 20px; box-shadow: var(--shadow); }
    .st-head { color: var(--steps); font-weight: 700; display: flex; gap: 8px; align-items: center; }
    .st-sub { color: var(--muted); font-size: 13px; margin: 2px 0 16px; }
    .ring-wrap { position: relative; width: 180px; height: 180px; margin: 0 auto 8px; }
    .ring-wrap svg { width: 100%; height: 100%; transform: rotate(-90deg); }
    .ring-val { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }
    .ring-val strong { font-size: 36px; letter-spacing: -0.03em; }
    .ring-val span { font-size: 12px; color: var(--muted); }`,
    body: `
      <div class="st">
        <div class="st-head mw-a">🚶 Steps</div>
        <div class="st-sub mw-a">Let's move forward!</div>
        <div class="ring-wrap mw-b">
          <svg viewBox="0 0 120 120">
            <circle cx="60" cy="60" r="48" fill="none" stroke="#e8ece8" stroke-width="10"/>
            <circle id="prog" cx="60" cy="60" r="48" fill="none" stroke="var(--steps)" stroke-width="10" stroke-linecap="round"/>
          </svg>
          <div class="ring-val"><strong id="val">0</strong><span>Your Goal: 10000</span></div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("steps-ring"), (gsap, tl, root, { countUp }) => {
      const circ = 2 * Math.PI * 48;
      gsap.set("#prog", { strokeDasharray: circ, strokeDashoffset: circ });
      const val = countUp(root.querySelector("#val"), 6844);
      tl.from(root.querySelector(".st"), { scale: 0.92, opacity: 0, duration: 0.5, ease: "power3.out" })
        .to("#prog", { strokeDashoffset: circ * (1 - 0.6844), duration: 1.15, ease: "power2.out" }, 0.15)
        .to(val.proxy, { v: 6844, duration: 1.15, ease: "power2.out", onUpdate: val.apply }, 0.15)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "water-bars.html",
  meta: { id: "water-bars", title: "Water Bars", blurb: "Weekly water intake bar chart", ref: "10.07.43" },
  html: shell({
    id: "water-bars",
    title: "Water Bars",
    style: `
    .wa { width: min(260px, 88vw); background: #fff; border-radius: 22px; padding: 20px; box-shadow: var(--shadow); }
    .wa-head { color: var(--water); font-weight: 700; display: flex; gap: 8px; }
    .wa-sub { color: var(--muted); font-size: 13px; margin: 2px 0 18px; }
    .bars { height: 140px; display: flex; align-items: flex-end; gap: 10px; }
    .bars div { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px; }
    .bars i { display: block; width: 100%; border-radius: 8px 8px 4px 4px; background: var(--water); height: var(--h); transform-origin: bottom; }
    .bars span { font-size: 11px; color: var(--muted); }`,
    body: `
      <div class="wa">
        <div class="wa-head mw-a">💧 Water</div>
        <div class="wa-sub mw-a">Daily water intake</div>
        <div class="bars mw-b">
          ${[["M","42%"],["T","68%"],["W","55%"],["T","88%"],["F","72%"],["S","40%"],["S","60%"]].map(([d,h]) => `<div><i style="--h:${h}"></i><span>${d}</span></div>`).join("")}
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("water-bars"), (gsap, tl, root) => {
      gsap.set(root.querySelectorAll(".bars i"), { scaleY: 0 });
      tl.from(root.querySelector(".wa"), { y: 18, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(root.querySelectorAll(".bars i"), { scaleY: 1, stagger: 0.06, duration: 0.5, ease: "power2.out" }, 0.15)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "running-map.html",
  meta: { id: "running-map", title: "Running Map", blurb: "Route path + live stats bar", ref: "10.07.43" },
  html: shell({
    id: "running-map",
    title: "Running Map",
    style: `
    .rn { width: min(280px, 88vw); height: 360px; background: #fff; border-radius: 22px; padding: 18px; box-shadow: var(--shadow); display: flex; flex-direction: column; }
    .rn-head { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 8px; }
    .rn-title { color: var(--run); font-weight: 700; }
    .rn-sub { color: var(--muted); font-size: 12px; }
    .pause { width: 36px; height: 36px; border-radius: 50%; background: var(--run); color: #fff; display: grid; place-items: center; }
    .map {
      flex: 1; border-radius: 16px; position: relative; overflow: hidden; margin-bottom: 12px;
      background:
        linear-gradient(#e8e8ee 1px, transparent 1px) 0 0 / 28px 28px,
        linear-gradient(90deg, #e8e8ee 1px, transparent 1px) 0 0 / 28px 28px,
        #f4f4f8;
    }
    .map svg { position: absolute; inset: 12px; width: calc(100% - 24px); height: calc(100% - 24px); }
    .stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 4px; background: rgba(255,255,255,.92); border-radius: 12px; padding: 10px 6px; box-shadow: var(--shadow-sm); }
    .stats div { text-align: center; font-size: 10px; color: var(--muted); }
    .stats strong { display: block; color: var(--ink); font-size: 12px; margin-top: 2px; }`,
    body: `
      <div class="rn">
        <div class="rn-head mw-a"><div><div class="rn-title">🏃 Running</div><div class="rn-sub">Run, sweat, repeat!</div></div><button class="pause">⏸</button></div>
        <div class="map mw-b">
          <svg viewBox="0 0 200 220" fill="none">
            <path id="route" d="M30 180 C40 140, 55 150, 70 120 S110 80, 120 100 140 140, 160 90 175 50, 170 40" stroke="var(--run)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
            <circle cx="170" cy="40" r="8" fill="var(--run)"/>
          </svg>
        </div>
        <div class="stats mw-c">
          <div>Distance<strong>8.5km</strong></div><div>Speed<strong>12.3km/h</strong></div>
          <div>Calories<strong>320cal</strong></div><div>Time<strong>45m</strong></div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("running-map"), (gsap, tl, root) => {
      const path = root.querySelector("#route");
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      tl.from(root.querySelector(".rn"), { y: 24, opacity: 0, duration: 0.5, ease: "power3.out" })
        .to(path, { strokeDashoffset: 0, duration: 1.4, ease: "power1.inOut" }, 0.2)
        .from(root.querySelector(".mw-c"), { y: 16, opacity: 0, duration: 0.4 }, 0.7)
        .to({}, { duration: 1.1 });
    });`,
  }),
});

widgets.push({
  file: "birthday-card.html",
  meta: { id: "birthday-card", title: "Birthday Card", blurb: "Colleague birthday with send gift CTA", ref: "10.09.42" },
  html: shell({
    id: "birthday-card",
    title: "Birthday Card",
    theme: "lavender",
    style: `
    .bd { width: min(300px, 90vw); background: #fff; border-radius: 40px; padding: 28px 24px; box-shadow: var(--shadow); text-align: center; }
    .bd-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 18px; }
    .act { display: grid; gap: 6px; justify-items: center; font-size: 12px; color: var(--muted); }
    .act button { width: 48px; height: 48px; border-radius: 50%; border: 1px solid var(--line-strong); display: grid; place-items: center; font-size: 18px; }
    .act .like { color: var(--hr); }
    .av-wrap { position: relative; width: 88px; height: 88px; margin: -8px auto 0; }
    .av-wrap .avatar { width: 88px; height: 88px; background: linear-gradient(145deg, #c4b5e0, #8b7bb8); }
    .hat { position: absolute; top: -6px; right: -4px; font-size: 22px; }
    .name { color: var(--muted); margin: 14px 0 8px; }
    .msg { font-size: 22px; font-weight: 700; line-height: 1.25; letter-spacing: -0.02em; margin-bottom: 22px; }
    .cta { width: 100%; height: 48px; border-radius: 999px; border: 1px solid var(--line-strong); font-weight: 600; }`,
    body: `
      <div class="bd">
        <div class="bd-top mw-a">
          <div class="act"><button aria-label="Skip">✕</button>Skip</div>
          <div class="av-wrap"><div class="avatar"></div><span class="hat">🥳</span></div>
          <div class="act"><button class="like" aria-label="Like">♡</button><span class="like">32</span></div>
        </div>
        <div class="name mw-b">Mary Kim</div>
        <div class="msg mw-c">Today is your<br/>colleague’s birthday</div>
        <button class="cta mw-d">Send gift</button>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("birthday-card"), (gsap, tl, root) => {
      tl.from(root.querySelector(".bd"), { scale: 0.9, opacity: 0, duration: 0.55, ease: "back.out(1.5)" })
        .from(root.querySelector(".hat"), { scale: 0, rotate: -20, duration: 0.45, ease: "back.out(2.2)" }, 0.25)
        .from(root.querySelectorAll(".mw-b, .mw-c, .mw-d"), { y: 14, opacity: 0, stagger: 0.1, duration: 0.4 }, 0.3)
        .to(root.querySelector(".hat"), { rotate: 8, yoyo: true, repeat: 3, duration: 0.25 }, 0.8)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "birthday-simple.html",
  meta: { id: "birthday-simple", title: "Birthday Simple", blurb: "Compact happy birthday card + dots", ref: "10.09.53" },
  html: shell({
    id: "birthday-simple",
    title: "Birthday Simple",
    theme: "lavender",
    style: `
    .bs { width: min(260px, 88vw); background: #fff; border-radius: 28px; padding: 22px; box-shadow: var(--shadow); }
    .bs-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 22px; }
    .av-wrap { position: relative; }
    .av-wrap .avatar { width: 56px; height: 56px; background: linear-gradient(145deg, #c4b5e0, #8b7bb8); }
    .pop { position: absolute; top: -8px; right: -14px; font-size: 18px; }
    .heart { width: 48px; height: 48px; border-radius: 50%; background: #fff0f0; color: var(--hr); display: grid; place-items: center; font-size: 20px; }
    .title { text-align: center; font-size: 22px; font-weight: 700; margin-bottom: 4px; }
    .name { text-align: center; color: var(--muted); margin-bottom: 18px; }
    .dots { display: flex; justify-content: center; gap: 6px; }
    .dots i { width: 6px; height: 6px; border-radius: 50%; background: #d0d0d8; display: block; }
    .dots i.on { width: 18px; border-radius: 999px; background: #555; }`,
    body: `
      <div class="bs">
        <div class="bs-top mw-a"><div class="av-wrap"><div class="avatar"></div><span class="pop">🎉</span></div><div class="heart">♡</div></div>
        <div class="title mw-b">Happy Birthday!</div>
        <div class="name mw-c">Mary Kim</div>
        <div class="dots mw-d"><i></i><i class="on"></i><i></i></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("birthday-simple"), (gsap, tl, root) => {
      tl.from(root.querySelector(".bs"), { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelector(".pop"), { scale: 0, duration: 0.4, ease: "back.out(2)" }, 0.2)
        .from(root.querySelectorAll(".mw-b, .mw-c, .mw-d"), { y: 10, opacity: 0, stagger: 0.08, duration: 0.35 }, 0.25)
        .to({}, { duration: 1.4 });
    });`,
  }),
});

widgets.push({
  file: "data-usage.html",
  meta: { id: "data-usage", title: "Data Usage", blurb: "Segmented time bar with legend", ref: "10.10.04" },
  html: shell({
    id: "data-usage",
    title: "Data Usage",
    theme: "lavender",
    style: `
    .du { width: min(280px, 90vw); background: #fff; border-radius: 28px; padding: 22px; box-shadow: var(--shadow); }
    .du-top { display: flex; justify-content: space-between; margin-bottom: 12px; }
    .du-top a { color: var(--muted); font-size: 13px; text-decoration: none; }
    .amt { font-size: 36px; font-weight: 700; letter-spacing: -0.03em; margin-bottom: 16px; }
    .times { display: flex; justify-content: space-between; font-size: 11px; color: var(--muted); margin-bottom: 6px; }
    .bar { display: flex; height: 10px; gap: 3px; border-radius: 999px; overflow: hidden; margin-bottom: 14px; }
    .bar i { display: block; height: 100%; border-radius: 999px; transform-origin: left center; }
    .bar .o { width: 45%; background: #f5a623; }
    .bar .b { width: 33%; background: #3b82f6; }
    .bar .g { width: 22%; background: #d7d7e0; }
    .leg { display: flex; gap: 14px; font-size: 12px; color: var(--muted); }
    .leg span::before { content: ""; display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 6px; }
    .leg .o::before { background: #f5a623; }
    .leg .b::before { background: #3b82f6; }
    .leg .g::before { background: #d7d7e0; }`,
    body: `
      <div class="du">
        <div class="du-top mw-a"><strong>Data</strong><a href="#">View all ›</a></div>
        <div class="amt mw-b" id="amt">0h</div>
        <div class="times mw-c"><span>13h 20 min</span><span>1h 10 min</span><span>45 min</span></div>
        <div class="bar mw-d"><i class="o"></i><i class="b"></i><i class="g"></i></div>
        <div class="leg mw-e"><span class="o">45%</span><span class="b">33%</span><span class="g">22%</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("data-usage"), (gsap, tl, root, { countUp }) => {
      gsap.set(root.querySelectorAll(".bar i"), { scaleX: 0 });
      const amt = countUp(root.querySelector("#amt"), 25.5, { decimals: 1, suffix: "h" });
      tl.from(root.querySelector(".du"), { y: 18, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(amt.proxy, { v: 25.5, duration: 0.9, ease: "power2.out", onUpdate: amt.apply }, 0.1)
        .to(root.querySelectorAll(".bar i"), { scaleX: 1, stagger: 0.1, duration: 0.55, ease: "power2.out" }, 0.25)
        .from(root.querySelector(".mw-e"), { opacity: 0, duration: 0.3 }, 0.55)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "sprint-review.html",
  meta: { id: "sprint-review", title: "Sprint Review", blurb: "Screen share session with cursors", ref: "10.10.04" },
  html: shell({
    id: "sprint-review",
    title: "Sprint Review",
    theme: "lavender",
    style: `
    .sr { width: min(300px, 90vw); background: #fff; border-radius: 28px; padding: 14px; box-shadow: var(--shadow); overflow: hidden; }
    .pills { display: flex; gap: 8px; margin-bottom: 10px; }
    .pill { height: 28px; padding: 0 12px; border-radius: 999px; background: #eef2ff; color: var(--accent); font-size: 12px; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; }
    .pill.rec { background: #fff1f1; color: #e11; }
    .pill.rec::before { content: ""; width: 7px; height: 7px; border-radius: 50%; background: #e11; }
    .scene {
      height: 140px; border-radius: 18px; position: relative; overflow: hidden; margin-bottom: 12px;
      background: linear-gradient(160deg, #5a2a2a, #c45c4a 40%, #e8a070);
    }
    .cursor { position: absolute; font-size: 11px; font-weight: 700; color: #fff; padding: 4px 8px; border-radius: 8px; }
    .cursor::before { content: "↖"; display: block; font-size: 14px; line-height: 1; }
    .c1 { left: 28%; top: 35%; background: #f2668b; }
    .c2 { left: 58%; top: 48%; background: #f5a623; }
    .foot { display: flex; align-items: center; gap: 10px; padding: 4px 6px; }
    .foot .avatar { width: 40px; height: 40px; background: linear-gradient(145deg, #f0c8a0, #c48a60); }
    .foot strong { display: block; font-size: 14px; }
    .foot span { font-size: 12px; color: var(--muted); }
    .badge { margin-left: auto; width: 32px; height: 32px; border-radius: 50%; background: #ececf2; display: grid; place-items: center; font-size: 13px; font-weight: 700; color: var(--muted); }`,
    body: `
      <div class="sr">
        <div class="pills mw-a"><span class="pill">Screen Share</span><span class="pill rec" id="timer">0:00</span></div>
        <div class="scene mw-b">
          <div class="cursor c1">Alice</div>
          <div class="cursor c2">Alex</div>
        </div>
        <div class="foot mw-c"><div class="avatar"></div><div><strong>Sprint Review</strong><span>Sprint Planning</span></div><div class="badge">8</div></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("sprint-review"), (gsap, tl, root) => {
      const t = { s: 0 };
      tl.from(root.querySelector(".sr"), { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelectorAll(".cursor"), { scale: 0, stagger: 0.15, duration: 0.4, ease: "back.out(1.8)" }, 0.25)
        .to(root.querySelector(".c1"), { x: 18, y: -10, duration: 1.2, ease: "sine.inOut" }, 0.5)
        .to(root.querySelector(".c2"), { x: -12, y: 14, duration: 1.2, ease: "sine.inOut" }, 0.55)
        .to(t, { s: 22, duration: 1.5, ease: "none", onUpdate: () => {
          const s = Math.round(t.s);
          root.querySelector("#timer").textContent = "0:" + String(s).padStart(2, "0");
        }}, 0.2)
        .to({}, { duration: 0.8 });
    });`,
  }),
});

widgets.push({
  file: "privacy-list.html",
  meta: { id: "privacy-list", title: "Privacy List", blurb: "Stakeholder privacy toggles", ref: "10.10.15" },
  html: shell({
    id: "privacy-list",
    title: "Privacy List",
    theme: "field",
    style: `
    .pr { width: min(300px, 90vw); background: rgba(255,255,255,.92); backdrop-filter: blur(12px); border-radius: 28px; padding: 18px; box-shadow: var(--shadow); }
    .pr-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
    .chip { height: 28px; padding: 0 12px; border-radius: 999px; background: #eef2ff; color: var(--accent); font-size: 12px; font-weight: 600; display: grid; place-items: center; }
    .row { display: flex; align-items: center; gap: 10px; padding: 12px; background: #fff; border-radius: 16px; margin-bottom: 8px; box-shadow: var(--shadow-sm); }
    .row .avatar { width: 36px; height: 36px; }
    .row strong { display: block; font-size: 13px; }
    .row span { font-size: 11px; color: var(--muted); }
    .lock { margin-left: auto; color: var(--muted-2); }
    .tog { margin-left: auto; width: 40px; height: 24px; border-radius: 999px; background: var(--accent); position: relative; }
    .tog::after { content: ""; position: absolute; top: 3px; right: 3px; width: 18px; height: 18px; border-radius: 50%; background: #fff; }`,
    body: `
      <div class="pr">
        <div class="pr-top mw-a"><strong>Privacy</strong><span class="chip">All 16</span></div>
        <div class="row mw-b"><div class="avatar"></div><div><strong>Alex Green</strong><span>Stakeholder Report</span></div><span class="lock">🔒</span></div>
        <div class="row mw-c"><div class="avatar" style="background:linear-gradient(145deg,#9bd,#48a)"></div><div><strong>Caleb May</strong><span>Sprint Planning</span></div><span class="tog" aria-label="On"></span></div>
        <div class="row mw-d"><div class="avatar" style="background:linear-gradient(145deg,#f0c,#a68)"></div><div><strong>Frankie Davies</strong><span>Daily Standup</span></div><span class="lock">🔒</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("privacy-list"), (gsap, tl, root) => {
      tl.from(root.querySelector(".pr"), { y: 24, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelectorAll(".row"), { x: -16, opacity: 0, stagger: 0.1, duration: 0.4 }, 0.15)
        .to({}, { duration: 1.4 });
    });`,
  }),
});

widgets.push({
  file: "schedule-slot.html",
  meta: { id: "schedule-slot", title: "Schedule Slot", blurb: "Date + meeting window card", ref: "10.10.15" },
  html: shell({
    id: "schedule-slot",
    title: "Schedule Slot",
    theme: "field",
    style: `
    .ss { width: min(260px, 88vw); background: rgba(255,255,255,.78); backdrop-filter: blur(12px); border-radius: 28px; padding: 20px; box-shadow: var(--shadow); }
    .ss-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; color: var(--muted); font-size: 13px; }
    .ss-top .avatar { width: 32px; height: 32px; }
    .when { font-size: 22px; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 6px; }
    .what { color: var(--muted); }`,
    body: `
      <div class="ss">
        <div class="ss-top mw-a"><span>27 April</span><div class="avatar"></div></div>
        <div class="when mw-b">Monday 15:20–16:20</div>
        <div class="what mw-c">Backlog grooming</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("schedule-slot"), (gsap, tl, root) => {
      tl.from(root.querySelector(".ss"), { y: 18, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from(root.querySelectorAll(".mw-b, .mw-c"), { y: 10, opacity: 0, stagger: 0.1, duration: 0.35 }, 0.15)
        .to({}, { duration: 1.4 });
    });`,
  }),
});

widgets.push({
  file: "create-room.html",
  meta: { id: "create-room", title: "Create Room", blurb: "Glass plus tile for new room", ref: "10.10.15" },
  html: shell({
    id: "create-room",
    title: "Create Room",
    theme: "field",
    style: `
    .cr {
      width: 160px; height: 160px; border-radius: 28px;
      background: rgba(255,255,255,.45); backdrop-filter: blur(14px);
      border: 1px solid rgba(255,255,255,.55); box-shadow: var(--shadow-sm);
      display: grid; place-content: center; gap: 10px; text-align: center;
    }
    .plus { font-size: 36px; font-weight: 300; line-height: 1; }
    .label { font-size: 13px; font-weight: 600; color: var(--ink-soft); }`,
    body: `<div class="cr"><div class="plus mw-a">+</div><div class="label mw-b">Create a room</div></div>`,
    script: `
    MotionWidget.mount(document.getElementById("create-room"), (gsap, tl, root) => {
      tl.from(root.querySelector(".cr"), { scale: 0.85, opacity: 0, duration: 0.5, ease: "back.out(1.6)" })
        .from(root.querySelector(".mw-a"), { rotate: -90, scale: 0, duration: 0.45, ease: "back.out(2)" }, 0.1)
        .from(root.querySelector(".mw-b"), { opacity: 0, y: 8, duration: 0.3 }, 0.3)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "call-controls.html",
  meta: { id: "call-controls", title: "Call Controls", blurb: "Bookmark / raise hand / camera buttons", ref: "10.12.44" },
  html: shell({
    id: "call-controls",
    title: "Call Controls",
    theme: "lavender",
    style: `
    .cc { display: flex; gap: 18px; align-items: center; }
    .btn { width: 72px; height: 72px; border-radius: 50%; background: #b0b8c4; color: #fff; display: grid; place-items: center; font-size: 26px; position: relative; box-shadow: var(--shadow-sm); }
    .btn.primary { background: var(--accent); }
    .badge { position: absolute; top: -2px; right: -2px; width: 24px; height: 24px; border-radius: 50%; background: #86efac; color: #14532d; font-size: 12px; font-weight: 700; display: grid; place-items: center; border: 2px solid #fff; }`,
    body: `
      <div class="cc">
        <button class="btn mw-a" aria-label="Bookmarks">🔖<span class="badge">5</span></button>
        <button class="btn primary mw-b" aria-label="Raise hand">✋</button>
        <button class="btn mw-c" aria-label="Camera">📹</button>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("call-controls"), (gsap, tl, root) => {
      tl.from(root.querySelectorAll(".btn"), { y: 24, opacity: 0, stagger: 0.1, duration: 0.45, ease: "back.out(1.5)" })
        .from(root.querySelector(".badge"), { scale: 0, duration: 0.35, ease: "back.out(2.5)" }, 0.35)
        .to(root.querySelector(".mw-b"), { scale: 1.08, yoyo: true, repeat: 1, duration: 0.3 }, 0.7)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "media-story-card.html",
  meta: { id: "media-story-card", title: "Media Story Card", blurb: "Dark story tile with progress", ref: "10.11.33" },
  html: shell({
    id: "media-story-card",
    title: "Media Story Card",
    theme: "dark",
    style: `
    .ms {
      width: min(220px, 80vw); height: 300px; border-radius: 26px; overflow: hidden; position: relative;
      background: linear-gradient(160deg, #1a2030, #3a2a50 40%, #0e8a8a); box-shadow: var(--shadow-float); color: #fff;
    }
    .ms-top { position: absolute; top: 14px; left: 14px; right: 14px; display: flex; align-items: center; gap: 8px; z-index: 2; }
    .ms-top .avatar { width: 28px; height: 28px; border: 2px solid rgba(255,255,255,.5); }
    .ms-top strong { font-size: 13px; flex: 1; }
    .ms-top span { font-size: 12px; opacity: .75; }
    .bar { position: absolute; left: 14px; right: 14px; bottom: 14px; height: 3px; background: rgba(255,255,255,.25); border-radius: 999px; overflow: hidden; }
    .bar i { display: block; height: 100%; width: 0; background: #fff; border-radius: inherit; }`,
    body: `
      <div class="ms">
        <div class="ms-top mw-a"><div class="avatar"></div><strong>Erica</strong><span>0:15</span></div>
        <div class="bar mw-b"><i id="fill"></i></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("media-story-card"), (gsap, tl, root) => {
      tl.from(root.querySelector(".ms"), { scale: 0.92, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelector(".mw-a"), { y: -10, opacity: 0, duration: 0.35 }, 0.15)
        .to(root.querySelector("#fill"), { width: "72%", duration: 1.4, ease: "none" }, 0.25)
        .to({}, { duration: 0.8 });
    });`,
  }),
});

widgets.push({
  file: "audio-waveform.html",
  meta: { id: "audio-waveform", title: "Audio Waveform", blurb: "Dark audio clip with play control", ref: "10.11.33" },
  html: shell({
    id: "audio-waveform",
    title: "Audio Waveform",
    theme: "dark",
    style: `
    .aw { width: min(220px, 80vw); height: 300px; border-radius: 26px; background: #1e1e1e; color: #fff; padding: 20px; box-shadow: var(--shadow-float); display: flex; flex-direction: column; }
    .aw-top { display: flex; align-items: center; gap: 8px; margin-bottom: auto; }
    .aw-top .avatar { width: 28px; height: 28px; }
    .time { text-align: center; font-size: 36px; font-weight: 700; letter-spacing: -0.02em; margin-bottom: 16px; }
    .wave { height: 56px; display: flex; align-items: center; justify-content: center; gap: 3px; margin-bottom: 22px; }
    .wave i { width: 3px; background: #fff; border-radius: 2px; height: var(--h); transform-origin: center; opacity: .85; }
    .ctrl { display: flex; align-items: center; justify-content: space-between; }
    .play { width: 48px; height: 48px; border-radius: 50%; background: #fff; color: #111; display: grid; place-items: center; font-size: 18px; }
    .mini { opacity: .7; font-size: 14px; }`,
    body: `
      <div class="aw">
        <div class="aw-top mw-a"><div class="avatar"></div><strong>Anna</strong></div>
        <div class="time mw-b" id="t">0:00</div>
        <div class="wave mw-c">${[20,40,28,55,70,45,60,35,50,65,40,30,48,58,25,42,62,38,52,28].map(h=>`<i style="--h:${h}%"></i>`).join("")}</div>
        <div class="ctrl mw-d"><span class="mini">⬇</span><button class="play">▶</button><span class="mini">Aa</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("audio-waveform"), (gsap, tl, root) => {
      const t = { s: 0 };
      gsap.set(root.querySelectorAll(".wave i"), { scaleY: 0.2 });
      tl.from(root.querySelector(".aw"), { y: 20, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(root.querySelectorAll(".wave i"), { scaleY: 1, stagger: { each: 0.03, yoyo: true, repeat: 3 }, duration: 0.25, ease: "sine.inOut" }, 0.2)
        .to(t, { s: 195, duration: 1.5, ease: "none", onUpdate: () => {
          const s = Math.round(t.s); const m = Math.floor(s/60); const r = s%60;
          root.querySelector("#t").textContent = m + ":" + String(r).padStart(2,"0");
        }}, 0.2)
        .from(root.querySelector(".play"), { scale: 0, duration: 0.4, ease: "back.out(2)" }, 0.35)
        .to({}, { duration: 0.8 });
    });`,
  }),
});

widgets.push({
  file: "collab-dock.html",
  meta: { id: "collab-dock", title: "Collab Dock", blurb: "Frosted bottom discussion bar", ref: "10.11.33" },
  html: shell({
    id: "collab-dock",
    title: "Collab Dock",
    theme: "dark",
    style: `
    .cd {
      width: min(520px, 94vw); display: flex; align-items: center; gap: 12px;
      padding: 12px 14px; border-radius: 999px;
      background: rgba(40,40,48,.55); backdrop-filter: blur(16px);
      border: 1px solid rgba(255,255,255,.1); color: #fff;
    }
    .pill { flex: 1; display: flex; align-items: center; gap: 10px; background: #fff; color: #111; border-radius: 999px; padding: 8px 14px 8px 8px; }
    .pill .avatar { width: 36px; height: 36px; }
    .pill strong { display: block; font-size: 13px; }
    .pill span { font-size: 11px; color: var(--muted); }
    .avs { display: flex; }
    .avs .avatar { width: 28px; height: 28px; border: 2px solid #2a2a32; margin-left: -8px; }
    .avs .avatar:first-child { margin-left: 0; }
    .share { width: 40px; height: 40px; border-radius: 50%; background: var(--accent); display: grid; place-items: center; }
    .count { width: 40px; height: 40px; border-radius: 50%; background: rgba(255,255,255,.12); display: grid; place-items: center; font-size: 13px; font-weight: 700; }`,
    body: `
      <div class="cd">
        <div class="pill mw-a"><div class="avatar"></div><div><strong>Discuss new design</strong><span>3:26 🔒</span></div></div>
        <div class="avs mw-b"><div class="avatar"></div><div class="avatar"></div><div class="avatar"></div><div class="avatar"></div></div>
        <button class="share mw-c">↗</button>
        <div class="count mw-d">23</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("collab-dock"), (gsap, tl, root) => {
      tl.from(root.querySelector(".cd"), { y: 30, opacity: 0, duration: 0.55, ease: "power3.out" })
        .from(root.querySelectorAll(".mw-b .avatar, .mw-c, .mw-d"), { scale: 0, stagger: 0.06, duration: 0.35, ease: "back.out(1.8)" }, 0.2)
        .to({}, { duration: 1.4 });
    });`,
  }),
});

widgets.push({
  file: "current-risk.html",
  meta: { id: "current-risk", title: "Current Risk", blurb: "Open violations + severity bar", ref: "10.13.15" },
  html: shell({
    id: "current-risk",
    title: "Current Risk",
    style: `
    .rk { width: min(260px, 88vw); background: #fff; border: 1px solid #e5e7eb; border-radius: 18px; padding: 20px; box-shadow: var(--shadow-sm); text-align: center; }
    .ico { text-align: left; font-size: 18px; margin-bottom: 18px; }
    .num { font-size: 36px; font-weight: 700; letter-spacing: -0.03em; }
    .lbl { color: var(--muted); font-size: 13px; margin: 4px 0 18px; }
    .bar { display: flex; gap: 4px; height: 12px; }
    .bar i { display: block; height: 100%; border-radius: 6px; transform-origin: left center; }
    .bar .a { width: 18%; background: #8b3a3a; }
    .bar .b { width: 38%; background: #de6e73; }
    .bar .c { width: 28%; background: #ed9e45; }
    .bar .d { width: 16%; background: #f5d76e; }
    .cap { margin-top: 14px; font-weight: 600; font-size: 14px; }`,
    body: `
      <div class="rk">
        <div class="ico mw-a">🔥</div>
        <div class="num mw-b" id="n">0</div>
        <div class="lbl mw-b">Open Violations</div>
        <div class="bar mw-c"><i class="a"></i><i class="b"></i><i class="c"></i><i class="d"></i></div>
        <div class="cap mw-d">Current Risk</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("current-risk"), (gsap, tl, root, { countUp }) => {
      gsap.set(root.querySelectorAll(".bar i"), { scaleX: 0 });
      const n = countUp(root.querySelector("#n"), 2340);
      tl.from(root.querySelector(".rk"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(n.proxy, { v: 2340, duration: 1, ease: "power2.out", onUpdate: n.apply }, 0.1)
        .to(root.querySelectorAll(".bar i"), { scaleX: 1, stagger: 0.08, duration: 0.5, ease: "power2.out" }, 0.25)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "performance-trends.html",
  meta: { id: "performance-trends", title: "Performance Trends", blurb: "Grouped comparison bars", ref: "10.13.15" },
  html: shell({
    id: "performance-trends",
    title: "Performance Trends",
    style: `
    .pt { width: min(260px, 88vw); background: #fff; border: 1px solid #e5e7eb; border-radius: 18px; padding: 20px; box-shadow: var(--shadow-sm); text-align: center; }
    .chart { height: 140px; display: flex; align-items: flex-end; justify-content: center; gap: 18px; margin: 10px 0 16px; background: repeating-linear-gradient(to top, #eee 0 1px, transparent 1px 28px); border-radius: 8px; padding: 8px 12px 0; }
    .g { display: flex; align-items: flex-end; gap: 6px; height: 100%; }
    .g i { width: 18px; border-radius: 4px 4px 2px 2px; display: block; transform-origin: bottom; }
    .g .blue { background: #5b7bd5; height: 35%; }
    .g .red { background: #de6e73; height: 70%; }
    .g .green { background: #5dc877; height: 90%; }
    .cap { font-weight: 600; font-size: 14px; }`,
    body: `
      <div class="pt">
        <div class="chart mw-a">
          <div class="g"><i class="blue" style="height:30%"></i><i class="red" style="height:55%"></i></div>
          <div class="g"><i class="blue" style="height:35%"></i><i class="red" style="height:75%"></i></div>
          <div class="g"><i class="blue" style="height:40%"></i><i class="green" style="height:92%"></i></div>
        </div>
        <div class="cap mw-b">Performance Trends</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("performance-trends"), (gsap, tl, root) => {
      gsap.set(root.querySelectorAll(".g i"), { scaleY: 0 });
      tl.from(root.querySelector(".pt"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(root.querySelectorAll(".g i"), { scaleY: 1, stagger: 0.07, duration: 0.5, ease: "power2.out" }, 0.15)
        .from(root.querySelector(".mw-b"), { opacity: 0, duration: 0.3 }, 0.5)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "mttr-gauge.html",
  meta: { id: "mttr-gauge", title: "MTTR Gauge", blurb: "Semi-gauge for mean time to remediate", ref: "10.13.15" },
  html: shell({
    id: "mttr-gauge",
    title: "MTTR Gauge",
    style: `
    .mg { width: min(260px, 88vw); background: #fff; border: 1px solid #e5e7eb; border-radius: 18px; padding: 20px; box-shadow: var(--shadow-sm); text-align: center; }
    .gauge { position: relative; width: 180px; height: 110px; margin: 8px auto 12px; }
    .gauge svg { width: 100%; height: 100%; overflow: visible; }
    .val { position: absolute; left: 0; right: 0; bottom: 8px; }
    .val small { display: block; color: var(--muted); font-size: 12px; }
    .val strong { font-size: 28px; }
    .cap { font-weight: 600; font-size: 14px; }`,
    body: `
      <div class="mg">
        <div class="gauge mw-a">
          <svg viewBox="0 0 180 110">
            <path d="M20 95 A70 70 0 0 1 160 95" fill="none" stroke="#e8e8ee" stroke-width="14" stroke-linecap="round"/>
            <path id="arc" d="M20 95 A70 70 0 0 1 160 95" fill="none" stroke="#de6e73" stroke-width="14" stroke-linecap="round"/>
            <line id="needle" x1="90" y1="95" x2="90" y2="40" stroke="#444" stroke-width="3" stroke-linecap="round"/>
          </svg>
          <div class="val"><small>MTTR</small><strong><span id="d">0</span> Days</strong></div>
        </div>
        <div class="cap mw-b">Projects Insights</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("mttr-gauge"), (gsap, tl, root, { countUp }) => {
      const arc = root.querySelector("#arc");
      const len = arc.getTotalLength();
      gsap.set(arc, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set("#needle", { transformOrigin: "90px 95px", rotate: -90 });
      const d = countUp(root.querySelector("#d"), 18);
      tl.from(root.querySelector(".mg"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(arc, { strokeDashoffset: len * 0.25, duration: 1, ease: "power2.out" }, 0.15)
        .to("#needle", { rotate: 55, duration: 1, ease: "power2.out" }, 0.15)
        .to(d.proxy, { v: 18, duration: 1, ease: "power2.out", onUpdate: d.apply }, 0.15)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

function secWidget({ file, id, title, blurb, ref, label, icon, value, valueLabel, segs, legend }) {
  const segHtml = segs.map((s) => `<i style="width:${s.w};background:${s.c}"></i>`).join("");
  const legHtml = legend.map((l) => `<div><b style="background:${l.c}"></b><span>${l.k}</span><strong id="${l.id}">0</strong></div>`).join("");
  return {
    file,
    meta: { id, title, blurb, ref },
    html: shell({
      id,
      title,
      style: `
      .sc { width: min(360px, 94vw); background: #fff; border: 1px solid #e5e7eb; border-radius: 18px; padding: 22px 24px; box-shadow: var(--shadow-sm); }
      .head { display: flex; align-items: center; gap: 6px; color: var(--muted); font-size: 12px; letter-spacing: .08em; margin-bottom: 14px; }
      .row { display: flex; align-items: baseline; gap: 10px; margin-bottom: 16px; }
      .row .ico { font-size: 20px; }
      .row .num { font-size: 36px; font-weight: 700; letter-spacing: -0.03em; }
      .row .lab { color: var(--muted); font-size: 14px; }
      .bar { display: flex; gap: 4px; height: 12px; margin-bottom: 16px; }
      .bar i { display: block; height: 100%; border-radius: 8px; transform-origin: left center; }
      .leg { display: grid; grid-template-columns: repeat(${legend.length}, 1fr); gap: 8px; }
      .leg div { font-size: 11px; color: var(--muted); letter-spacing: .04em; }
      .leg b { display: block; width: 10px; height: 18px; border-radius: 6px; margin-bottom: 6px; }
      .leg strong { display: block; color: var(--ink); font-size: 18px; margin-top: 4px; letter-spacing: 0; }`,
      body: `
      <div class="sc">
        <div class="head mw-a">${label} <span>○</span></div>
        <div class="row mw-b"><span class="ico">${icon}</span><span class="num" id="main">0</span><span class="lab">${valueLabel}</span></div>
        <div class="bar mw-c">${segHtml}</div>
        <div class="leg mw-d">${legHtml}</div>
      </div>`,
      script: `
    MotionWidget.mount(document.getElementById("${id}"), (gsap, tl, root, { countUp }) => {
      gsap.set(root.querySelectorAll(".bar i"), { scaleX: 0 });
      const main = countUp(root.querySelector("#main"), ${value});
      const legs = [${legend.map((l) => `countUp(root.querySelector("#${l.id}"), ${l.n})`).join(", ")}];
      tl.from(root.querySelector(".sc"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(main.proxy, { v: ${value}, duration: 1, ease: "power2.out", onUpdate: main.apply }, 0.1)
        .to(root.querySelectorAll(".bar i"), { scaleX: 1, stagger: 0.1, duration: 0.5, ease: "power2.out" }, 0.25)
        .add(() => {})
        ${legend.map((l, i) => `.to(legs[${i}].proxy, { v: ${l.n}, duration: 0.8, ease: "power2.out", onUpdate: legs[${i}].apply }, 0.35)`).join("\n        ")}
        .to({}, { duration: 1.1 });
    });`,
    }),
  };
}

widgets.push(secWidget({
  file: "prevented-violations.html",
  id: "prevented-violations",
  title: "Prevented Violations",
  blurb: "PR violations by GitHub / GitLab",
  ref: "10.14.36",
  label: "PREVENTED",
  icon: "⎇",
  value: 846,
  valueLabel: "Violations Found In PRs",
  segs: [{ w: "78%", c: "#5b7bd5" }, { w: "22%", c: "#8ba4f1" }],
  legend: [{ id: "g1", k: "GITHUB 78%", c: "#5b7bd5", n: 78 }, { id: "g2", k: "GITLAB 22%", c: "#8ba4f1", n: 22 }],
}));

widgets.push(secWidget({
  file: "detected-violations.html",
  id: "detected-violations",
  title: "Detected Violations",
  blurb: "Severity breakdown segmented bar",
  ref: "10.14.50",
  label: "DETECTED",
  icon: "🔥",
  value: 140,
  valueLabel: "New Violations",
  segs: [{ w: "20%", c: "#b55d54" }, { w: "8%", c: "#de6e73" }, { w: "72%", c: "#ed9e45" }],
  legend: [{ id: "c", k: "CRITICAL", c: "#b55d54", n: 28 }, { id: "h", k: "HIGH", c: "#de6e73", n: 5 }, { id: "m", k: "MEDIUM", c: "#ed9e45", n: 107 }],
}));

widgets.push(secWidget({
  file: "remediated-violations.html",
  id: "remediated-violations",
  title: "Remediated Violations",
  blurb: "Resolved by age buckets",
  ref: "10.15.06",
  label: "REMEDIATED",
  icon: "🛡",
  value: 224,
  valueLabel: "Violations Resolved & Ignored",
  segs: [{ w: "50%", c: "#689f38" }, { w: "37%", c: "#8bc34a" }, { w: "13%", c: "#c5e1a5" }],
  legend: [{ id: "d7", k: "≤ 7 DAYS", c: "#689f38", n: 112 }, { id: "d30", k: "8-30 DAYS", c: "#8bc34a", n: 82 }, { id: "d31", k: "> 30 DAYS", c: "#c5e1a5", n: 30 }],
}));

widgets.push({
  file: "room-detail.html",
  meta: { id: "room-detail", title: "Room Detail", blurb: "Dorm room card with select CTA", ref: "10.17.55" },
  html: shell({
    id: "room-detail",
    title: "Room Detail",
    style: `
    .rd { width: min(260px, 88vw); background: #fff; border-radius: 22px; overflow: hidden; box-shadow: var(--shadow); }
    .photo { height: 120px; background: linear-gradient(145deg, #d8cfc4, #8a9aaa 50%, #c4b8a8); }
    .body { padding: 16px 18px 18px; }
    .num { font-size: 22px; font-weight: 700; }
    .rate { color: #f5a623; font-size: 13px; margin: 4px 0; }
    .loc { color: var(--muted); font-size: 13px; margin-bottom: 12px; }
    .mates { font-size: 12px; color: var(--muted); margin-bottom: 8px; }
    .avs { display: flex; margin-bottom: 14px; }
    .avs .avatar { width: 28px; height: 28px; border: 2px solid #fff; margin-left: -8px; }
    .avs .avatar:first-child { margin-left: 0; }
    .sel { width: 100%; height: 42px; border-radius: 999px; border: 1.5px solid var(--accent); color: var(--accent); font-weight: 700; margin-bottom: 8px; }
    .beds { text-align: center; font-size: 12px; color: var(--muted); }`,
    body: `
      <div class="rd">
        <div class="photo mw-a"></div>
        <div class="body">
          <div class="num mw-b">215-A</div>
          <div class="rate mw-b">★ 4.7</div>
          <div class="loc mw-c">East Wing, Floor 2</div>
          <div class="mates mw-d">Current Roommates</div>
          <div class="avs mw-d"><div class="avatar"></div><div class="avatar"></div><div class="avatar"></div></div>
          <button class="sel mw-e">Select Room</button>
          <div class="beds mw-f">2 beds available</div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("room-detail"), (gsap, tl, root) => {
      tl.from(root.querySelector(".rd"), { y: 22, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelector(".mw-a"), { scale: 1.08, duration: 0.6, ease: "power2.out" }, 0)
        .from(root.querySelectorAll(".mw-b, .mw-c, .mw-d, .mw-e, .mw-f"), { y: 12, opacity: 0, stagger: 0.08, duration: 0.35 }, 0.2)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "property-card.html",
  meta: { id: "property-card", title: "Property Card", blurb: "Baker House rating hero card", ref: "e88f06…" },
  html: shell({
    id: "property-card",
    title: "Property Card",
    style: `
    .pc { width: min(320px, 92vw); height: 220px; border-radius: 24px; overflow: hidden; position: relative; box-shadow: var(--shadow-float); color: #fff;
      background: linear-gradient(160deg, #3a4a5a, #6a8a7a 40%, #2a3a48); }
    .badge { position: absolute; top: 14px; left: 14px; background: #fff; color: var(--ink); border-radius: 12px; padding: 8px 10px; font-size: 12px; box-shadow: var(--shadow-sm); }
    .badge strong { font-size: 16px; margin-right: 4px; }
    .badge .stars { color: #f5a623; letter-spacing: 1px; }
    .meta { position: absolute; left: 18px; bottom: 18px; }
    .meta h2 { font-size: 26px; font-weight: 700; }
    .meta p { opacity: .85; font-size: 14px; }`,
    body: `
      <div class="pc">
        <div class="badge mw-a"><strong>4.9</strong><span class="stars">★★★★★</span><div style="color:var(--muted);margin-top:2px">Student reviews</div></div>
        <div class="meta mw-b"><h2>Baker House</h2><p>Massachusetts</p></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("property-card"), (gsap, tl, root) => {
      tl.from(root.querySelector(".pc"), { scale: 0.94, opacity: 0, duration: 0.55, ease: "power3.out" })
        .from(root.querySelector(".mw-a"), { y: -16, opacity: 0, duration: 0.45, ease: "back.out(1.4)" }, 0.2)
        .from(root.querySelector(".mw-b"), { y: 16, opacity: 0, duration: 0.4 }, 0.3)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "roommate-list.html",
  meta: { id: "roommate-list", title: "Roommate List", blurb: "Discovery list of potential roommates", ref: "10.17.55" },
  html: shell({
    id: "roommate-list",
    title: "Roommate List",
    style: `
    .rl { width: min(280px, 90vw); background: #fff; border-radius: 22px; padding: 18px; box-shadow: var(--shadow); }
    .rl h3 { font-size: 14px; margin-bottom: 12px; color: var(--muted); font-weight: 600; }
    .row { display: flex; align-items: center; gap: 12px; padding: 10px 0; border-bottom: 1px solid var(--line); }
    .row:last-child { border-bottom: 0; }
    .row .avatar { width: 40px; height: 40px; }
    .row strong { display: block; font-size: 14px; }
    .row span { font-size: 12px; color: var(--muted); }`,
    body: `
      <div class="rl">
        <h3 class="mw-a">Roommate discovery</h3>
        <div class="row mw-b"><div class="avatar"></div><div><strong>Jordan Lee</strong><span>Early riser · Quiet</span></div></div>
        <div class="row mw-c"><div class="avatar" style="background:linear-gradient(145deg,#9bd,#48a)"></div><div><strong>Sam Rivera</strong><span>Night owl · Music</span></div></div>
        <div class="row mw-d"><div class="avatar" style="background:linear-gradient(145deg,#f0c,#a68)"></div><div><strong>Casey Ng</strong><span>Studious · Tidy</span></div></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("roommate-list"), (gsap, tl, root) => {
      tl.from(root.querySelector(".rl"), { y: 18, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from(root.querySelectorAll(".row"), { x: -14, opacity: 0, stagger: 0.1, duration: 0.4 }, 0.15)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "multi-select-pills.html",
  meta: { id: "multi-select-pills", title: "Multi-select Pills", blurb: "Pastel answer chips grid", ref: "10.17.55" },
  html: shell({
    id: "multi-select-pills",
    title: "Multi-select Pills",
    style: `
    .ms { width: min(280px, 90vw); background: #fff; border-radius: 22px; padding: 20px; box-shadow: var(--shadow); }
    .ms h3 { font-size: 15px; margin-bottom: 4px; }
    .ms .sub { font-size: 12px; color: var(--muted); margin-bottom: 14px; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .grid button { height: 44px; border-radius: 999px; font-weight: 600; font-size: 13px; }
    .a { background: #e8e0ff; color: #4c3a8a; }
    .b { background: #dce8ff; color: #2a4a8a; }
    .c { background: #dff5e4; color: #2a6a3a; }
    .d { background: #ffe0ea; color: #8a2a4a; }`,
    body: `
      <div class="ms">
        <h3 class="mw-a">Question for a student</h3>
        <div class="sub mw-a">Multi-select</div>
        <div class="grid mw-b">
          <button class="a">Quiet hours</button><button class="b">Shared chores</button>
          <button class="c">Guests OK</button><button class="d">Pets</button>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("multi-select-pills"), (gsap, tl, root) => {
      tl.from(root.querySelector(".ms"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from(root.querySelectorAll(".grid button"), { scale: 0.85, opacity: 0, stagger: 0.08, duration: 0.4, ease: "back.out(1.5)" }, 0.15)
        .to(root.querySelector(".a"), { scale: 1.04, duration: 0.25, yoyo: true, repeat: 1 }, 0.7)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "glass-music-player.html",
  meta: { id: "glass-music-player", title: "Glass Music Player", blurb: "Frosted player with scrubber", ref: "ef1cfc…" },
  html: shell({
    id: "glass-music-player",
    title: "Glass Music Player",
    theme: "music",
    style: `
    .wrap { position: relative; width: min(420px, 94vw); }
    .float {
      position: absolute; right: 18px; top: -36px; width: 72px; height: 72px; border-radius: 18px;
      background: radial-gradient(circle at 30% 30%, #ff8ec8, #c0267a 60%, #6b1a4a); transform: rotate(8deg);
      box-shadow: var(--shadow-float); border: 2px solid rgba(255,255,255,.35);
    }
    .gp {
      display: flex; align-items: center; gap: 14px; padding: 14px 18px 14px 14px; border-radius: 28px;
      background: linear-gradient(110deg, rgba(255,220,230,.72), rgba(255,240,235,.55));
      backdrop-filter: blur(18px); border: 1px solid rgba(255,255,255,.45); box-shadow: 0 20px 50px rgba(0,0,0,.35);
    }
    .art { width: 64px; height: 64px; border-radius: 14px; background: linear-gradient(145deg, #3a6a9a, #e8a0c0 50%, #2a4060); position: relative; flex-shrink: 0; }
    .play { position: absolute; right: -6px; bottom: -6px; width: 28px; height: 28px; border-radius: 50%; background: #fff; color: var(--magenta); display: grid; place-items: center; font-size: 11px; box-shadow: var(--shadow-sm); }
    .meta { flex: 1; min-width: 0; }
    .genre { font-size: 11px; letter-spacing: .08em; color: #5a3a4a; margin-bottom: 2px; }
    .title { font-size: 18px; font-weight: 800; letter-spacing: .04em; }
    .artist { font-size: 13px; color: #3a2a32; margin-bottom: 10px; }
    .scrub { position: relative; height: 4px; background: rgba(0,0,0,.12); border-radius: 999px; }
    .scrub i { display: block; height: 100%; width: 0; background: var(--magenta); border-radius: inherit; }
    .time { position: absolute; top: -22px; right: 0; background: #fff; border-radius: 999px; padding: 2px 8px; font-size: 10px; font-weight: 600; box-shadow: var(--shadow-sm); }`,
    body: `
      <div class="wrap">
        <div class="float mw-f"></div>
        <div class="gp">
          <div class="art mw-a"><button class="play">▶</button></div>
          <div class="meta">
            <div class="genre mw-b">◆ HIPHOP</div>
            <div class="title mw-b">PARANOYA</div>
            <div class="artist mw-b">Koorosh</div>
            <div class="scrub mw-c"><i id="fill"></i><span class="time" id="t">0:00 / 3:20</span></div>
          </div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("glass-music-player"), (gsap, tl, root) => {
      const t = { s: 0 };
      tl.from(root.querySelector(".gp"), { y: 24, opacity: 0, duration: 0.55, ease: "power3.out" })
        .from(root.querySelector(".mw-f"), { y: 40, rotate: 20, opacity: 0, duration: 0.55, ease: "back.out(1.4)" }, 0.15)
        .from(root.querySelectorAll(".mw-b"), { y: 10, opacity: 0, stagger: 0.06, duration: 0.35 }, 0.25)
        .to(root.querySelector("#fill"), { width: "68%", duration: 1.4, ease: "none" }, 0.3)
        .to(t, { s: 135, duration: 1.4, ease: "none", onUpdate: () => {
          const s = Math.round(t.s); const m = Math.floor(s/60); const r = s % 60;
          root.querySelector("#t").textContent = m + ":" + String(r).padStart(2,"0") + " / 3:20";
        }}, 0.3)
        .to({}, { duration: 0.9 });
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
  <title>widgets-set-2 · Motion Widgets</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="shared/tokens.css" />
  <link rel="stylesheet" href="shared/base.css" />
</head>
<body class="gallery-body">
  <main class="gallery">
    <h1>widgets-set-2</h1>
    <p class="lede">Reusable HTML motion widgets from the set-2 reference boards — fitness, collaboration, AppSec, housing, and glass music. Same contract as set-1: GSAP timelines on <code>window.__timelines[id]</code>.</p>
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
writeFileSync(join(__dir, "catalog.json"), JSON.stringify({ set: "widgets-set-2", widgets: catalog }, null, 2) + "\n");

const readme = `# widgets-set-2 — Motion Widgets

Self-contained HTML motion widgets derived from \`widgets/widgets-set-2/\` reference screenshots.

## Open

\`\`\`bash
open widgets/widgets-set-2/widgets/index.html
\`\`\`

## Contract

Same as set-1: \`.widget\` + \`data-widget-id\`, paused GSAP on \`window.__timelines[<id>]\`, \`?seek=1\` to hold.

## Regenerating

\`\`\`bash
node widgets/widgets-set-2/widgets/_generate.mjs
\`\`\`

## Catalog

${catalog.map((c) => `- **${c.title}** (\`${c.id}\`) — ${c.blurb} · ref ${c.ref}`).join("\n")}
`;

writeFileSync(join(__dir, "README.md"), readme);
console.log(`\n${catalog.length} widgets + index + README`);
