---
name: game-feel-juice
version: 1.1.0
description: Add hit-feel / juice to any game using the 8-layer feedback stack (anticipation, squash & stretch, hitstop, screen shake, particles, floating text, flash, sound+haptics). Use when designing a game's moment-to-moment feel, when hits/clicks/scores feel flat or weightless, when polishing before publish, or when auditing an existing game for missing feedback. Engine-agnostic; includes a scanner script and a playable layer-toggle demo.
license: MIT
---

# Game Feel Juice — the 8-layer hit-feel stack

Same action, same damage number, wildly different feel. The difference is
feedback layers stacked on the moment of contact. One layer is a hint;
all eight is weight. Add them in order, tune by playing, never by guessing.

## The 8 layers

| # | Layer | What it does | Cheap implementation | Tune |
|---|-------|--------------|----------------------|------|
| 1 | Anticipation | Wind-up before the hit sells power | Squash/compress the attacker 80–150ms before release | Bigger hit = longer wind-up |
| 2 | Squash & stretch | Bodies deform on impact, area conserved | scaleX=2-s, scaleY=s, s decays ~0.12/frame | s start 0.6–0.75 |
| 3 | Hitstop | Freeze physics 40–90ms on contact; keep drawing | `if (now < freezeUntil) draw() else step()` | Only big hits; every-hit hitstop = lag |
| 4 | Screen shake | Camera kick, with slight rotation | translate+rotate, magnitude decays over ~8 frames | Rotation ±0.5–1.5°, never constant |
| 5 | Particles | Burst at contact point: sparks, stars, debris | Canvas overlay, 8–24 pieces, gravity, fade | Throttle: min 110ms between bursts or it whites out |
| 6 | Floating text | Score/damage number pops and rises | DOM or canvas text, scale-in then drift up + fade | Size ∝ importance; cap concurrent popups |
| 7 | Flash | Target flashes white / screen edge pulses | White silhouette 1–2 frames, or radial vignette pulse | Heavy hits only; respect photosensitivity |
| 8 | Sound + haptics | Impact sound pitched by force; phone vibrates | WebAudio synth (no assets needed); `navigator.vibrate(25)` / heavy `[60,40,60]` | Pitch/volume ∝ force; mute toggle mandatory |

Layer 0 (before all): **input responds same frame**. No juice fixes mushy
latency. Layer 9 (optional): hurt animation / knockback on the receiver —
the target must *react*, not just flash.

## Rules that keep juice from becoming noise

- **Proportionality**: feedback magnitude ∝ event importance. If a coin
  pickup shakes like a boss kill, nothing feels big.
- **Throttle bursts**: simultaneous events (18 objects landing at once)
  need a minimum interval (~110ms) or particles white-out the screen.
- **Hitstop sparingly**: freeze only on heavy/rare hits (crit, kill,
  chain ≥ threshold). Freezing on every tap reads as frame drops.
- **Reduced motion**: honor `prefers-reduced-motion` — cut shake,
  hitstop, and flash; keep text and sound.
- **Sound is a layer, not garnish**: a silent hit feels half as strong.
  Synthesized WebAudio blips beat no sound; never autoplay before first
  input; always a mute toggle.
- **Verify by playing**: screenshot proves layers render, not that they
  feel right. Play one round, toggle layers off one at a time
  (see `examples/juice-demo.html` — a labeled demo, not a game), keep
  what you miss.
- **Demo ≠ game**: a layer-toggle contrast page is a teaching demo. It
  lives under `skills/*/examples/`, never in `games/`, never gets a
  homepage card, never counts as a shipped game. The technique only
  counts as applied when it lands in a real game with a win/lose loop
  (e.g. `games/arena-sumo/` dash-hit/KO/can moments). A
  pushing/knocking-objects scene is also the wrong testbed for slash
  feel: it cannot show slash timing, contact point, or knockback.

## Workflow

1. **Audit** existing game: `python3 scripts/scan_juice.py game.html`
   reports which layers are present/missing (heuristic keyword scan —
   confirm by playing).
2. **Add missing layers in order 1→8**, cheapest first within each.
   One shared juice helper beats per-game reinvention.
3. **Playtest at phone width**, mash inputs, trigger simultaneous
   events, check for white-out / lag-feel / motion sickness.
4. **Score** with `references/checklist.md` before publishing.

## Anti-patterns

- Juice as decoration: particles on menu buttons, shake on every click.
- Copying numbers blindly: 70ms hitstop tuned for one game is wrong
  for another; the *stack* transfers, the constants don't.
- Flashing full-screen white repeatedly (photosensitivity risk).
- Claiming "feels great" from code inspection without playing.
