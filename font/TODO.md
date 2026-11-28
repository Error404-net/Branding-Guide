# Error404 Mono — to-do

Status: v0.1 built (`Error404Mono-Regular.ttf`). Hybrid: Share Tech Mono caps/digits/punctuation +
JetBrains Mono lowercase/symbols/arrows. Ø on the constellation edge angle (45.75°).

## Blocking the logo re-render
- [x] Zero design decided 2026-11-26 (`zero_glyphs.py`, `previews/zero-round1..4.png`): 45.75° edge angle, wide bowl (x 52..488),
      thin 60-unit slash, square tips, solid crossing. Digit 0 tip +40 (stays in cell); Ø tip +110 (logo/display).
      Clearance check passes: Ø clears the 4s by 3.9 / 5.9 units, lines-to-text 3.4, zero overlap.
- [ ] Regenerate `previews/specimen.png` and `previews/mark-newfont.png` (still show the old zero)
- [x] O decided: true oval, 535 wide, overshoot 14 (`round_glyphs.py`, b3)
- [x] Q, D, C, G follow the round O (`round_glyphs.py`, a1)
- [x] Constellation icon glyph at U+E404 (`icon_glyph.py`, a1)
- [ ] Outline the "4Ø4" text in every mark SVG (remove the font dependency from the marks)
- [ ] Update `scripts/verify-marks.py` and BRAND.md "Mark build spec": font name, Ø angle 45.75°, slash role = continuation
- [ ] Re-render all PNG/social/Office/Entra/Discord/YouTube/LinkedIn assets from the outlined SVGs
- [ ] Confirm the Ø clearance check (`check_mark_clearance.py`) passes on the final font

## Font quality
- [x] Bold: `make_bold.py` → `Error404Mono-Bold.ttf` (b2: +25/side, width kept). Rerun after any Regular change
- [ ] Check the Ø and 0 at 16 px and 24 px (MOTD, favicons, OBS overlays)
- [ ] Hinting / ttfautohint pass for screen sizes
- [ ] Kerning and spacing review on lowercase (donor glyphs were rescaled, not hand-spaced)
- [x] Lowercase fitted to caps: x-height 490, stems 87 (`lowercase_fit.py`, b1)
- [x] Confusables (1 l I |, 5S, 8B, rn m) checked: already distinct
- [x] Box-drawing and block elements: in the Nerd Font build (patcher); not yet in the plain Error404 Mono files
- [ ] Extra arrows and math symbols as needed
- [x] Prompt symbols ± … ✔ ✘ ⇡ ⇣ (`extra_symbols.py`); ❯ and box drawing come with the Nerd Font patch
- [x] Nerd Font build (`patch_nerd.sh`, a2, standard width) → `nerd/`
- [x] Upstream licence files verbatim in `licenses/`; README GREETZ

## Terminal (Nerd Font) — needed before the install steps can be published
- [ ] Build `Error404MonoNerdFont-Regular.ttf` and `-Bold.ttf` (Nerd Fonts patcher), PostScript name `Error404MonoNF`
- [ ] Assign the constellation OS icon to U+E404 (private-use area) in the patched build, and check it at 12–16 px
- [ ] Publish at `https://branding.error404.net/font/nerd/` (the URL in BRAND.md must resolve)
- [ ] Bold for the Nerd build depends on the true-bold item above
- [ ] Test the `perl` p10k edit on a stock `~/.p10k.zsh` (the substitution needs the commented OS-icon line). Tested on a sample only
- [ ] Confirm the final reload step (`exec zsh`) — it was not in the original steps and was added as a default

## Licence and distribution
- [x] Licence: font OFL 1.1 (`OFL.txt`), scripts MIT. Still verify upstream copyright lines against each donor's OFL.txt
- [ ] Confirm the name "Error404 Mono" does not clash with an existing font name
- [ ] Web font (woff2) for the styleguide and the brand page
- [ ] Brand Center upload package (manual)

## Where the font lands (after v1.0)
- [ ] Mark spec (BRAND.md "Mark build spec") still names Share Tech Mono: update with the font switch
- [ ] Replace Share Tech Mono in the Office templates (re-embed the .docx font; PPTX embedding still not done)
- [ ] Replace the Share Tech Mono references in index.html, Hugo CSS, Discord theme, OBS overlays, brand-mcp, Technitium block page
- [ ] Keep Courier New in the paper/Machine-mode docs and email signatures (email clients cannot load web fonts)
- [x] WOFF2 web build (`make_web.py` → `web/`) for pages, SharePoint brand center, Viva Connections
- [ ] Upload the WOFF2 pair to a real brand center and confirm the Font family column fills in
