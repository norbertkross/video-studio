/**
 * Aspect mode switcher + stage fitter for widget previews.
 * Modes: 16-9 (1920×1080) | 9-16 (1080×1920)
 *
 * Resolution order: ?aspect= → path folder → localStorage → default 16-9
 */
(function () {
  const KEY = "widgets-aspect-mode";
  const MODES = {
    "16-9": { label: "16:9", meta: "1920×1080", folder: "1920by1080", w: 1920, h: 1080 },
    "9-16": { label: "9:16", meta: "1080×1920", folder: "9by16", w: 1080, h: 1920 },
  };

  function fromPath() {
    const p = location.pathname.replace(/\\/g, "/");
    if (p.includes("/9by16/") || p.endsWith("/9by16") || p.includes("/9by16?")) return "9-16";
    if (p.includes("/1920by1080/") || p.endsWith("/1920by1080")) return "16-9";
    return null;
  }

  function fromQuery() {
    const a = new URLSearchParams(location.search).get("aspect");
    if (a === "9-16" || a === "9:16" || a === "portrait") return "9-16";
    if (a === "16-9" || a === "16:9" || a === "landscape") return "16-9";
    return null;
  }

  function getMode() {
    return fromQuery() || fromPath() || localStorage.getItem(KEY) || "16-9";
  }

  function otherMode(mode) {
    return mode === "9-16" ? "16-9" : "9-16";
  }

  function applyMode(mode, { persist = true, navigate = false } = {}) {
    if (!MODES[mode]) mode = "16-9";
    document.documentElement.setAttribute("data-aspect", mode);
    if (persist) localStorage.setItem(KEY, mode);
    fitStage();
    syncSwitcher(mode);
    if (navigate) goMode(mode);
  }

  function goMode(mode) {
    const url = new URL(location.href);
    url.searchParams.set("aspect", mode);
    const p = url.pathname.replace(/\\/g, "/");
    const other = mode === "9-16" ? "9by16" : "1920by1080";
    const current = mode === "9-16" ? "1920by1080" : "9by16";
    if (p.includes(`/${current}/`)) {
      url.pathname = p.replace(`/${current}/`, `/${other}/`);
    } else if (p.endsWith(`/${current}`)) {
      url.pathname = p.replace(`/${current}`, `/${other}`);
    }
    location.href = url.toString();
  }

  function resolveNavigate(mode) {
    const p = location.pathname.replace(/\\/g, "/");
    const isGallery = document.body.classList.contains("gallery-body");
    const inAspectFolder = /\/(1920by1080|9by16)(\/|$)/.test(p);
    const onWidgetsHub =
      isGallery &&
      (p.endsWith("/widgets/") ||
        p.endsWith("/widgets/index.html") ||
        /\/widgets\/index\.html$/.test(p) ||
        /\/widgets\/?$/.test(p)) &&
      !p.includes("/widgets-set-");

    if (isGallery && (inAspectFolder || onWidgetsHub)) {
      if (onWidgetsHub && !inAspectFolder) {
        const folder = mode === "9-16" ? "9by16" : "1920by1080";
        location.href = new URL(`./${folder}/index.html`, location.href).href;
        return true;
      }
      applyMode(mode, { persist: true, navigate: true });
      return true;
    }

    applyMode(mode, { persist: true, navigate: false });
    const url = new URL(location.href);
    url.searchParams.set("aspect", mode);
    history.replaceState(null, "", url);
    return false;
  }

  function ensureShell() {
    const stage = document.querySelector(".stage");
    if (!stage || stage.parentElement?.classList.contains("stage-shell")) return stage;
    const shell = document.createElement("div");
    shell.className = "stage-shell";
    stage.parentNode.insertBefore(shell, stage);
    shell.appendChild(stage);
    return stage;
  }

  function fitStage() {
    const stage = document.querySelector(".stage");
    if (!stage) return;
    const mode = document.documentElement.getAttribute("data-aspect") || "16-9";
    const m = MODES[mode] || MODES["16-9"];
    const pad = 32;
    const headerH = document.querySelector(".aspect-header")?.offsetHeight || 56;
    const sx = (window.innerWidth - pad) / m.w;
    const sy = (window.innerHeight - pad - headerH) / m.h;
    const scale = Math.max(0.15, Math.min(sx, sy, 1));
    document.documentElement.style.setProperty("--fit-scale", String(scale));

    const widget = stage.querySelector(".widget");
    if (!widget) return;
    widget.style.setProperty("--w-scale", "1");
    const availW = m.w - 128;
    const availH = m.h - 144;
    const rect = widget.getBoundingClientRect();
    const w = widget.offsetWidth || rect.width / scale;
    const h = widget.offsetHeight || rect.height / scale;
    const ws = Math.min(1, availW / Math.max(w, 1), availH / Math.max(h, 1));
    widget.style.setProperty("--w-scale", String(Math.max(0.35, ws * 0.98)));
  }

  function syncSwitcher(mode) {
    document.querySelectorAll(".aspect-switcher [data-aspect]").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-aspect") === mode);
    });
    const title = document.querySelector(".aspect-header-title");
    if (title) {
      const m = MODES[mode];
      title.textContent = `${m.label} · ${m.meta}`;
    }
    const flip = document.querySelector(".aspect-flip");
    if (flip) {
      const next = MODES[otherMode(mode)];
      flip.setAttribute("data-next-aspect", otherMode(mode));
      flip.innerHTML = `<span class="aspect-flip-icon" aria-hidden="true">⇄</span> Switch to ${next.label}`;
    }
  }

  function injectChrome() {
    if (document.querySelector(".aspect-header")) return;

    const header = document.createElement("header");
    header.className = "aspect-header";
    header.innerHTML = `
      <div class="aspect-header-left">
        <span class="aspect-header-kicker">View mode</span>
        <span class="aspect-header-title">16:9 · 1920×1080</span>
      </div>
      <div class="aspect-header-actions">
        <div class="aspect-switcher" role="group" aria-label="Aspect ratio">
          <button type="button" data-aspect="16-9">16:9 <span class="asp-meta">1920×1080</span></button>
          <button type="button" data-aspect="9-16">9:16 <span class="asp-meta">1080×1920</span></button>
        </div>
        <button type="button" class="aspect-flip" data-next-aspect="9-16">
          <span class="aspect-flip-icon" aria-hidden="true">⇄</span> Switch to 9:16
        </button>
      </div>
    `;

    header.addEventListener("click", (e) => {
      const flip = e.target.closest(".aspect-flip");
      if (flip) {
        resolveNavigate(flip.getAttribute("data-next-aspect") || otherMode(getMode()));
        return;
      }
      const btn = e.target.closest(".aspect-switcher [data-aspect]");
      if (!btn) return;
      resolveNavigate(btn.getAttribute("data-aspect"));
    });

    document.body.insertBefore(header, document.body.firstChild);
  }

  function boot() {
    const mode = getMode();
    document.documentElement.setAttribute("data-aspect", mode);
    if (document.querySelector(".stage")) {
      document.body.classList.add("widget-preview");
      ensureShell();
    }
    injectChrome();
    syncSwitcher(mode);
    fitStage();
    window.addEventListener("resize", fitStage);
    setTimeout(fitStage, 100);
    setTimeout(fitStage, 500);
    document.fonts?.ready?.then(() => fitStage());
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.WidgetAspect = { getMode, setMode: applyMode, fitStage, MODES };
})();
