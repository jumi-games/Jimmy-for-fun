---
name: nanobanana-layers
version: 1.1.0
description: Produce game-ready layered, transparent, recolored image assets with Nano Banana 3 in Google Flow / Gemini — isolate objects, decompose a flat image into same-canvas layers, export real transparent PNGs, and recolor props by exact hex. Use when making sprites, backgrounds, props, or UI art for a game; when an AI image needs cutouts or layers before it can move; or when restyling existing art (e.g. cyberpunk palette) without regenerating everything. Includes copy-paste prompts, a layer validator that catches fake transparency, and a contact-sheet script. Free-tier aware; no paid tools required.
license: MIT
---

# Nano Banana Layers — isolate, decompose, recolor

A flat AI image can't move. Layers can: background stays, character
slides, prop glows, text swaps. Nano Banana 3 (in Google Flow and the
Gemini app) can isolate objects, split a flat image into layers,
export real transparent PNGs, and recolor by exact hex value. This
skill is the production loop around that: prompt → download → validate
→ contact-sheet → ship. Never skip validation — models happily export
a checkerboard baked into the pixels and call it "transparent".

## The four moves

| Move | What you get | Prompt shape |
|------|--------------|--------------|
| Isolate / cutout | One subject, real alpha PNG | "Remove the background completely, real transparent PNG (alpha channel, not white, not checkerboard). Keep only X…" |
| Decompose | Same-canvas layers: background / subjects / props / text | "Decompose into separate full-canvas layers, same size and coordinates: layer 1 clean background with foreground removed and hidden areas restored; layer 2 …" Name every layer — unnamed objects stay in the background. |
| Hex recolor | Same shape/shading, new palette | "Recolor only X to exact hex #00F0FF with #FF2E88 accents. Keep shape, shading, texture, position. Change nothing else." |
| Atmosphere draft | Cheap mood/background variants | Generate wide, empty center stage, no characters, no readable text; pick one, then spend precision moves on it. |

Full copy-paste prompts: `references/prompts.md`.

## Budget the free tier (Flow, as of 2026-12)

- Nano Banana 3 native 1K: **20/day** — spend only on final moves
  (cutout, decompose, recolor). Think before each press.
- Nano Banana 2.1 + 2 Lite: **400/day shared** — atmosphere drafts,
  background variants, throwaway exploration.
- 2K upscale: 200/day. Images cost 0 credits; 24h rolling reset;
  failures don't count. Features vary by product and plan — if a
  layer tool (e.g. Flow Image Extract / SVG Editor) is paywalled on
  your account, fall back to prompt-based moves above; they work
  without it. Don't buy a plan to unlock a button.

The cheap combo that replaces a paid mood tool: draft atmosphere with
the 400/day model → lock composition → precision moves with the
20/day model → validate locally.

## Workflow

1. **Reference first.** If the asset must depict a specific character,
   upload reference images and say "use this exact character" in the
   prompt. Describe the non-negotiables (colors, markings, outfit,
   proportions) — the model will drift on whatever you don't pin.
   No reference upload = generic lookalike. Keep the upload as
   evidence next to the output.
2. **Draft cheap.** Atmosphere/backgrounds on the high-quota model.
   Empty center stage where gameplay happens; no readable text
   (gibberish signs age badly — add real text as its own layer).
3. **Precision moves.** Cutout / decompose / recolor on Nano Banana 3.
   One move per generation; stacking asks ("cut out AND recolor AND
   move left") multiplies drift.
4. **Validate.** `python3 scripts/validate_layers.py layers/*.png
   --against original.png` — checks real alpha (transparent % > 1,
   not baked checkerboard), same canvas across layers, bbox sanity,
   and recomposite error vs the original. Exit 2 = reject, regenerate.
5. **Eyeball.** `python3 scripts/contact_sheet.py layers/*.png -o
   contact.jpg` — each layer on checkerboard + dark, plus the
   recomposite. Look at edges, thin parts (whiskers, fingers, wires),
   and anything the model "helpfully" fixed.
6. **Ship with a manifest.** Name layers `01-background.png`,
   `02-<subject>.png`, `03-<prop>-<HEX>.png`; record prompt, model,
   date, and quota spent. Future-you will recolor again.

## Rules that keep assets usable

- **Real alpha or it didn't happen.** `transparent_pct ≈ 0` means the
  checkerboard is paint. Reject even if it "looks transparent".
- **Same canvas, same coordinates.** Layers that don't align are
  stickers, not layers. The validator enforces it.
- **Recolor props, backgrounds, UI — not identity.** Faces, markings,
  and character-defining colors stay. If a generated character's
  defining features come out wrong, regenerate; never paint over
  them programmatically to fake correctness.
- **One art direction per game.** Layers from different styles in one
  scene read as a sticker pack. Recolor is how you pull a stray prop
  into the scene's palette — that's its best use.
- **Edges at game size.** Judge the contact sheet at the size the
  sprite will actually render (e.g. 128px), not full-res. Halos that
  vanish at render size are fine; halos that survive are not.
- **Label AI output.** SynthID/C2PA marks ride along; keep them.
  Don't pass generated art off as photography.

## Jumi house rules (this repo)

- Generating Jumi: upload `assets/jumi-sit.webp` (primary) +
  `assets/jumi-stand.webp` first, prompt says use this exact cat —
  orange-and-white, no clothes, both eyes cloudy with cataracts to
  different degrees (one very cloudy, the other a smaller cloudy
  patch; milky, never merely pale blue, never fixed or symmetrized),
  full body. Delivery without "reference uploaded: <file>" + contact
  sheet gets returned.
- Real photos of Jumi: never recolor, paint, or filter the face/eyes.
  Style the world around the cat, not the cat.
- Free line: no Midjourney, no paid Flow plan. Draft 400/day →
  precision 20/day → local validation is the whole pipeline.

## Files

- `references/prompts.md` — copy-paste prompt pack (cutout, decompose,
  recolor, atmosphere) with slots to fill.
- `references/checklist.md` — pre-ship checklist per move.
- `scripts/validate_layers.py` — alpha/canvas/bbox/recomposite check.
- `scripts/contact_sheet.py` — checkerboard + dark + recomposite sheet.
- `examples/` — a worked layer set (background / subject cutout /
  hex-recolored prop / recomposite) that passes the validator.
