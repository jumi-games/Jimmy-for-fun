# Pre-ship checklist — layered / transparent / recolored assets

## Every asset
- [ ] Reference image was uploaded when identity matters; upload noted
      next to the output (file name), not just claimed.
- [ ] `validate_layers.py` exit 0: real alpha, same canvas, sane bbox.
- [ ] Contact sheet eyeballed on checkerboard AND dark background.
- [ ] Judged at actual render size (e.g. 128px), not full-res.
- [ ] Manifest entry: prompt, model, date, quota spent, layer names
      `01-background / 02-<subject> / 03-<prop>-<HEX>`.

## Cutout
- [ ] transparent_pct > 1 (not baked checkerboard / white box).
- [ ] Thin parts survived: whiskers, fingers, wires, tails, ears.
- [ ] No baked shadow, no text, margin around edges.
- [ ] Defining features unchanged (markings, eye condition, outfit).
      Wrong = regenerate, never paint over.

## Decompose
- [ ] Every named layer returned as its own PNG, same size/coords.
- [ ] Background layer has hidden areas restored (no subject-shaped
      hole, no ghost outline).
- [ ] Recomposite MAE low vs original (`--against`); position exact.
- [ ] Nothing important left unnamed in the background layer.

## Hex recolor
- [ ] Only the target changed; character/background untouched.
- [ ] Shape, shading, texture, position preserved.
- [ ] New palette matches the scene it will live in (sampled hexes).
- [ ] Identity colors (face, markings) NOT recolored.

## Budget
- [ ] Drafts spent on high-quota model; precision model (20/day)
      only on final moves.
- [ ] No paid plan / paid tool used to unlock a button; prompt-based
      fallback tried first.
- [ ] AI marks (SynthID/C2PA) left intact; art not passed off as photo.
