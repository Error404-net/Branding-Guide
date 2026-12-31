# Error404 — brandkit

One-screen quick reference. For the full system see [`BRAND.md`](./BRAND.md)
(identity) and [`DESIGN.md`](./DESIGN.md) (implementation tokens).

**Tagline (locked)** — `!ignore → return "404: style not found"`
Not used in the email signature — see [`BRAND.md`](./BRAND.md) § Tagline & Slogans.

**Direction** — 90s warez-scene ASCII, phreaking, arcade, new-wave hacker.
Maximalist, textured, arcade-bright. The texture is the brand.

---

## Color — Arcade New Wave (locked)

| Swatch | Hex | Job |
|---|---|---|
| Background | `#231451` | Primary surface |
| Deep background | `#170C38` | Page shell, load fallback |
| Foreground | `#F4F1FF` | Text, reversed marks |
| Blue | `#4DE1FF` | Links, primary actions |
| Pink | `#FF5FA2` | Highlights, second glitch layer |
| Yellow | `#FFE156` | Taglines, callouts, CTAs |
| Mint | `#37F0A6` | Rules, dividers, status |

Each accent keeps one fixed job everywhere. Max two accents per surface.

---

## Type

| Role | Face | Fallback |
|---|---|---|
| House | Error404 Mono (Regular, Bold) | `Consolas, "Liberation Mono", "Courier New", monospace` — all text, headings, the `4Ø4` text |

Never more than two mono families on one surface. Always write the generic
fallback — a bare family name falls back to *serif*, not monospace.

---

## Mark

The Libra constellation mark: a node-link graph plotted from real Libra star
positions and magnitudes, with `4Ø4` centered in the scales' quadrilateral —
every variant, not just one cut. No halo or oval backdrop behind the text;
that treatment was tried and retired for good.

- Clear space: the height of one `4` glyph, all sides.
- Minimum: 24px flat, 128px full texture.
- Never stretch, skew, recolor off-palette, or place on a busy background
  without a scrim.

---

## Three modes, no fourth

| Digital | Machine | Machine Night |
|---|---|---|
| Screens you control | Automated senders, plain-text mail, paper, PDF, Word | Dark terminals, consoles, dark alerts, dashboards |
| Full palette, glow, glitch lockup | `#000000` on `#FFFFFF`, flat black mono mark | `#FFFFFF` on `#000000`, flat white mono mark |

If a machine sends it, or it has to survive as plain text or paper → Machine mode.
Use Machine Night mode when that system surface renders dark. Paper always uses
Machine mode. PowerPoint is the one exception and stays Digital.

---

## Avoid

Corporate SaaS gradients · soft rounded-corner cards · Inter or Roboto ·
emoji as icons · any "clean flat design" pass that sands off the texture.

---

## Writing

Plain language for anything instructional — one idea per sentence, short
sentences, active voice, one term per concept. Flavor lives in the tagline and
the texture, not the documentation.

Say **mark** (the graphic), **wordmark** (the lettering), **lockup** (both),
**variant** (a version). Not colorway, cut, or pull.

Published copy is impersonal. Never use real contact details in a template or
mockup — placeholder tokens only.
