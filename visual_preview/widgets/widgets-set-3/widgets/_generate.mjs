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
  <title>${title} · widgets-set-3</title>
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
    <div class="widget" id="${id}" data-widget-id="${id}" data-ref-set="widgets-set-3">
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
  file: "todays-activity.html",
  meta: { id: "todays-activity", title: "Today's Activity", blurb: "Views / clicks / CTR / subs metrics row", ref: "10.19.43" },
  html: shell({
    id: "todays-activity",
    title: "Today's Activity",
    theme: "dots",
    style: `
    .ta { width: min(560px, 96vw); background: #fff; border-radius: 28px; padding: 20px 22px; box-shadow: var(--shadow); }
    .top { display: flex; align-items: center; gap: 12px; margin-bottom: 18px; }
    .avatar { width: 40px; height: 40px; border-radius: 50%; background: linear-gradient(145deg,#f0a070,#c45c2c); }
    .pill { display: inline-flex; align-items: center; gap: 8px; height: 36px; padding: 0 14px 0 6px; border-radius: 999px; background: var(--lime-soft); font-weight: 600; font-size: 14px; }
    .pill i { width: 26px; height: 26px; border-radius: 50%; background: #1a1a1a; color: #fff; display: grid; place-items: center; font-size: 12px; }
    .star { margin-left: auto; width: 36px; height: 36px; border-radius: 12px; background: var(--lime); display: grid; place-items: center; font-weight: 800; }
    .metrics { display: grid; grid-template-columns: repeat(4, 1fr); }
    .metrics div { padding: 0 12px; border-left: 1px solid var(--line); }
    .metrics div:first-child { border-left: 0; padding-left: 0; }
    .metrics label { display: block; font-size: 12px; color: var(--muted); margin-bottom: 4px; }
    .metrics strong { display: block; font-size: 22px; letter-spacing: -0.02em; }
    .metrics span { font-size: 12px; color: var(--muted); }`,
    body: `
      <div class="ta">
        <div class="top mw-a"><div class="avatar"></div><div class="pill"><i>↑</i> Today's activity</div><button class="star" aria-label="Action">✱</button></div>
        <div class="metrics mw-b">
          <div><label>Views</label><strong id="v">0</strong><span>+73%</span></div>
          <div><label>Clicks</label><strong id="c">0</strong><span>+65%</span></div>
          <div><label>CTR</label><strong id="ctr">0%</strong><span>+2%</span></div>
          <div><label>Subs</label><strong id="s">0</strong><span>+8%</span></div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("todays-activity"), (gsap, tl, root, { countUp }) => {
      const v = countUp(root.querySelector("#v"), 1.34, { decimals: 2, suffix: "k" });
      const c = countUp(root.querySelector("#c"), 1.02, { decimals: 2, suffix: "k" });
      const ctr = countUp(root.querySelector("#ctr"), 65, { suffix: "%" });
      const s = countUp(root.querySelector("#s"), 7810);
      tl.from(root.querySelector(".ta"), { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelector(".pill"), { x: -16, opacity: 0, duration: 0.4 }, 0.1)
        .to(v.proxy, { v: 1.34, duration: 0.9, ease: "power2.out", onUpdate: v.apply }, 0.2)
        .to(c.proxy, { v: 1.02, duration: 0.9, ease: "power2.out", onUpdate: c.apply }, 0.25)
        .to(ctr.proxy, { v: 65, duration: 0.9, ease: "power2.out", onUpdate: ctr.apply }, 0.3)
        .to(s.proxy, { v: 7810, duration: 0.9, ease: "power2.out", onUpdate: s.apply }, 0.35)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "weather-temp.html",
  meta: { id: "weather-temp", title: "Weather Temp", blurb: "°F/°C toggle + big temperature", ref: "10.22.46" },
  html: shell({
    id: "weather-temp",
    title: "Weather Temp",
    theme: "yellow",
    style: `
    .wt { width: min(260px, 88vw); aspect-ratio: 1; background: #fff; border-radius: 28px; padding: 28px 22px; box-shadow: var(--shadow); display: flex; flex-direction: column; align-items: center; justify-content: space-between; text-align: center; }
    .tog { position: relative; width: 88px; height: 34px; border-radius: 999px; background: #f0f0f0; display: flex; align-items: center; justify-content: space-between; padding: 0 12px; font-size: 13px; font-weight: 600; color: var(--muted); }
    .knob { position: absolute; top: 3px; left: 3px; width: 28px; height: 28px; border-radius: 50%; background: #fff; box-shadow: var(--shadow-sm); }
    .temp { font-size: 72px; font-weight: 800; letter-spacing: -0.04em; line-height: 1; }
    .temp small { font-size: 32px; vertical-align: super; }
    .loc { font-size: 16px; }`,
    body: `
      <div class="wt">
        <div class="tog mw-a"><span>°F</span><span>°C</span><div class="knob" id="knob"></div></div>
        <div class="temp mw-b"><span id="t">0</span><small>°</small></div>
        <div class="loc mw-c">Chandler, Arizona</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("weather-temp"), (gsap, tl, root, { countUp }) => {
      const t = countUp(root.querySelector("#t"), 25);
      tl.from(root.querySelector(".wt"), { scale: 0.9, opacity: 0, duration: 0.5, ease: "back.out(1.5)" })
        .to(root.querySelector("#knob"), { x: 54, duration: 0.45, ease: "power2.out" }, 0.2)
        .to(t.proxy, { v: 25, duration: 0.9, ease: "power2.out", onUpdate: t.apply }, 0.25)
        .from(root.querySelector(".mw-c"), { opacity: 0, y: 8, duration: 0.3 }, 0.45)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "expenses-gauge.html",
  meta: { id: "expenses-gauge", title: "Expenses Gauge", blurb: "Spent gauge + meal tags", ref: "10.24.39" },
  html: shell({
    id: "expenses-gauge",
    title: "Expenses Gauge",
    theme: "lime",
    style: `
    .ex { width: min(280px, 90vw); background: #fff; border-radius: 24px; padding: 18px; box-shadow: var(--shadow); position: relative; }
    .top { display: flex; justify-content: space-between; margin-bottom: 8px; font-weight: 700; }
    .top a { color: var(--green-mid); font-size: 13px; font-weight: 600; text-decoration: none; }
    .gauge { position: relative; width: 200px; height: 120px; margin: 0 auto 12px; }
    .gauge svg { width: 100%; height: 100%; overflow: visible; }
    .val { position: absolute; left: 0; right: 0; bottom: 6px; text-align: center; }
    .val small { display: block; font-size: 11px; letter-spacing: .08em; color: var(--muted); }
    .val strong { font-size: 26px; }
    .tags { display: flex; gap: 8px; justify-content: center; }
    .tags span { height: 28px; padding: 0 12px; border-radius: 999px; font-size: 12px; font-weight: 600; display: grid; place-items: center; }
    .tags .a { background: var(--green-deep); color: #fff; }
    .tags .b { background: #c8efb8; color: var(--green-deep); }
    .plus { position: absolute; left: 18px; bottom: -14px; width: 36px; height: 36px; border-radius: 50%; background: #fff; box-shadow: var(--shadow-sm); display: grid; place-items: center; font-size: 12px; font-weight: 700; }`,
    body: `
      <div class="ex">
        <div class="top mw-a"><span>Expenses</span><a href="#">See all ›</a></div>
        <div class="gauge mw-b">
          <svg viewBox="0 0 200 120">
            <path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="#e8f5e0" stroke-width="16" stroke-linecap="round"/>
            <path id="arc" d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="url(#eg)" stroke-width="16" stroke-linecap="round"/>
            <defs><linearGradient id="eg" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#86efac"/><stop offset="55%" stop-color="#f5d76e"/><stop offset="100%" stop-color="#f5a623"/></linearGradient></defs>
            <line id="needle" x1="100" y1="100" x2="100" y2="40" stroke="#1a2a1a" stroke-width="3" stroke-linecap="round"/>
          </svg>
          <div class="val"><small>SPENT</small><strong>$<span id="amt">0</span></strong></div>
        </div>
        <div class="tags mw-c"><span class="a">Lunch</span><span class="b">Breakfast</span></div>
        <div class="plus mw-d">+4</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("expenses-gauge"), (gsap, tl, root, { countUp }) => {
      const arc = root.querySelector("#arc");
      const len = arc.getTotalLength();
      gsap.set(arc, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set("#needle", { transformOrigin: "100px 100px", rotate: -90 });
      const amt = countUp(root.querySelector("#amt"), 387.54, { decimals: 2 });
      tl.from(root.querySelector(".ex"), { y: 18, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(arc, { strokeDashoffset: len * 0.35, duration: 1.1, ease: "power2.out" }, 0.15)
        .to("#needle", { rotate: 28, duration: 1.1, ease: "power2.out" }, 0.15)
        .to(amt.proxy, { v: 387.54, duration: 1.1, ease: "power2.out", onUpdate: amt.apply }, 0.15)
        .from(root.querySelector(".mw-d"), { scale: 0, duration: 0.35, ease: "back.out(2)" }, 0.7)
        .to({}, { duration: 1.1 });
    });`,
  }),
});

widgets.push({
  file: "healthy-meal-plan.html",
  meta: { id: "healthy-meal-plan", title: "Healthy Meal Plan", blurb: "Green meal plan card with diet tags", ref: "10.24.39" },
  html: shell({
    id: "healthy-meal-plan",
    title: "Healthy Meal Plan",
    theme: "lime",
    style: `
    .hm { width: min(300px, 90vw); background: #4a9a5a; color: #fff; border-radius: 24px; padding: 28px 22px 20px; box-shadow: var(--shadow); position: relative; }
    .pet { position: absolute; top: -12px; left: 18px; height: 28px; padding: 0 12px; border-radius: 999px; background: var(--green-deep); font-size: 12px; font-weight: 600; display: inline-flex; align-items: center; gap: 6px; }
    .title { font-size: 28px; font-weight: 800; line-height: 1.15; letter-spacing: -0.02em; margin: 10px 0 28px; max-width: 10ch; }
    .foot { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .foot span { height: 28px; padding: 0 12px; border-radius: 999px; border: 1.5px solid rgba(255,255,255,.7); font-size: 12px; font-weight: 600; display: grid; place-items: center; }
    .go { margin-left: auto; width: 36px; height: 36px; border-radius: 50%; background: var(--green-deep); display: grid; place-items: center; }`,
    body: `
      <div class="hm">
        <div class="pet mw-a">🐾 Pet-friendly</div>
        <div class="title mw-b">Healthy eating meal plan</div>
        <div class="foot mw-c"><span>Meatless</span><span>Vegan</span><span>Sugar-free</span><button class="go" aria-label="Open">→</button></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("healthy-meal-plan"), (gsap, tl, root) => {
      tl.from(root.querySelector(".hm"), { y: 22, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelector(".mw-a"), { y: -12, opacity: 0, duration: 0.4, ease: "back.out(1.5)" }, 0.15)
        .from(root.querySelector(".mw-b"), { y: 12, opacity: 0, duration: 0.4 }, 0.25)
        .from(root.querySelectorAll(".foot span, .go"), { y: 10, opacity: 0, stagger: 0.06, duration: 0.35 }, 0.4)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "progress-calories.html",
  meta: { id: "progress-calories", title: "Progress Calories", blurb: "Calorie line chart with tooltip", ref: "10.24.39" },
  html: shell({
    id: "progress-calories",
    title: "Progress Calories",
    theme: "lime",
    style: `
    .pc { width: min(420px, 94vw); background: #fff; border-radius: 24px; padding: 18px 20px; box-shadow: var(--shadow); }
    .top { display: flex; justify-content: space-between; margin-bottom: 8px; }
    .top a { color: var(--green-mid); font-weight: 600; font-size: 13px; text-decoration: none; }
    .chart { position: relative; height: 160px; }
    .chart svg { width: 100%; height: 100%; }
    .tip { position: absolute; left: 38%; top: 18%; background: #fff; border-radius: 12px; padding: 10px 12px; box-shadow: var(--shadow); font-size: 12px; width: 160px; }
    .tip strong { display: block; font-size: 15px; margin-bottom: 2px; }
    .warn { margin-top: 8px; background: #fff6d6; border-radius: 8px; padding: 6px 8px; font-size: 11px; color: #6a5a20; }
    .axis { display: flex; justify-content: space-between; color: var(--muted); font-size: 10px; margin-top: 6px; }`,
    body: `
      <div class="pc">
        <div class="top mw-a"><strong>Progress</strong><a href="#">Cal</a></div>
        <div class="chart mw-b">
          <svg viewBox="0 0 360 140" fill="none">
            <path id="line" d="M10 100 C50 95, 70 70, 100 75 S150 110, 180 40 240 50, 280 70 330 90, 350 60" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
            <circle cx="180" cy="40" r="5" fill="#4ade80"/>
          </svg>
          <div class="tip mw-c"><strong>2'040 cal</strong>Aug 23 Tuesday<div class="warn">🔥 A bit high, but still all good for this month</div></div>
        </div>
        <div class="axis"><span>Aug 22</span><span>Aug 23</span><span>Aug 24</span><span>Aug 25</span></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("progress-calories"), (gsap, tl, root) => {
      const path = root.querySelector("#line");
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set(root.querySelector(".tip"), { opacity: 0, y: 8 });
      tl.from(root.querySelector(".pc"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(path, { strokeDashoffset: 0, duration: 1.2, ease: "power2.out" }, 0.15)
        .to(root.querySelector(".tip"), { opacity: 1, y: 0, duration: 0.35 }, 0.7)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "recipes-stats.html",
  meta: { id: "recipes-stats", title: "Recipes Stats", blurb: "Dark slate views + likes card", ref: "10.24.39" },
  html: shell({
    id: "recipes-stats",
    title: "Recipes Stats",
    theme: "lime",
    style: `
    .rs { width: min(280px, 90vw); background: var(--green-deep); color: #dff5e0; border-radius: 22px; padding: 20px; box-shadow: var(--shadow); }
    .top { display: flex; justify-content: space-between; margin-bottom: 18px; color: #fff; }
    .top a { color: #9fe0a8; font-size: 13px; text-decoration: none; }
    .row { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; font-size: 15px; }
    .row strong { margin-left: auto; color: #fff; font-size: 20px; }`,
    body: `
      <div class="rs">
        <div class="top mw-a"><strong>Recipes</strong><a href="#">View All ›</a></div>
        <div class="row mw-b"><span>👁 Total views</span><strong id="v">0</strong></div>
        <div class="row mw-c"><span>👍 Total likes</span><strong id="l">0</strong></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("recipes-stats"), (gsap, tl, root, { countUp }) => {
      const v = countUp(root.querySelector("#v"), 237);
      const l = countUp(root.querySelector("#l"), 149);
      tl.from(root.querySelector(".rs"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(v.proxy, { v: 237, duration: 0.9, ease: "power2.out", onUpdate: v.apply }, 0.15)
        .to(l.proxy, { v: 149, duration: 0.9, ease: "power2.out", onUpdate: l.apply }, 0.25)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "calories-summary.html",
  meta: { id: "calories-summary", title: "Calories Summary", blurb: "Consumed vs goal with deltas", ref: "10.24.39" },
  html: shell({
    id: "calories-summary",
    title: "Calories Summary",
    theme: "lime",
    style: `
    .cs { width: min(280px, 90vw); background: #fff; border-radius: 20px; padding: 16px 18px; box-shadow: var(--shadow-sm); }
    .top { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
    .chip { height: 22px; padding: 0 8px; border-radius: 999px; background: #dff5e0; color: var(--green-mid); font-size: 11px; font-weight: 700; display: grid; place-items: center; }
    .pct { margin-left: auto; color: var(--green-mid); font-size: 13px; font-weight: 700; }
    .amt { font-size: 22px; font-weight: 800; letter-spacing: -0.02em; }`,
    body: `
      <div class="cs">
        <div class="top mw-a"><strong>Calories</strong><span class="chip">2.3%</span><span class="pct">26%</span></div>
        <div class="amt mw-b"><span id="a">0</span> / 13,970</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("calories-summary"), (gsap, tl, root, { countUp }) => {
      const a = countUp(root.querySelector("#a"), 3948);
      tl.from(root.querySelector(".cs"), { y: 14, opacity: 0, duration: 0.4, ease: "power3.out" })
        .to(a.proxy, { v: 3948, duration: 1, ease: "power2.out", onUpdate: a.apply }, 0.1)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "food-item.html",
  meta: { id: "food-item", title: "Food Item", blurb: "½ Banana fruit chip", ref: "10.24.39" },
  html: shell({
    id: "food-item",
    title: "Food Item",
    theme: "lime",
    style: `
    .fi { width: min(260px, 88vw); display: flex; align-items: center; justify-content: space-between; gap: 16px; background: #fff; border-radius: 20px; padding: 14px 16px; box-shadow: var(--shadow-sm); }
    .fi strong { display: block; font-size: 16px; }
    .fi span { color: var(--muted); font-size: 13px; }
    .ban { width: 56px; height: 40px; border-radius: 12px; background: linear-gradient(145deg, #ffe566, #f5c542); position: relative; }
    .ban::before, .ban::after { content: ""; position: absolute; width: 18px; height: 28px; border-radius: 40% 40% 45% 45%; background: #f5d76e; top: 6px; box-shadow: inset -2px 0 #e6b800; }
    .ban::before { left: 10px; transform: rotate(-12deg); }
    .ban::after { right: 10px; transform: rotate(12deg); }`,
    body: `
      <div class="fi">
        <div class="mw-a"><strong>½ Banana</strong><span>Fruits</span></div>
        <div class="ban mw-b" aria-hidden="true"></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("food-item"), (gsap, tl, root) => {
      tl.from(root.querySelector(".fi"), { x: -16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from(root.querySelector(".mw-b"), { scale: 0.7, rotate: -10, duration: 0.45, ease: "back.out(1.6)" }, 0.1)
        .to({}, { duration: 1.4 });
    });`,
  }),
});

widgets.push({
  file: "recipe-video.html",
  meta: { id: "recipe-video", title: "Recipe Video", blurb: "Video player overlay for recipe", ref: "10.24.39" },
  html: shell({
    id: "recipe-video",
    title: "Recipe Video",
    theme: "lime",
    style: `
    .rv { width: min(320px, 92vw); border-radius: 22px; overflow: hidden; position: relative; aspect-ratio: 16/10; box-shadow: var(--shadow);
      background: linear-gradient(160deg, #6a8a6a, #c4d4b0 45%, #3a5a4a); color: #fff; }
    .chili { position: absolute; top: -10px; left: 14px; width: 36px; height: 36px; border-radius: 50%; background: var(--green); display: grid; place-items: center; box-shadow: var(--shadow-sm); z-index: 2; }
    .meta { position: absolute; top: 16px; left: 16px; right: 60px; }
    .meta strong { display: block; font-size: 16px; text-shadow: 0 2px 8px rgba(0,0,0,.3); }
    .meta span { font-size: 12px; opacity: .85; }
    .time { position: absolute; top: 16px; right: 16px; font-size: 12px; font-weight: 600; }
    .pause { position: absolute; left: 16px; bottom: 48px; font-size: 18px; }
    .bar { position: absolute; left: 0; right: 0; bottom: 0; padding: 12px 16px; background: rgba(0,0,0,.35); backdrop-filter: blur(6px); font-size: 13px; font-weight: 600; }`,
    body: `
      <div class="rv">
        <div class="chili mw-a">🌶</div>
        <div class="meta mw-b"><strong>Sweet Potato Bowl</strong><span>by #emma_williams</span></div>
        <div class="time mw-b">34:30</div>
        <div class="pause mw-c">⏸</div>
        <div class="bar mw-d">$14.99 | 129 Cal | 12 min</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("recipe-video"), (gsap, tl, root) => {
      tl.from(root.querySelector(".rv"), { scale: 0.94, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelector(".mw-a"), { scale: 0, duration: 0.4, ease: "back.out(2)" }, 0.2)
        .from(root.querySelectorAll(".mw-b"), { y: -10, opacity: 0, stagger: 0.06, duration: 0.35 }, 0.25)
        .from(root.querySelector(".mw-d"), { y: 20, opacity: 0, duration: 0.4 }, 0.4)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "notes-folder.html",
  meta: { id: "notes-folder", title: "Notes Folder", blurb: "Glass folder with memo sheets", ref: "2841a8…" },
  html: shell({
    id: "notes-folder",
    title: "Notes Folder",
    style: `
    .nf { width: min(240px, 86vw); aspect-ratio: 1; border-radius: 36px; padding: 22px; position: relative; overflow: hidden;
      background: linear-gradient(145deg, var(--folder), var(--peach)); box-shadow: var(--shadow-float); color: #fff; }
    .sheets { position: absolute; top: 28px; left: 28px; right: 28px; height: 55%; }
    .sheet { position: absolute; left: 0; right: 0; height: 70%; background: #fff; border-radius: 12px; padding: 14px; box-shadow: 0 8px 16px rgba(0,0,0,.12); }
    .sheet:nth-child(1) { transform: rotate(-6deg); top: 0; }
    .sheet:nth-child(2) { transform: rotate(2deg); top: 8px; }
    .sheet:nth-child(3) { transform: rotate(7deg); top: 16px; }
    .sheet i { display: block; height: 6px; background: #e8e8ee; border-radius: 3px; margin-bottom: 8px; }
    .sheet i:nth-child(2) { width: 70%; }
    .sheet i:nth-child(3) { width: 55%; }
    .glass { position: absolute; left: 0; right: 0; bottom: 0; height: 58%;
      background: linear-gradient(180deg, rgba(255,255,255,.15), rgba(255,255,255,.35));
      backdrop-filter: blur(10px); border-top: 1px solid rgba(255,255,255,.35); }
    .meta { position: absolute; left: 22px; bottom: 22px; z-index: 2; }
    .meta strong { display: block; font-size: 22px; }
    .meta span { font-size: 12px; opacity: .9; }
    .gear { position: absolute; right: 22px; bottom: 22px; z-index: 2; opacity: .9; }`,
    body: `
      <div class="nf">
        <div class="sheets mw-a">
          <div class="sheet"><i></i><i></i><i></i></div>
          <div class="sheet"><i></i><i></i><i></i></div>
          <div class="sheet"><i></i><i></i><i></i></div>
        </div>
        <div class="glass"></div>
        <div class="meta mw-b"><strong>Notes</strong><span>Memos & Journalism</span></div>
        <div class="gear mw-c">⚙</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("notes-folder"), (gsap, tl, root) => {
      tl.from(root.querySelector(".nf"), { scale: 0.85, opacity: 0, duration: 0.55, ease: "back.out(1.6)" })
        .from(root.querySelectorAll(".sheet"), { y: 30, opacity: 0, stagger: 0.08, duration: 0.45, ease: "power2.out" }, 0.15)
        .to(root.querySelectorAll(".sheet"), { y: -6, stagger: 0.05, duration: 0.35, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.7)
        .to(root.querySelector(".mw-c"), { rotate: 90, duration: 0.5, ease: "power2.out" }, 0.9)
        .to({}, { duration: 1 });
    });`,
  }),
});

widgets.push({
  file: "profile-available.html",
  meta: { id: "profile-available", title: "Profile Available", blurb: "Hire-me profile with creativity bar", ref: "3828d5…" },
  html: shell({
    id: "profile-available",
    title: "Profile Available",
    theme: "dark",
    style: `
    .pa { width: min(320px, 92vw); position: relative; padding-bottom: 42px; }
    .card { position: relative; z-index: 2; background: #1a1a1a; border-radius: 28px; padding: 20px; color: #fff; box-shadow: var(--shadow-float); }
    .status { display: flex; justify-content: space-between; color: #888; font-size: 12px; margin-bottom: 16px; }
    .dot { display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: #4caf50; margin-right: 6px; }
    .who { display: flex; gap: 12px; align-items: center; margin-bottom: 16px; }
    .who .avatar { width: 52px; height: 52px; border-radius: 50%; background: linear-gradient(145deg,#8a7,#456); }
    .who strong { display: block; font-size: 18px; }
    .who span { color: #888; font-size: 13px; }
    .acts { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    .acts button { height: 42px; border-radius: 999px; background: #2a2a2a; color: #ddd; font-size: 13px; font-weight: 600; }
    .bar { position: absolute; left: 10px; right: 10px; bottom: 0; height: 70px; border-radius: 22px; background: var(--orange); z-index: 1;
      display: flex; align-items: flex-end; justify-content: center; padding-bottom: 12px; color: #111; font-size: 13px; font-weight: 700; gap: 6px; }`,
    body: `
      <div class="pa">
        <div class="card mw-a">
          <div class="status"><span><i class="dot"></i>Available for work</span><span>🕐 09:35 PM</span></div>
          <div class="who"><div class="avatar"></div><div><strong>Laurence Watkins</strong><span>Salesforce Developer</span></div></div>
          <div class="acts"><button>+ Hire me</button><button>⧉ Copy Email</button></div>
        </div>
        <div class="bar mw-b">⚡ Currently high on Creativity</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("profile-available"), (gsap, tl, root) => {
      tl.from(root.querySelector(".mw-b"), { y: -20, opacity: 0, duration: 0.4, ease: "power3.out" })
        .from(root.querySelector(".mw-a"), { y: 24, opacity: 0, duration: 0.55, ease: "power3.out" }, 0.1)
        .to(root.querySelector(".dot"), { scale: 1.4, opacity: 0.5, yoyo: true, repeat: 3, duration: 0.35 }, 0.5)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "task-manager-card.html",
  meta: { id: "task-manager-card", title: "Task Manager Card", blurb: "Notched daily notes file count", ref: "b269c8…" },
  html: shell({
    id: "task-manager-card",
    title: "Task Manager Card",
    theme: "dark",
    style: `
    .tm { width: min(260px, 88vw); aspect-ratio: 1; border-radius: 36px; overflow: hidden; border: 4px solid #000; position: relative; box-shadow: var(--shadow-float);
      background: radial-gradient(circle at 30% 20%, #ff6a3a, #8a1010 50%, #1a0505); color: #fff; }
    .label { position: absolute; top: 18px; right: 18px; text-align: right; font-size: 13px; line-height: 1.3; }
    .body { position: absolute; left: 0; right: 0; bottom: 0; height: 58%; background: #121212;
      clip-path: polygon(0 18%, 42% 18%, 55% 0, 100% 0, 100% 100%, 0 100%); padding: 36px 20px 20px; display: flex; flex-direction: column; }
    .body h3 { font-size: 20px; }
    .body p { color: #a0a0a0; font-size: 12px; margin-bottom: auto; }
    .foot { display: flex; justify-content: space-between; align-items: baseline; }
    .foot strong { font-size: 36px; }
    .foot strong span { font-size: 14px; color: #a0a0a0; font-weight: 500; margin-left: 4px; }
    .foot em { font-style: normal; font-size: 12px; color: #ccc; }`,
    body: `
      <div class="tm">
        <div class="label mw-a">Task Manager<br/>Card Design</div>
        <div class="body mw-b">
          <h3>Daily Notes</h3>
          <p>Memos & Journaling</p>
          <div class="foot"><strong id="n">0</strong><em>1630 Notes</em></div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("task-manager-card"), (gsap, tl, root, { countUp }) => {
      const n = countUp(root.querySelector("#n"), 16);
      // append " Files" via onUpdate wrapper
      const el = root.querySelector("#n");
      const apply = () => { el.innerHTML = Math.round(n.proxy.v) + ' <span>Files</span>'; };
      tl.from(root.querySelector(".tm"), { scale: 0.9, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelector(".mw-b"), { y: 40, duration: 0.55, ease: "power3.out" }, 0.15)
        .to(n.proxy, { v: 16, duration: 0.9, ease: "power2.out", onUpdate: apply }, 0.35)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "candidate-insights.html",
  meta: { id: "candidate-insights", title: "Candidate Insights", blurb: "Recruiting sheet with fit tags", ref: "e520ed…" },
  html: shell({
    id: "candidate-insights",
    title: "Candidate Insights",
    style: `
    .ci { width: min(300px, 90vw); position: relative; padding-top: 48px; }
    .stack { position: absolute; top: 0; left: 16px; right: 16px; }
    .stack .a, .stack .b { height: 36px; border-radius: 14px; color: #fff; font-size: 13px; font-weight: 700; display: grid; place-items: center; }
    .stack .a { background: var(--purple); position: relative; z-index: 3; }
    .stack .b { background: var(--plum); margin-top: -10px; position: relative; z-index: 2; }
    .card { position: relative; z-index: 4; background: #fff; border-radius: 24px; padding: 18px; box-shadow: var(--shadow); margin-top: 8px; }
    .handle { width: 40px; height: 4px; background: #d8d8e0; border-radius: 999px; margin: 0 auto 12px; }
    .title { text-align: center; color: var(--muted); font-size: 14px; margin-bottom: 16px; }
    .who { display: flex; align-items: center; gap: 12px; margin-bottom: 14px; }
    .who .avatar { width: 44px; height: 44px; border-radius: 50%; background: linear-gradient(145deg,#c4b,#789); }
    .who strong { display: block; }
    .who span { font-size: 13px; color: var(--muted); }
    .edit { margin-left: auto; width: 32px; height: 32px; border-radius: 50%; background: #f0f0f4; display: grid; place-items: center; color: var(--muted); }
    .row { display: flex; align-items: center; gap: 10px; padding: 12px 0; border-top: 1px solid var(--line); font-size: 14px; }
    .ico { width: 28px; height: 28px; border-radius: 50%; background: #eee8ff; color: var(--purple); display: grid; place-items: center; font-size: 12px; }
    .row em { margin-left: auto; font-style: normal; color: var(--muted); }
    .tags { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 12px; }
    .tags span { height: 34px; border-radius: 999px; display: grid; place-items: center; font-size: 12px; font-weight: 600; }
    .ok { background: #e6f7ea; color: #2a7a3a; }
    .warn { background: #f0f0f4; color: var(--muted); }`,
    body: `
      <div class="ci">
        <div class="stack mw-a"><div class="a">Branded Resume</div><div class="b">ATC synced</div></div>
        <div class="card mw-b">
          <div class="handle"></div>
          <div class="title">Candidate insights</div>
          <div class="who"><div class="avatar"></div><div><strong>Jake Harrison</strong><span>Software engineer</span></div><button class="edit">✎</button></div>
          <div class="row"><span class="ico">€</span>Salary expectation<em>€75k - €95k</em></div>
          <div class="row"><span class="ico">⏱</span>Notice period<em>2 weeks</em></div>
          <div class="row"><span class="ico">💬</span>Communication<em>Clear</em></div>
          <div class="tags"><span class="ok">✓ High fit</span><span class="warn">? 2 concerns</span></div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("candidate-insights"), (gsap, tl, root) => {
      tl.from(root.querySelectorAll(".stack .a, .stack .b"), { y: -16, opacity: 0, stagger: 0.1, duration: 0.4, ease: "power3.out" })
        .from(root.querySelector(".mw-b"), { y: 30, opacity: 0, duration: 0.55, ease: "power3.out" }, 0.15)
        .from(root.querySelectorAll(".row, .tags span"), { y: 10, opacity: 0, stagger: 0.06, duration: 0.35 }, 0.4)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "summarize-cta.html",
  meta: { id: "summarize-cta", title: "Summarize CTA", blurb: "AI interview summary action card", ref: "ai-recruit" },
  html: shell({
    id: "summarize-cta",
    title: "Summarize CTA",
    style: `
    .su { width: min(280px, 90vw); background: #fff; border-radius: 28px; padding: 32px 24px 24px; text-align: center; box-shadow: var(--glow-purple), var(--shadow); }
    .icon { width: 84px; height: 84px; margin: 0 auto 20px; border-radius: 20px; background: #fff; box-shadow: 0 0 0 10px rgba(124,92,255,.08), var(--shadow-sm); position: relative; display: grid; place-items: center; }
    .icon svg { width: 60px; }
    .spark { position: absolute; color: var(--purple); font-size: 14px; }
    .l { left: -12px; top: 16px; } .r { right: -10px; bottom: 18px; }
    h2 { font-size: 20px; line-height: 1.25; margin-bottom: 20px; letter-spacing: -0.02em; }
    .cta { width: 100%; height: 48px; border-radius: 999px; background: #12121a; color: #fff; font-weight: 600; }`,
    body: `
      <div class="su">
        <div class="icon mw-a">
          <span class="spark l">✦</span>
          <svg viewBox="0 0 64 64" fill="none"><rect x="12" y="16" width="22" height="4" rx="2" fill="#c5c5d4"/><rect x="12" y="24" width="16" height="4" rx="2" fill="#c5c5d4"/><circle cx="44" cy="22" r="8" fill="#d8d8e6"/><path id="g" d="M10 40 C18 34, 26 48, 34 40 S50 34, 56 44" stroke="#7c5cff" stroke-width="3" fill="none" stroke-linecap="round"/></svg>
          <span class="spark r">✦</span>
        </div>
        <h2 class="mw-b">Generate candidate interview summary</h2>
        <button class="cta mw-c">✦ Summarize</button>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("summarize-cta"), (gsap, tl, root) => {
      const path = root.querySelector("#g");
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      tl.from(root.querySelector(".su"), { y: 24, opacity: 0, scale: 0.94, duration: 0.5, ease: "power3.out" })
        .from(root.querySelectorAll(".spark"), { scale: 0, stagger: 0.1, duration: 0.35, ease: "back.out(2)" }, 0.2)
        .to(path, { strokeDashoffset: 0, duration: 0.8, ease: "power2.out" }, 0.25)
        .from(root.querySelectorAll(".mw-b, .mw-c"), { y: 12, opacity: 0, stagger: 0.1, duration: 0.4 }, 0.4)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "privacy-first.html",
  meta: { id: "privacy-first", title: "Privacy First", blurb: "Create-account modal feature card", ref: "c00746…" },
  html: shell({
    id: "privacy-first",
    title: "Privacy First",
    style: `
    .pf { width: min(280px, 90vw); background: #fff; border: 1px solid #e5e7eb; border-radius: 20px; padding: 22px; box-shadow: var(--shadow-sm); text-align: center; }
    .modal { background: #f7f7fa; border-radius: 16px; padding: 16px; margin-bottom: 16px; text-align: left; }
    .modal h4 { font-size: 13px; margin-bottom: 10px; }
    .field { height: 28px; background: #fff; border: 1px solid #e5e7eb; border-radius: 8px; margin-bottom: 8px; }
    .btn { width: 100%; height: 34px; border-radius: 999px; background: var(--orange); color: #fff; font-weight: 700; font-size: 13px; }
    h3 { font-size: 18px; margin-bottom: 8px; }
    p { color: var(--muted); font-size: 13px; line-height: 1.4; }`,
    body: `
      <div class="pf">
        <div class="modal mw-a"><h4>Create account</h4><div class="field"></div><div class="field"></div><div class="field"></div><div class="field"></div><button class="btn">Continue</button></div>
        <h3 class="mw-b">Privacy First</h3>
        <p class="mw-c">Student data is strictly protected and never sold.</p>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("privacy-first"), (gsap, tl, root) => {
      tl.from(root.querySelector(".pf"), { y: 18, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from(root.querySelectorAll(".field, .btn"), { y: 8, opacity: 0, stagger: 0.05, duration: 0.3 }, 0.15)
        .from(root.querySelectorAll(".mw-b, .mw-c"), { y: 10, opacity: 0, stagger: 0.08, duration: 0.35 }, 0.35)
        .to({}, { duration: 1.3 });
    });`,
  }),
});

widgets.push({
  file: "encryption-connect.html",
  meta: { id: "encryption-connect", title: "Encryption Connect", blurb: "Floating shapes + Connect CTA", ref: "c00746…" },
  html: shell({
    id: "encryption-connect",
    title: "Encryption Connect",
    style: `
    .ec { width: min(280px, 90vw); background: #fff; border: 1px solid #e5e7eb; border-radius: 20px; padding: 22px; box-shadow: var(--shadow-sm); text-align: center; }
    .stage2 { height: 120px; position: relative; margin-bottom: 14px; }
    .shape { position: absolute; border-radius: 16px; }
    .gear { left: 50%; top: 40%; width: 56px; height: 56px; margin: -28px 0 0 -28px; background: #d8d8e0; border-radius: 50%; display: grid; place-items: center; font-size: 22px; }
    .star { left: 18%; top: 18%; width: 28px; height: 28px; background: #f5d76e; clip-path: polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%); border-radius: 0; }
    .drop { right: 20%; top: 22%; width: 22px; height: 28px; background: #4c83ff; border-radius: 50% 50% 50% 50% / 40% 40% 60% 60%; }
    .jag { left: 22%; bottom: 18%; width: 34px; height: 24px; background: var(--orange); clip-path: polygon(0 40%,30% 0,55% 35%,80% 10%,100% 45%,70% 100%,40% 70%,15% 100%); }
    .btn { height: 36px; padding: 0 22px; border-radius: 999px; background: var(--orange); color: #fff; font-weight: 700; margin-bottom: 14px; }
    h3 { font-size: 18px; margin-bottom: 8px; }
    p { color: var(--muted); font-size: 13px; line-height: 1.4; }`,
    body: `
      <div class="ec">
        <div class="stage2 mw-a">
          <div class="shape star"></div><div class="shape drop"></div><div class="shape jag"></div>
          <div class="gear">⚙</div>
        </div>
        <button class="btn mw-b">Connect</button>
        <h3 class="mw-c">End-to-End Encryption</h3>
        <p class="mw-d">256-bit encryption in transit and at rest.</p>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("encryption-connect"), (gsap, tl, root) => {
      tl.from(root.querySelector(".ec"), { y: 18, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from(root.querySelectorAll(".shape, .gear"), { scale: 0, stagger: 0.08, duration: 0.4, ease: "back.out(1.8)" }, 0.15)
        .to(root.querySelector(".star"), { y: -6, yoyo: true, repeat: 3, duration: 0.4, ease: "sine.inOut" }, 0.5)
        .to(root.querySelector(".drop"), { y: 6, yoyo: true, repeat: 3, duration: 0.45, ease: "sine.inOut" }, 0.55)
        .from(root.querySelectorAll(".mw-b, .mw-c, .mw-d"), { y: 10, opacity: 0, stagger: 0.08, duration: 0.35 }, 0.4)
        .to({}, { duration: 1 });
    });`,
  }),
});

widgets.push({
  file: "no-ai-training.html",
  meta: { id: "no-ai-training", title: "No AI Training", blurb: "Dashboard lines feature card", ref: "c00746…" },
  html: shell({
    id: "no-ai-training",
    title: "No AI Training",
    style: `
    .na { width: min(280px, 90vw); background: #fff; border: 1px solid #e5e7eb; border-radius: 20px; padding: 22px; box-shadow: var(--shadow-sm); text-align: center; }
    .dash { background: #f7f7fa; border-radius: 14px; padding: 14px; margin-bottom: 16px; text-align: left; }
    .avs { display: flex; justify-content: flex-end; gap: 0; margin-bottom: 8px; }
    .avs i { width: 18px; height: 18px; border-radius: 50%; border: 2px solid #fff; margin-left: -6px; display: block; }
    .chart { height: 70px; }
    .chart svg { width: 100%; height: 100%; }
    h3 { font-size: 17px; margin-bottom: 8px; }
    p { color: var(--muted); font-size: 13px; line-height: 1.4; }`,
    body: `
      <div class="na">
        <div class="dash mw-a">
          <div class="avs"><i style="background:#4ade80"></i><i style="background:#4c83ff"></i><i style="background:#ff4d2d"></i></div>
          <div class="chart">
            <svg viewBox="0 0 220 70" fill="none">
              <path class="ln" d="M4 50 C40 48, 60 30, 90 35 S140 55, 170 25 200 20, 216 28" stroke="#4ade80" stroke-width="2"/>
              <path class="ln" d="M4 40 C35 42, 70 50, 100 38 S150 20, 180 40 205 45, 216 42" stroke="#4c83ff" stroke-width="2"/>
              <path class="ln" d="M4 55 C45 52, 80 45, 110 50 S160 60, 200 48 210 50, 216 52" stroke="#ff4d2d" stroke-width="2"/>
            </svg>
          </div>
        </div>
        <h3 class="mw-b">No Student Data in AI Training</h3>
        <p class="mw-c">Our AI does not store or learn from student information.</p>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("no-ai-training"), (gsap, tl, root) => {
      const lines = [...root.querySelectorAll(".ln")];
      lines.forEach((p) => { const len = p.getTotalLength(); gsap.set(p, { strokeDasharray: len, strokeDashoffset: len }); });
      tl.from(root.querySelector(".na"), { y: 18, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to(lines, { strokeDashoffset: 0, stagger: 0.12, duration: 1, ease: "power2.out" }, 0.2)
        .from(root.querySelectorAll(".mw-b, .mw-c"), { y: 10, opacity: 0, stagger: 0.08, duration: 0.35 }, 0.5)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "scooter-status.html",
  meta: { id: "scooter-status", title: "Scooter Status", blurb: "Nitro Ultra charging hero card", ref: "ed69cb…" },
  html: shell({
    id: "scooter-status",
    title: "Scooter Status",
    theme: "sky",
    style: `
    .ss { width: min(280px, 90vw); background: #fff; border-radius: 28px; padding: 20px; box-shadow: var(--shadow); text-align: center; }
    .top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 18px; }
    .top strong { font-size: 16px; }
    .chg { height: 28px; padding: 0 12px; border-radius: 999px; background: #e8f0ff; color: var(--blue); font-size: 12px; font-weight: 700; display: inline-flex; align-items: center; gap: 6px; }
    .dot { width: 7px; height: 7px; border-radius: 50%; background: var(--blue); }
    .bike { width: 160px; height: 110px; margin: 0 auto 14px; border-radius: 50%; background: radial-gradient(ellipse at center, #dce9ff 0%, transparent 70%); position: relative; }
    .bike::before { content: "🛴"; font-size: 64px; position: absolute; left: 50%; top: 50%; transform: translate(-50%, -45%); }
    .nav { display: inline-flex; gap: 16px; height: 28px; padding: 0 14px; border-radius: 999px; background: #2a2a32; color: #fff; align-items: center; font-size: 12px; }`,
    body: `
      <div class="ss">
        <div class="top mw-a"><strong>Nitro Ultra ▾</strong><span class="chg"><i class="dot"></i> Charging</span></div>
        <div class="bike mw-b"></div>
        <div class="nav mw-c">‹ ›</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("scooter-status"), (gsap, tl, root) => {
      tl.from(root.querySelector(".ss"), { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelector(".mw-b"), { scale: 0.85, opacity: 0, duration: 0.5, ease: "back.out(1.4)" }, 0.15)
        .to(root.querySelector(".dot"), { scale: 1.5, opacity: 0.4, yoyo: true, repeat: 4, duration: 0.35 }, 0.4)
        .to({}, { duration: 1.1 });
    });`,
  }),
});

widgets.push({
  file: "parked-map.html",
  meta: { id: "parked-map", title: "Parked Map", blurb: "Location card with map pin", ref: "ed69cb…" },
  html: shell({
    id: "parked-map",
    title: "Parked Map",
    theme: "sky",
    style: `
    .pm { width: min(340px, 94vw); display: grid; grid-template-columns: 110px 1fr; gap: 14px; background: #fff; border-radius: 24px; padding: 14px; box-shadow: var(--shadow); }
    .map { border-radius: 16px; background: linear-gradient(#e8e8ee 1px, transparent 1px) 0 0/20px 20px, linear-gradient(90deg,#e8e8ee 1px, transparent 1px) 0 0/20px 20px, #f0f4fa; position: relative; min-height: 110px; }
    .pin { position: absolute; left: 50%; top: 50%; width: 16px; height: 16px; margin: -8px 0 0 -8px; border-radius: 50%; background: var(--blue); box-shadow: 0 0 0 8px rgba(30,111,253,.2); }
    .info { display: flex; flex-direction: column; justify-content: center; position: relative; padding-right: 36px; }
    .info .ok { color: var(--blue); font-weight: 700; font-size: 13px; }
    .info strong { font-size: 28px; letter-spacing: -0.02em; margin: 2px 0 4px; }
    .info p { font-size: 12px; color: var(--muted); line-height: 1.3; }
    .go { position: absolute; right: 0; bottom: 0; width: 36px; height: 36px; border-radius: 50%; background: #e8e8ee; display: grid; place-items: center; }`,
    body: `
      <div class="pm">
        <div class="map mw-a"><div class="pin"></div></div>
        <div class="info mw-b">
          <div class="ok">Parked Safely</div>
          <strong>20 ms</strong>
          <p>5th Block, Koramangala, Bangalore.</p>
          <button class="go" aria-label="Navigate">➤</button>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("parked-map"), (gsap, tl, root) => {
      tl.from(root.querySelector(".pm"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .from(root.querySelector(".pin"), { scale: 0, duration: 0.4, ease: "back.out(2)" }, 0.2)
        .to(root.querySelector(".pin"), { boxShadow: "0 0 0 14px rgba(30,111,253,0)", duration: 0.8, repeat: 2 }, 0.4)
        .from(root.querySelectorAll(".mw-b > *"), { y: 8, opacity: 0, stagger: 0.06, duration: 0.3 }, 0.25)
        .to({}, { duration: 1 });
    });`,
  }),
});

widgets.push({
  file: "battery-range.html",
  meta: { id: "battery-range", title: "Battery Range", blurb: "Range + battery ring + drive modes", ref: "ed69cb…" },
  html: shell({
    id: "battery-range",
    title: "Battery Range",
    theme: "sky",
    style: `
    .br { width: min(300px, 90vw); background: #fff; border-radius: 24px; padding: 18px; box-shadow: var(--shadow); }
    .row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 16px; }
    .stat label { display: block; color: var(--blue); font-size: 12px; font-weight: 600; }
    .stat strong { font-size: 26px; letter-spacing: -0.02em; }
    .ring-wrap { grid-column: 2; grid-row: 1 / span 2; width: 110px; height: 110px; justify-self: end; position: relative; }
    .ring-wrap svg { width: 100%; height: 100%; transform: rotate(-90deg); }
    .ring-wrap span { position: absolute; inset: 0; display: grid; place-items: center; font-weight: 800; font-size: 22px; }
    .modes { display: flex; gap: 6px; background: #f0f2f6; border-radius: 999px; padding: 4px; }
    .modes button { flex: 1; height: 34px; border-radius: 999px; font-size: 12px; font-weight: 700; color: var(--muted); }
    .modes button.on { background: #2a2a32; color: #fff; }`,
    body: `
      <div class="br">
        <div class="row mw-a">
          <div class="stat"><label>Available Range</label><strong id="km">0</strong></div>
          <div class="stat" style="grid-column:1"><label>Time Remaining</label><strong id="hr">0</strong></div>
          <div class="ring-wrap mw-b">
            <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="#e8eefc" stroke-width="10"/><circle id="prog" cx="50" cy="50" r="40" fill="none" stroke="var(--blue)" stroke-width="10" stroke-linecap="round"/></svg>
            <span id="pct">0%</span>
          </div>
        </div>
        <div class="modes mw-c"><button>R</button><button class="on">● Parked</button><button>D</button><button>N</button></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("battery-range"), (gsap, tl, root, { countUp }) => {
      const circ = 2 * Math.PI * 40;
      gsap.set("#prog", { strokeDasharray: circ, strokeDashoffset: circ });
      const km = countUp(root.querySelector("#km"), 102, { suffix: " Km" });
      const hr = countUp(root.querySelector("#hr"), 5.3, { decimals: 1, suffix: " h" });
      const pct = countUp(root.querySelector("#pct"), 80, { suffix: "%" });
      tl.from(root.querySelector(".br"), { y: 16, opacity: 0, duration: 0.45, ease: "power3.out" })
        .to("#prog", { strokeDashoffset: circ * 0.2, duration: 1.1, ease: "power2.out" }, 0.15)
        .to(km.proxy, { v: 102, duration: 1, ease: "power2.out", onUpdate: km.apply }, 0.15)
        .to(hr.proxy, { v: 5.3, duration: 1, ease: "power2.out", onUpdate: hr.apply }, 0.2)
        .to(pct.proxy, { v: 80, duration: 1.1, ease: "power2.out", onUpdate: pct.apply }, 0.15)
        .from(root.querySelector(".modes"), { y: 10, opacity: 0, duration: 0.35 }, 0.5)
        .to({}, { duration: 1.1 });
    });`,
  }),
});

widgets.push({
  file: "motor-boot-toggles.html",
  meta: { id: "motor-boot-toggles", title: "Motor Boot Toggles", blurb: "On / Open status twin cards", ref: "ed69cb…" },
  html: shell({
    id: "motor-boot-toggles",
    title: "Motor Boot Toggles",
    theme: "sky",
    style: `
    .mb { display: flex; gap: 12px; width: min(300px, 92vw); }
    .card { flex: 1; border-radius: 22px; padding: 18px 16px; box-shadow: var(--shadow-sm); }
    .card label { display: block; font-size: 12px; font-weight: 600; margin-bottom: 8px; }
    .card strong { font-size: 22px; display: flex; align-items: center; gap: 8px; }
    .card .dot { width: 8px; height: 8px; border-radius: 50%; }
    .on { background: var(--blue); color: #fff; }
    .on label { color: rgba(255,255,255,.85); }
    .on .dot { background: #fff; }
    .open { background: #fff; }
    .open label { color: var(--blue); }
    .open .dot { background: #111; }`,
    body: `
      <div class="mb">
        <div class="card on mw-a"><label>Motor Status</label><strong><i class="dot"></i> On</strong></div>
        <div class="card open mw-b"><label>Boot Status</label><strong><i class="dot"></i> Open</strong></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("motor-boot-toggles"), (gsap, tl, root) => {
      tl.from(root.querySelectorAll(".card"), { y: 18, opacity: 0, stagger: 0.1, duration: 0.45, ease: "back.out(1.4)" })
        .to(root.querySelectorAll(".dot"), { scale: 1.4, yoyo: true, repeat: 3, duration: 0.3, stagger: 0.05 }, 0.4)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "sales-bars-orange.html",
  meta: { id: "sales-bars-orange", title: "Sales Bars Orange", blurb: "Orange glass daily sales bars", ref: "30646e…" },
  html: shell({
    id: "sales-bars-orange",
    title: "Sales Bars Orange",
    theme: "dark",
    style: `
    .sb { width: min(240px, 86vw); aspect-ratio: 1; border-radius: 26px; padding: 22px; color: #fff;
      background: linear-gradient(160deg, #ff9a3d, #f5c542); box-shadow: 0 0 40px rgba(255,154,61,.4); display: flex; flex-direction: column; }
    .amt { font-size: 28px; font-weight: 700; }
    .bars { flex: 1; display: flex; align-items: flex-end; gap: 5px; padding: 18px 0 12px; }
    .bars i { flex: 1; display: block; border-radius: 4px; background: rgba(255,255,255,.75); height: var(--h); transform-origin: bottom; }
    .lbl { font-size: 12px; opacity: .9; }`,
    body: `
      <div class="sb">
        <div class="amt mw-a" id="amt">$ 0</div>
        <div class="bars mw-b">${[35,55,40,70,48,82,60,90,52,75,45,68].map(h=>`<i style="--h:${h}%"></i>`).join("")}</div>
        <div class="lbl mw-c">Sales by Day</div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("sales-bars-orange"), (gsap, tl, root, { countUp }) => {
      const amt = countUp(root.querySelector("#amt"), 1587, { prefix: "$ " });
      gsap.set(root.querySelectorAll(".bars i"), { scaleY: 0 });
      tl.from(root.querySelector(".sb"), { scale: 0.9, opacity: 0, duration: 0.5, ease: "power3.out" })
        .to(amt.proxy, { v: 1587, duration: 0.9, ease: "power2.out", onUpdate: amt.apply }, 0.1)
        .to(root.querySelectorAll(".bars i"), { scaleY: 1, stagger: 0.04, duration: 0.45, ease: "power2.out" }, 0.2)
        .to({}, { duration: 1.2 });
    });`,
  }),
});

widgets.push({
  file: "travel-story-grid.html",
  meta: { id: "travel-story-grid", title: "Travel Story Grid", blurb: "Staggered vertical photo tiles", ref: "gif1" },
  html: shell({
    id: "travel-story-grid",
    title: "Travel Story Grid",
    theme: "travel",
    style: `
    .ts { width: min(360px, 94vw); background: #fff; border-radius: 18px; padding: 28px 24px 24px; box-shadow: var(--shadow-float); text-align: center; }
    .logo { font-weight: 800; letter-spacing: -0.02em; margin-bottom: 10px; }
    h2 { font-size: 22px; letter-spacing: .04em; margin-bottom: 6px; }
    .sub { color: var(--muted); font-size: 13px; margin-bottom: 18px; }
    .grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
    .tile { aspect-ratio: 1; border-radius: 4px; overflow: hidden; position: relative; background: #ddd; }
    .tile .strip { position: absolute; inset: 0; display: flex; flex-direction: column; }
    .tile .strip span { flex: 0 0 100%; background-size: cover; background-position: center; }
    .t1 .a { background: linear-gradient(160deg,#f5a623,#c45c2c); }
    .t1 .b { background: linear-gradient(160deg,#2a6b8a,#7ec8e3); }
    .t2 .a { background: linear-gradient(160deg,#8a6a3a,#d4b48a); }
    .t2 .b { background: linear-gradient(160deg,#3a7a4a,#9ad4a0); }
    .t3 .a { background: linear-gradient(160deg,#1a4a6a,#4ab0d4); }
    .t3 .b { background: linear-gradient(160deg,#6a3a8a,#d4a0e0); }`,
    body: `
      <div class="ts">
        <div class="logo mw-a">contiki</div>
        <h2 class="mw-a">LIFE ON THE ROAD</h2>
        <div class="sub mw-a">Dive in to the story that our travellers are telling</div>
        <div class="grid">
          <div class="tile t1 mw-b"><div class="strip" id="s1"><span class="a"></span><span class="b"></span></div></div>
          <div class="tile t2 mw-c"><div class="strip" id="s2"><span class="a"></span><span class="b"></span></div></div>
          <div class="tile t3 mw-d"><div class="strip" id="s3"><span class="a"></span><span class="b"></span></div></div>
        </div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("travel-story-grid"), (gsap, tl, root) => {
      tl.from(root.querySelector(".ts"), { y: 20, opacity: 0, duration: 0.5, ease: "power3.out" })
        .from(root.querySelectorAll(".mw-a"), { y: 10, opacity: 0, stagger: 0.06, duration: 0.35 }, 0.1)
        .from(root.querySelectorAll(".tile"), { y: 24, opacity: 0, stagger: 0.1, duration: 0.4 }, 0.25)
        .to("#s1", { yPercent: -100, duration: 0.65, ease: "back.out(1.4)" }, 0.7)
        .to("#s2", { yPercent: -100, duration: 0.65, ease: "back.out(1.4)" }, 0.85)
        .to("#s3", { yPercent: -100, duration: 0.65, ease: "back.out(1.4)" }, 1.0)
        .to({}, { duration: 1.1 });
    });`,
  }),
});

widgets.push({
  file: "new-release-hero.html",
  meta: { id: "new-release-hero", title: "New Release Hero", blurb: "Executive dashboard title lockup", ref: "cycode" },
  html: shell({
    id: "new-release-hero",
    title: "New Release Hero",
    style: `
    .nr { width: min(480px, 94vw); text-align: center; padding: 40px 24px 0; }
    .badge { display: inline-block; height: 28px; padding: 0 14px; border-radius: 999px; border: 1.5px solid #4a90e2; color: #4a90e2; font-size: 11px; font-weight: 700; letter-spacing: .08em; line-height: 25px; margin-bottom: 18px; }
    h1 { font-size: clamp(1.8rem, 4vw, 2.4rem); letter-spacing: -0.02em; margin-bottom: 6px; }
    h1 span { display: block; font-weight: 400; font-size: 0.7em; }
    .bar { height: 8px; background: #4a90e2; margin-top: 48px; border-radius: 999px 999px 0 0; transform-origin: left center; }`,
    body: `
      <div class="nr">
        <div class="badge mw-a">NEW RELEASE</div>
        <h1 class="mw-b">Executive Dashboard<span>for Enhanced AppSec Visibility</span></h1>
        <div class="bar mw-c"></div>
      </div>`,
    script: `
    MotionWidget.mount(document.getElementById("new-release-hero"), (gsap, tl, root) => {
      gsap.set(root.querySelector(".bar"), { scaleX: 0 });
      tl.from(root.querySelector(".mw-a"), { y: 12, opacity: 0, duration: 0.4, ease: "power3.out" })
        .from(root.querySelector(".mw-b"), { y: 16, opacity: 0, duration: 0.5, ease: "power3.out" }, 0.15)
        .to(root.querySelector(".bar"), { scaleX: 1, duration: 0.7, ease: "power2.out" }, 0.4)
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
  <title>widgets-set-3 · Motion Widgets</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="shared/tokens.css" />
  <link rel="stylesheet" href="shared/base.css" />
</head>
<body class="gallery-body">
  <main class="gallery">
    <h1>widgets-set-3</h1>
    <p class="lede">Reusable HTML motion widgets from the set-3 boards — activity metrics, health/food, recruiting, EV scooter, glass folders, privacy, and travel. Same HyperFrames-ready contract as sets 1–2.</p>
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
writeFileSync(join(__dir, "catalog.json"), JSON.stringify({ set: "widgets-set-3", widgets: catalog }, null, 2) + "\n");

const readme = `# widgets-set-3 — Motion Widgets

Self-contained HTML motion widgets derived from \`widgets/widgets-set-3/\` screenshots, webps, and Dribbble video/GIF refs.

## Open

\`\`\`bash
open widgets/widgets-set-3/widgets/index.html
\`\`\`

## Contract

Same as set-1/2: \`.widget\` + \`data-widget-id\`, paused GSAP on \`window.__timelines[<id>]\`, \`?seek=1\` to hold.

## Regenerating

\`\`\`bash
node widgets/widgets-set-3/widgets/_generate.mjs
\`\`\`

## Catalog

${catalog.map((c) => `- **${c.title}** (\`${c.id}\`) — ${c.blurb} · ref ${c.ref}`).join("\n")}
`;

writeFileSync(join(__dir, "README.md"), readme);
console.log(`\n${catalog.length} widgets + index + README`);
