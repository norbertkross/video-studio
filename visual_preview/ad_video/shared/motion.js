/**
 * Motion widget helper — preview-friendly + HyperFrames-ready.
 * Exposes window.__timelines[id] for HyperFrames hosts.
 *
 * Motion model: Trigger → Motion → Easing → Settle → Hold → Soft loop
 * Defaults favor ease-out entrances (fade + slide/scale), not snap/flicker.
 *
 * HyperFrames notes (do not remove):
 * - mount() must be fully synchronous — GSAP is preloaded via a <script> tag
 *   in index.html's <head>, so timelines exist and are seekable immediately
 *   on load. No async font/script loading here.
 * - The timeline registry key is the enclosing composition's
 *   data-composition-id (HyperFrames seeks by that), not this widget's own id.
 */
(function (global) {
  const registry = (global.__timelines = global.__timelines || {});

  const EASE = {
    out: "power2.out",
    outSoft: "power3.out",
    outExpo: "expo.out",
    inOut: "power2.inOut",
    /** Soft settle — slight overshoot, not a cartoon bounce */
    spring: "back.out(1.12)",
    pulse: "sine.inOut",
  };

  const DEFAULTS = {
    duration: 0.9,
    stagger: 0.1,
    y: 22,
    hold: 2.0,
    loopFade: 0.55,
  };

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

  /**
   * Entrance presets.
   * type: fade | slide | scale | pop | rise (default)
   */
  function enter(gsap, targets, opts) {
    const o = opts || {};
    const type = o.type || "rise";
    const duration = o.duration != null ? o.duration : DEFAULTS.duration;
    const stagger = o.stagger != null ? o.stagger : 0;
    let ease = o.ease || EASE.outSoft;

    const from = { opacity: 0, x: 0, y: 0, scale: 1, rotate: 0 };
    const to = {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: o.rotateTo != null ? o.rotateTo : o.rotate || 0,
      duration,
      stagger,
      ease,
      immediateRender: false,
      overwrite: "auto",
    };

    if (type === "fade") {
      from.y = o.y != null ? o.y : 0;
      from.scale = 1;
    } else if (type === "slide") {
      from.x = o.x != null ? o.x : 28;
      from.y = o.y != null ? o.y : 0;
    } else if (type === "scale") {
      from.scale = o.scale != null ? o.scale : 0.94;
      from.y = o.y != null ? o.y : 10;
    } else if (type === "pop") {
      from.scale = o.scale != null ? o.scale : 0.9;
      from.y = o.y != null ? o.y : 8;
      to.ease = o.ease || EASE.spring;
      to.duration = o.duration != null ? o.duration : 0.95;
    } else {
      from.y = o.y != null ? o.y : DEFAULTS.y;
      from.x = o.x || 0;
      from.scale = o.scale != null ? o.scale : 0.985;
    }

    if (o.rotate) from.rotate = o.rotate;
    if (o.x != null && type === "rise") from.x = o.x;

    return gsap.fromTo(targets, from, to);
  }

  /** Soft attention pulse — ease in-out, limited repeats (not a flash). */
  function pulse(gsap, targets, opts) {
    const o = opts || {};
    return gsap.to(targets, {
      scale: o.scale != null ? o.scale : 1.05,
      duration: o.duration != null ? o.duration : 0.75,
      ease: EASE.pulse,
      yoyo: true,
      repeat: o.repeat != null ? o.repeat : 1,
      stagger: o.stagger || 0,
      transformOrigin: o.origin || "50% 50%",
    });
  }

  function forceVisible(root) {
    if (!root) return;
    root.querySelectorAll(
      "[data-hide],[data-c],[data-w],[data-p],[data-e],[data-s],[data-l],[data-m],[data-r],[data-t]," +
        ".card,.cap,.stack-card,.w,.verb,.stamp,.preview-card,.panel,.cp,.stat-row,.bc,.map,.mini-w,.chip,.step,.layer,.core,.orbit,.inbox,.m"
    ).forEach((el) => {
      el.style.opacity = "1";
      el.style.filter = "none";
      el.style.transform = el.style.transform || "none";
    });
  }

  /** Soft loop: hold → fade out → restart → fade in (avoids hard-cut flicker). Preview-only. */
  function attachSoftLoop(gsap, tl, root) {
    let looping = false;
    tl.eventCallback("onComplete", () => {
      if (looping) return;
      looping = true;
      gsap.delayedCall(DEFAULTS.hold, () => {
        gsap.to(root, {
          opacity: 0,
          duration: DEFAULTS.loopFade,
          ease: EASE.inOut,
          onComplete() {
            tl.pause(0);
            gsap.delayedCall(0.06, () => {
              gsap.set(root, { opacity: 0 });
              tl.play(0);
              gsap.to(root, {
                opacity: 1,
                duration: DEFAULTS.loopFade + 0.15,
                ease: EASE.out,
                onComplete() {
                  looping = false;
                },
              });
            });
          },
        });
      });
    });
  }

  function mount(root, buildTimeline) {
    if (!root) return null;
    // HyperFrames seeks timelines by the enclosing composition's data-composition-id,
    // not by this widget's own id — registry key must match that, not data-widget-id.
    const compEl = root.closest("[data-composition-id]");
    const id =
      (compEl && compEl.getAttribute("data-composition-id")) ||
      root.getAttribute("data-widget-id") ||
      root.id ||
      "widget";
    root.setAttribute("data-ready", "false");
    root.style.willChange = "opacity";

    const gsap = global.gsap;
    if (!gsap) {
      console.error("[MotionWidget]", id, "GSAP not loaded — load gsap before shared/motion.js");
      forceVisible(root);
      root.setAttribute("data-ready", "error");
      return null;
    }

    try {
      gsap.config({ nullTargetWarn: false });
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: EASE.outSoft, duration: DEFAULTS.duration },
      });

      buildTimeline(gsap, tl, root, { countUp, enter, pulse, EASE, DEFAULTS });
      tl.seek(0);
      registry[id] = tl;
      root.setAttribute("data-ready", "true");

      const params = new URLSearchParams(location.search);
      const hold = root.getAttribute("data-preview") === "hold" || params.has("seek");
      if (!hold) {
        attachSoftLoop(gsap, tl, root);
        gsap.fromTo(
          root,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.4,
            ease: EASE.out,
            onComplete() {
              tl.play(0);
            },
          }
        );
      }
      return tl;
    } catch (err) {
      console.error("[MotionWidget]", id, err);
      forceVisible(root);
      root.setAttribute("data-ready", "error");
      return null;
    }
  }

  global.MotionWidget = { mount, countUp, enter, pulse, EASE, DEFAULTS, registry };
})(typeof window !== "undefined" ? window : globalThis);
