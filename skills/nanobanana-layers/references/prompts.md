# Prompt pack — copy, fill slots, paste into Flow / Gemini

Slots in `<angle brackets>`. One move per generation.

## 1. Cutout / isolate (transparent PNG)

```
Remove the background completely and output a real transparent PNG
(alpha channel, not white, not checkerboard). Keep only <subject,
with its non-negotiable features spelled out>. Full body, centered,
margin around edges, no text, no shadow baked in.
```

With a reference image uploaded, add: `Use the exact <character>
from the reference image — same <markings / colors / proportions>.
Do not redesign it.`

Jumi version (reference: `assets/jumi-sit.webp` + `jumi-stand.webp`):

```
Remove the background completely and output a real transparent PNG
(alpha channel, not white, not checkerboard). Keep only the exact cat
from the reference: orange-and-white, no clothes, both eyes cloudy
with cataracts to different degrees (one very cloudy, the other a
smaller cloudy patch; milky, not merely pale blue; do not fix or
symmetrize). Full body, centered, margin around edges, no text, no
shadow baked in.
```

## 2. Decompose into layers

Name every layer; anything unnamed stays baked into the background.

```
Decompose this image into separate full-canvas layers, same size and
coordinates: layer 1 clean background with foreground removed and
hidden areas restored; layer 2 <subject> only on transparent
background; layer 3 <prop> only on transparent background; layer 4
any text only on transparent background. Return each layer as its
own PNG.
```

If the tool returns one image instead of separate files, ask for one
layer at a time: `Output only layer 2 (<subject>) as a transparent
PNG, same canvas size and position as the original.`

## 3. Hex recolor (props / background / UI only)

```
Recolor only <prop> to exact hex <#00F0FF> with <#FF2E88> accent
bands, <cyberpunk neon rim light>. Keep its shape, shading, texture
and position. Do not change <the character>, the background, or
anything else.
```

Palette pulls a stray asset into the scene: sample the scene's two
dominant hexes first, then recolor the prop to those — not the other
way around.

## 4. Atmosphere draft (high-quota model)

```
<Setting> background for a browser game, <palette hexes> signs with
no readable text, <surface / weather detail>, empty center stage,
<art style>, no characters, no people, wide 16:9.
```

Generate many, pick one, then spend precision moves (1–3) on it.
Drafts are for composition and mood, never final character art.

## Failure phrases worth adding

- Edges fringed: `clean hard edges, no halo, no fringe`
- Model adds stuff: `do not add any objects, text, or watermark`
- Subject drifts: re-upload the reference and repeat the
  non-negotiables verbatim; don't argue with the model in prose.
- "Transparent" but checkerboard: say `alpha channel` explicitly
  (prompt 1 does); then let the validator be the judge.
