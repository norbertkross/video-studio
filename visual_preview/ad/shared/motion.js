/**
 * Motion widget helper — preview-friendly + HyperFrames-ready.
 * Exposes window.__timelines[id] for HyperFrames hosts.
 *
 * Motion language (see MOTION.md):
 *   zoomIn / zoomOut / flyIn / flyOut /
 *   zoomFromOut (out-of-frame → in) / zoomToOut (in-frame → out) /
 *   kenBurns (slow media push) / words (kinetic type)
 *
 * Intra-scene subsection exits are allowed. Whole-scene exits are not —
 * the next clip / transition is the handoff (final CTA is the exception).
 */
(function (global) {
  const registry = (global.__timelines = global.__timelines || {});

  const EASE = {
    out: "power2.out",
    outSoft: "power3.out",
    outPunch: "power4.out",
    outExpo: "expo.out",
    in: "power3.in",
    inPunch: "power4.in",
    inOut: "power2.inOut",
    drift: "sine.inOut",
    /** Rare — playful only */
    spring: "back.out(1.12)",
  };

  const DEFAULTS = {
    duration: 0.85,
    stagger: 0.08,
    y: 28,
    hold: 2.0,
    loopFade: 0.55,
  };

  /** Off-frame travel on the 1920×1080 stage (portrait uses the same px). */
  const DIR = {
    left: { x: -820, y: 0 },
    right: { x: 820, y: 0 },
    up: { x: 0, y: -560 },
    down: { x: 0, y: 560 },
    "up-left": { x: -680, y: -420 },
    "up-right": { x: 680, y: -420 },
    "down-left": { x: -680, y: 420 },
    "down-right": { x: 680, y: 420 },
  };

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

  function dirOf(name) {
    return DIR[name] || DIR.down;
  }

  function list(targets) {
    if (!targets) return [];
    if (targets.length != null && !targets.tagName) return Array.from(targets).filter(Boolean);
    return [targets];
  }

  /**
   * Split an element's text into `.w` word spans (keeps <em> / <br>).
   * Safe to call twice. Returns a NodeList of words.
   */
  function words(el) {
    if (!el) return [];
    if (el.dataset.words === "1") return el.querySelectorAll(".w");

    function walk(node) {
      if (node.nodeType === 3) {
        const parts = node.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((p) => {
          if (!p) return;
          if (/^\s+$/.test(p)) {
            frag.appendChild(document.createTextNode(p));
            return;
          }
          const s = document.createElement("span");
          s.className = "w";
          s.textContent = p;
          frag.appendChild(s);
        });
        node.parentNode.replaceChild(frag, node);
      } else if (node.nodeType === 1 && node.tagName !== "BR") {
        Array.from(node.childNodes).forEach(walk);
      }
    }

    Array.from(el.childNodes).forEach(walk);
    el.dataset.words = "1";
    return el.querySelectorAll(".w");
  }

  /**
   * Entrance presets.
   * type:
   *   fade | slide | scale | pop | rise (legacy)
   *   zoomIn        — in-frame scale 0.72 → 1
   *   zoomOut       — in-frame scale 1.28 → 1 (settle from large)
   *   flyIn         — from off-frame (opts.from)
   *   zoomFromOut   — off-frame + small → rest (zoom in from outside)
   *   zoomToOut     — treated as exit; prefer exit()
   */
  function enter(gsap, targets, opts) {
    const o = opts || {};
    const type = o.type || "rise";
    const duration = o.duration != null ? o.duration : DEFAULTS.duration;
    const stagger = o.stagger != null ? o.stagger : 0;
    const ease = o.ease || EASE.outSoft;
    const origin = o.origin || "50% 50%";
    const vec = dirOf(o.from || o.dir || "down");

    const from = { opacity: 0, x: 0, y: 0, scale: 1, rotate: 0 };
    let moveEase = ease;
    let moveDuration = duration;

    if (type === "fade") {
      from.y = o.y != null ? o.y : 0;
    } else if (type === "slide") {
      from.x = o.x != null ? o.x : 36;
      from.y = o.y != null ? o.y : 0;
    } else if (type === "scale") {
      from.scale = o.scale != null ? o.scale : 0.92;
      from.y = o.y != null ? o.y : 8;
    } else if (type === "pop") {
      from.scale = o.scale != null ? o.scale : 0.88;
      from.y = o.y != null ? o.y : 10;
      moveEase = o.ease || EASE.outPunch;
      moveDuration = o.duration != null ? o.duration : 0.8;
    } else if (type === "zoomIn") {
      from.scale = o.scale != null ? o.scale : 0.72;
      from.y = o.y != null ? o.y : 12;
      moveEase = o.ease || EASE.outExpo;
    } else if (type === "zoomOut") {
      from.scale = o.scale != null ? o.scale : 1.28;
      from.y = o.y != null ? o.y : 0;
      moveEase = o.ease || EASE.outSoft;
    } else if (type === "flyIn") {
      from.x = o.x != null ? o.x : vec.x;
      from.y = o.y != null ? o.y : vec.y;
      from.scale = o.scale != null ? o.scale : 0.97;
      moveEase = o.ease || EASE.outPunch;
    } else if (type === "zoomFromOut") {
      from.x = o.x != null ? o.x : vec.x * 0.85;
      from.y = o.y != null ? o.y : vec.y * 0.85;
      from.scale = o.scale != null ? o.scale : 0.28;
      moveEase = o.ease || EASE.outExpo;
      moveDuration = o.duration != null ? o.duration : 0.95;
    } else {
      from.y = o.y != null ? o.y : DEFAULTS.y;
      from.x = o.x || 0;
      from.scale = o.scale != null ? o.scale : 0.985;
    }

    if (o.rotate) from.rotate = o.rotate;
    if (o.x != null && type === "rise") from.x = o.x;

    // Pin the start pose as inline styles, then animate WITH .to().
    // Delayed fromTo on a timeline reverts to CSS rest at seek(0), which
    // flashes the assembled layout before motion starts.
    gsap.set(targets, {
      opacity: from.opacity,
      x: from.x,
      y: from.y,
      scale: from.scale,
      rotate: from.rotate,
      transformOrigin: origin,
    });

    return gsap.to(targets, {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: o.rotateTo != null ? o.rotateTo : 0,
      duration: moveDuration,
      stagger,
      ease: moveEase,
      transformOrigin: origin,
      overwrite: "auto",
    });
  }

  /**
   * Intra-scene exit (subsection handoff). Do not use to empty a clip
   * before the next HyperFrames scene — transitions own that seam.
   *
   * type: fade | flyOut | zoomOut | zoomToOut
   */
  function exit(gsap, targets, opts) {
    const o = opts || {};
    const type = o.type || "fade";
    const duration = o.duration != null ? o.duration : 0.55;
    const stagger = o.stagger != null ? o.stagger : 0;
    const ease = o.ease || EASE.in;
    const vec = dirOf(o.to || o.dir || "up");

    const vars = {
      opacity: 0,
      duration,
      stagger,
      ease,
      overwrite: "auto",
    };

    if (type === "flyOut") {
      vars.x = o.x != null ? o.x : vec.x;
      vars.y = o.y != null ? o.y : vec.y;
      vars.scale = o.scale != null ? o.scale : 0.96;
      vars.ease = o.ease || EASE.inPunch;
    } else if (type === "zoomOut") {
      vars.scale = o.scale != null ? o.scale : 0.72;
      vars.y = o.y != null ? o.y : -16;
    } else if (type === "zoomToOut") {
      vars.scale = o.scale != null ? o.scale : 1.65;
      vars.x = o.x != null ? o.x : vec.x * 0.25;
      vars.y = o.y != null ? o.y : vec.y * 0.2;
      vars.ease = o.ease || EASE.inPunch;
    }

    return gsap.to(targets, vars);
  }

  /** Slow push/pull on a media plate. Prefer an INNER node, not the enter target. */
  function kenBurns(gsap, targets, opts) {
    const o = opts || {};
    const from = o.from != null ? o.from : 1;
    const to = o.to != null ? o.to : 1.1;
    const origin = o.origin || "50% 50%";
    gsap.set(targets, { scale: from, transformOrigin: origin });
    return gsap.to(targets, {
      scale: to,
      duration: o.duration != null ? o.duration : 4.2,
      ease: o.ease || "none",
      transformOrigin: origin,
      overwrite: "auto",
    });
  }

  /** Scene-level camera push (scale wrapper). Wrapper must not carry a CSS transform. */
  function camera(gsap, target, opts) {
    const o = opts || {};
    const from = o.from != null ? o.from : 1.08;
    const origin = o.origin || "50% 50%";
    gsap.set(target, { scale: from, transformOrigin: origin });
    return gsap.to(target, {
      scale: o.to != null ? o.to : 1,
      duration: o.duration != null ? o.duration : 3.2,
      ease: o.ease || EASE.drift,
      transformOrigin: origin,
      overwrite: "auto",
    });
  }

  function pulse(gsap, targets, opts) {
    const o = opts || {};
    return gsap.to(targets, {
      scale: o.scale != null ? o.scale : 1.04,
      duration: o.duration != null ? o.duration : 0.75,
      ease: EASE.drift,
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
        ".card,.cap,.stack-card,.w,.verb,.stamp,.preview-card,.panel,.cp,.stat-row,.bc,.map,.mini-w,.chip,.step,.layer,.core,.orbit,.inbox,.m,.copy,.media"
    ).forEach((el) => {
      el.style.opacity = "1";
      el.style.filter = "none";
      el.style.transform = el.style.transform || "none";
    });
  }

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
            gsap.set(root, { opacity: 1 });
            looping = false;
            tl.play(0);
          },
        });
      });
    });
  }

  const apiExtras = { countUp, enter, exit, kenBurns, camera, words, pulse, EASE, DEFAULTS, DIR };

  function resolveRoot(root) {
    try {
      const sc = document.currentScript;
      if (sc && sc.parentElement) {
        const local = sc.parentElement.querySelector("[data-widget-id]");
        if (local) return local;
      }
    } catch (_) {
      /* ignore */
    }
    return root;
  }

  async function mount(root, buildTimeline) {
    root = resolveRoot(root);
    if (!root) return null;
    const id = root.getAttribute("data-widget-id") || root.id || "widget";
    root.setAttribute("data-ready", "false");
    root.style.willChange = "opacity";

    try {
      const gsap = await loadGsap();
      gsap.config({ nullTargetWarn: false });
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: EASE.outSoft, duration: DEFAULTS.duration },
      });

      buildTimeline(gsap, tl, root, apiExtras);
      tl.seek(0, false);
      registry[id] = tl;
      root.setAttribute("data-ready", "true");

      const params = new URLSearchParams(location.search);
      const hold = root.getAttribute("data-preview") === "hold" || params.has("seek");
      if (!hold) {
        attachSoftLoop(gsap, tl, root);
        requestAnimationFrame(() => tl.play(0));
      }
      return tl;
    } catch (err) {
      console.error("[MotionWidget]", id, err);
      forceVisible(root);
      root.setAttribute("data-ready", "error");
      return null;
    }
  }

  global.MotionWidget = Object.assign({ mount, registry, list }, apiExtras);
})(typeof window !== "undefined" ? window : globalThis);
