/**
 * Motion widget helper — preview-friendly + HyperFrames-ready.
 *
 * Each widget may call:
 *   MotionWidget.mount(root, buildTimeline)
 *
 * buildTimeline(gsap, tl, root) adds tweens to a paused timeline.
 * Exposes window.__timelines[id] for HyperFrames hosts.
 * Auto-plays in standalone preview unless ?seek=1 or data-preview="hold".
 */
(function (global) {
  const registry = (global.__timelines = global.__timelines || {});

  function loadGsap() {
    if (global.gsap) return Promise.resolve(global.gsap);
    return new Promise((resolve, reject) => {
      const s = document.createElement("script");
      s.src = "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js";
      s.onload = () => resolve(global.gsap);
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function countUp(el, to, opts) {
    const decimals = (opts && opts.decimals) || 0;
    const prefix = (opts && opts.prefix) || "";
    const suffix = (opts && opts.suffix) || "";
    const proxy = { v: (opts && opts.from) || 0 };
    return {
      proxy,
      apply() {
        const n = decimals ? proxy.v.toFixed(decimals) : Math.round(proxy.v).toLocaleString();
        el.textContent = prefix + n + suffix;
      },
    };
  }

  async function mount(root, buildTimeline) {
    if (!root) return null;
    const id = root.getAttribute("data-widget-id") || root.id || "widget";
    root.setAttribute("data-ready", "false");

    const gsap = await loadGsap();
    const tl = gsap.timeline({ paused: true });
    buildTimeline(gsap, tl, root, { countUp });
    tl.seek(0);
    registry[id] = tl;
    root.setAttribute("data-ready", "true");

    const params = new URLSearchParams(location.search);
    const hold = root.getAttribute("data-preview") === "hold" || params.has("seek");
    if (!hold) {
      // Standalone gallery preview — loop softly
      tl.eventCallback("onComplete", () => {
        gsap.delayedCall(0.8, () => tl.restart());
      });
      tl.play(0);
    }
    return tl;
  }

  global.MotionWidget = { mount, countUp, registry };
})(typeof window !== "undefined" ? window : globalThis);
