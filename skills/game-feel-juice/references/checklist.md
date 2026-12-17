# Hit-feel checklist (score pass / fix / fail, with evidence)

Play one full round first. Screenshot + scanner output are supporting
evidence, not substitutes for playing.

## Per layer
- [ ] 1 Anticipation: big actions wind up visibly before release
- [ ] 2 Squash & stretch: bodies deform on impact, area conserved, decays smoothly
- [ ] 3 Hitstop: heavy hits freeze 40–90ms; light hits do NOT freeze
- [ ] 4 Screen shake: kick + slight rotation, decays, never constant
- [ ] 5 Particles: burst at contact point; throttled (≥~110ms) under mass events
- [ ] 6 Floating text: score/damage pops, size ∝ importance, capped concurrency
- [ ] 7 Flash: target flashes on heavy hits; no repeated full-screen white
- [ ] 8 Sound + haptics: impact sound ∝ force, vibrate on mobile, mute toggle

## Whole-stack checks
- [ ] Input responds same frame (layer 0); no mushy latency under juice
- [ ] Proportionality: small event = small feedback, big event = all layers
- [ ] Receiver reacts (knockback/hurt anim), not just attacker celebrates
- [ ] Mass-event test: trigger many hits at once — no white-out, no lag-feel
- [ ] `prefers-reduced-motion`: shake/hitstop/flash cut, game still readable
- [ ] Phone width (390px) played; tap targets reachable; restart one tap
- [ ] Toggle test: disabling each layer is noticeable; if not, retune or cut it
