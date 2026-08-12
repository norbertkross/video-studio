/**
 * Keep the composition stage at a fixed design size and scale it into the
 * preview / iframe viewport. Supports 16:9 (1920×1080) and 9:16 (1080×1920).
 *
 * Mode resolution: ?aspect= → localStorage → default 16-9
 * Parent timeline can also postMessage({ type: "sailnex-aspect", aspect }).
 */
(function (global) {
  const KEY = "sailnex-ad-aspect";
  const MODES = {
    "16-9": { w: 1920, h: 1080, label: "16:9", meta: "1920×1080" },
    "9-16": { w: 1080, h: 1920, label: "9:16", meta: "1080×1920" },
  };

  let mode = "16-9";

  function normalize(value) {
    if (value === "9-16" || value === "9:16" || value === "portrait") return "9-16";
    if (value === "16-9" || value === "16:9" || value === "landscape") return "16-9";
    return null;
  }

  function fromQuery() {
    try {
      return normalize(new URLSearchParams(global.location.search).get("aspect"));
    } catch {
      return null;
    }
  }

  function getMode() {
    return fromQuery() || normalize(global.localStorage?.getItem(KEY)) || "16-9";
  }

  function setMode(next, { persist = true, refit = true } = {}) {
    mode = normalize(next) || "16-9";
    document.documentElement.setAttribute("data-aspect", mode);
    if (persist) {
      try {
        global.localStorage.setItem(KEY, mode);
      } catch {
        /* ignore */
      }
    }
    const m = MODES[mode];
    document.documentElement.style.setProperty("--stage-w", m.w + "px");
    document.documentElement.style.setProperty("--stage-h", m.h + "px");
    if (refit) fit();
    return mode;
  }

  function fitContent(stage, availW, availH) {
    const pad = stage.querySelector(".frame-pad");
    const target = pad || stage.querySelector("[data-widget-id]") || stage.firstElementChild;
    if (!target || target === stage) return;

    target.style.transform = "";
    target.style.transformOrigin = "center center";

    // Measure natural size after portrait CSS has applied
    const w = Math.max(target.scrollWidth, target.offsetWidth);
    const h = Math.max(target.scrollHeight, target.offsetHeight);
    if (!w || !h) return;

    const scale = Math.min(1, availW / w, availH / h);
    if (scale < 0.999) {
      target.style.transform = "scale(" + scale + ")";
      target.dataset.contentScale = String(scale);
    } else {
      delete target.dataset.contentScale;
    }
  }

  function fit() {
    const stage = document.querySelector(".stage");
    if (!stage) return;

    const m = MODES[mode] || MODES["16-9"];
    const W = m.w;
    const H = m.h;

    const vw = global.innerWidth || W;
    const vh = global.innerHeight || H;
    const scale = Math.min(vw / W, vh / H);

    stage.style.width = W + "px";
    stage.style.height = H + "px";
    stage.style.transformOrigin = "top left";
    stage.style.transform = "scale(" + scale + ")";
    stage.style.left = Math.round((vw - W * scale) / 2) + "px";
    stage.style.top = Math.round((vh - H * scale) / 2) + "px";
    stage.setAttribute("data-stage-scale", String(scale));
    stage.setAttribute("data-aspect", mode);

    document.documentElement.style.setProperty("--stage-scale", String(scale));
    document.documentElement.style.setProperty("--stage-w", W + "px");
    document.documentElement.style.setProperty("--stage-h", H + "px");

    // Inner content fit for portrait reflows that still overflow
    const padX = mode === "9-16" ? 112 : 240;
    const padY = mode === "9-16" ? 220 : 172;
    fitContent(stage, W - padX, H - padY);
  }

  function boot() {
    setMode(getMode(), { persist: true, refit: true });
    global.addEventListener("resize", fit);
    if (global.ResizeObserver) {
      new ResizeObserver(fit).observe(document.documentElement);
    }
    global.addEventListener("message", (event) => {
      const data = event.data;
      if (!data || data.type !== "sailnex-aspect") return;
      setMode(data.aspect, { persist: true, refit: true });
    });
    // Late layout after fonts / motion mount
    setTimeout(fit, 80);
    setTimeout(fit, 400);
    document.fonts?.ready?.then(() => fit());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  global.StageFit = {
    fit,
    getMode,
    setMode,
    MODES,
    get WIDTH() {
      return (MODES[mode] || MODES["16-9"]).w;
    },
    get HEIGHT() {
      return (MODES[mode] || MODES["16-9"]).h;
    },
  };
})(typeof window !== "undefined" ? window : globalThis);
