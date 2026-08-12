# Sailnex Master Brand Ad — Story Timeline

**Concept:** Your Business. With an AI Workforce.  
**Duration:** ~1:34 · **Aspect:** 16:9 desktop · **Canvas:** fixed **1920×1080** (`shared/stage-fit.js`) · **Theme:** Light / rich editorial + motion widgets  
**Visual guide:** `rich_visual_and_animations_guide` + `widgets/` motion components  
**Purpose:** HTML UI assets for later HyperFrames / HTML-to-video supply

| # | File | Timecode | Beat | On-screen idea |
|---|------|----------|------|----------------|
| 01 | `screens/01a-open-hook.html` | 0:00–0:05 | Hook | Orbit of AI-ready work chips |
| 02 | `screens/01a2-hours-cost.html` | 0:05–0:09 | Cost meters | Capacity / open loops / attention |
| 03 | `screens/01b-open-collage.html` | 0:09–0:14 | Collage | Business collage + live chips |
| 04 | `screens/02a-desk-agenda.html` | 0:14–0:18 | Desk | Calendar heartbeat |
| 05 | `screens/02b-desk-inbox.html` | 0:18–0:22 | Desk | Inbox threads |
| 06 | `screens/02-business.html` | 0:22–0:26 | Desk | OS held together by people |
| 07 | `screens/03a-busy-tasks.html` | 0:26–0:30 | Busywork | Open-loop task cards |
| 08 | `screens/03-busywork.html` | 0:30–0:35 | Busywork | Verb storm |
| 09 | `screens/03b-hours-drain.html` | 0:35–0:40 | Cost | Busywork vs ideal chart |
| 10 | `screens/04-possibility.html` | 0:40–0:45 | Possibility | **Untouched** |
| 11 | `screens/05a-workforce-hook.html` | 0:45–0:49 | Reveal | Discover → maintain stack |
| 12 | `screens/05a2-not-this.html` | 0:49–0:53 | Reveal | Not chatbot / dashboard / demo |
| 13 | `screens/05b-workforce-layer.html` | 0:53–0:58 | Layer | Sailnex stack |
| 14 | `screens/05c-ai-acting.html` | 0:58–1:03 | Acting | Summarize · schedule · draft |
| 15 | `screens/06-capabilities.html` | 1:03–1:10 | Capability | Flow rail + outcomes |
| 16 | `screens/07-around-you.html` | 1:10–1:16 | Integration | **Untouched** |
| 17 | `screens/08a-trust-promise.html` | 1:16–1:20 | Trust | Don’t disappear timeline |
| 18 | `screens/08-trust.html` | 1:20–1:25 | Trust | Live monitor radar |
| 19 | `screens/09a-payoff-statement.html` | 1:25–1:29 | Payoff | Get work done flow |
| 20 | `screens/09-payoff.html` | 1:29–1:34 | CTA | Book AI Process Map |

## Narrative arc

1. **Hook with motion** — AI-ready work orbit, then cost meters.
2. **Desk in chapters** — agenda → inbox → operating system.
3. **Busywork in chapters** — tasks → verbs → hours drain.
4. **Possibility** — calm beat (kept as designed).
5. **Workforce in chapters** — stack → not this → layer → AI acting.
6. **Capabilities + integration** — flow, then around-you (kept).
7. **Trust + payoff** — promise → monitor → statement → CTA.

## Motion fix

GSAP screens use `MotionWidget.enter()` (`fromTo` → `opacity: 1`) so widgets never stay invisible from the CSS `opacity:0` + `.from({opacity:0})` trap.

## Untouched (per request)

- `04-possibility.html`
- `07-around-you.html`

## Design notes

- Screens use GSAP via `shared/motion.js` (HyperFrames-ready paused timelines).
- Warm paper ground, terracotta accent, Instrument Serif + DM Sans + Caveat.
- Open `index.html` to scrub beats; hover speaking-head icons for narrator copy.
