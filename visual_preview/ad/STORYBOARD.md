# Sailnex Master Brand Ad — Story Timeline

**Concept:** Your Business. With an AI Workforce.  
**Duration:** ~1:34 · **Aspect:** 16:9 desktop · **Canvas:** fixed **1920×1080** (`shared/stage-fit.js`) · **Theme:** Light / rich editorial + motion widgets  
**Motion language:** [`MOTION.md`](./MOTION.md) — required for any agent edit  
**Purpose:** HTML UI assets for later HyperFrames / HTML-to-video supply

| # | File | Timecode | Beat | On-screen idea |
|---|------|----------|------|----------------|
| 01 | `screens/01a-open-hook.html` | 0:00–0:05 | Hook | Orbit zooms in from out of frame; kinetic headline |
| 02 | `screens/01a2-hours-cost.html` | 0:05–0:09 | Cost meters | Meters fly in, then type |
| 03 | `screens/01b-open-collage.html` | 0:09–0:14 | Collage | Collage Ken Burns, then headline words |
| 04 | `screens/02a-desk-agenda.html` | 0:14–0:18 | Desk | Calendar flies in, then type |
| 05 | `screens/02b-desk-inbox.html` | 0:18–0:22 | Desk | Inbox first, then type |
| 06 | `screens/02-business.html` | 0:22–0:26 | Desk | Widgets fly, then headline |
| 07 | `screens/03a-busy-tasks.html` | 0:26–0:30 | Busywork | Task cards, then type |
| 08 | `screens/03-busywork.html` | 0:30–0:35 | Busywork | Verb storm fly-in, then headline |
| 09 | `screens/03b-hours-drain.html` | 0:35–0:40 | Cost | Chart first, then copy |
| 10 | `screens/04-possibility.html` | 0:40–0:45 | Possibility | Orb zoom-from-out, kinetic question |
| 11 | `screens/05a-workforce-hook.html` | 0:45–0:49 | Reveal | Stack fly-in, then type |
| 12 | `screens/05a2-not-this.html` | 0:49–0:53 | Reveal | No-cards, then type, then yes card |
| 13 | `screens/05b-workforce-layer.html` | 0:53–0:58 | Layer | Layers assemble, then headline |
| 14 | `screens/05c-ai-acting.html` | 0:58–1:03 | Acting | Action cards, then verbs |
| 15 | `screens/06-capabilities.html` | 1:03–1:06 | Capability | Kinetic headline + eight-verb rail |
| 16 | `screens/06b-capabilities-outcomes.html` | 1:06–1:10 | Outcomes | Live workflow + count-up (split from 06) |
| 17 | `screens/07-around-you.html` | 1:10–1:13 | Integration | Stack ring only (media beat) |
| 18 | `screens/07b-around-copy.html` | 1:13–1:16 | Integration | Type beat — rebuild vs wrap |
| 19 | `screens/08a-trust-promise.html` | 1:16–1:20 | Trust | Headline zoom + timeline fly-in |
| 20 | `screens/08-trust.html` | 1:20–1:25 | Trust | Monitor plate, then type |
| 21 | `screens/09a-payoff-statement.html` | 1:25–1:29 | Payoff | Kinetic statement + steps |
| 22 | `screens/09-payoff.html` | 1:29–1:34 | CTA | Map zoom-from-out + CTA |

## Narrative arc

1. **Hook with motion** — orbit from outside the frame, then cost meters.
2. **Desk in chapters** — agenda → inbox → operating system (graphic then type).
3. **Busywork in chapters** — tasks → verbs → hours drain chart then copy.
4. **Possibility** — orb push-in, kinetic question.
5. **Workforce in chapters** — stack → not this → layer → AI acting.
6. **Capabilities + integration** — rail, then outcomes; ring, then copy.
7. **Trust + payoff** — promise → monitor → statement → CTA.

## Motion contract

Agents must follow `MOTION.md`: split dense copy, use zoom/fly/zoom-from-out/Ken Burns, kinetic `words()`, no identical rise-on-everything.

GSAP screens use `MotionWidget.enter()` (`gsap.set` start pose + `.to()` rest) so the first visible frame is the move, not the assembled layout.

## Design notes

- Screens use GSAP via `shared/motion.js` (HyperFrames-ready paused timelines).
- Warm paper ground, terracotta accent, Instrument Serif + DM Sans + Caveat.
- Open `index.html` to scrub beats; hover speaking-head icons for narrator copy.
