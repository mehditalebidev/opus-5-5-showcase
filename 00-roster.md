# Opus 5.5 · Ten Worlds — Roster

## Inputs used

```
MODEL_NAME       = Claude Opus 5.5
COLLECTION_NAME  = Opus 5.5 · Ten Worlds
COLLECTION_SLUG  = opus-5-5
PROJECT_COUNT    = 10
HOME_URL         = https://mehditalebi.dev
GALLERY_URL      = https://mehditalebi.dev/showcase/opus-5-5/
AUTHOR           = Mehdi Talebi
YEAR             = 2026
HOME_REGION      = Munich, Bavaria, Germany
```

Each page is published at `https://mehditalebi.dev/showcase/opus-5-5/<slug>/`.

## Overrides to `meta-prompt.md` (the file was written for 20 projects)

1. The collection has **10** projects. In the shared page shell, write `NN / 10` (not `NN / 20`)
   and the footer link text `All 10` (not `All 20`). Everything else in shared blocks A and B
   stays verbatim.
2. `GALLERY_URL` is `https://mehditalebi.dev/showcase/opus-5-5/` (not `/gallery/…`).
3. Track counts are halved: P 3, T 2, E 3, W 2. Energy uses 3 of the 5 types: trading game (02),
   explorable explanation (05), European map (09).
4. Diversity minimums are halved (rounded up). See the self-check.

## Part 1: Roster

| # | Title | slug | Track | Who uses it / who to send it to | Place | Style ID + name | Why this style (≤ 10 words) | Hero technique | Layout | Light/Dark | Hook (≤ 15 words) |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 | Piped | piped | P | Konditorei owners; families who order birthday and christening Torten | München · Haidhausen (fictional "Konditorei Hagebutte") | L7 Cake and frosting | The page is made of what the shop sells | SVG | site | Light | Build your Torte layer by layer; price, allergens and pickup date update live. |
| 02 | Gate Closure | gate-closure | E (trading game) | Intraday traders, analysts, energy students; send to trading desks | DE-LU bidding zone (TenneT area) | E1 Institutional trading terminal | Traders trust dense amber numbers on black | Canvas 2D | app | Dark | Your wind forecast is wrong. Close the gap before the market closes. |
| 03 | Bridge Days | bridge-days | T | Employees in Bavaria who plan next year's leave | Bayern (statewide) | K22 Typography first | Dates are the product; big numerals scan fast | DOM/CSS | app | Light | Find the bridge days, plan the whole year, import it with one file. |
| 04 | Maypole Night | maypole-night | W | Bavarians, Burschenvereine, friends of Bavaria | Oberland · fictional village near Miesbach | A2 16-bit RPG pixels | Lantern-lit night village suits 16-bit pixel art | Canvas 2D | app | Dark | Guard your village maypole for eight April nights. The neighbours want it. |
| 05 | Merit | merit | E (explorable) | Students, journalists, energy analysts | Germany (DE-LU) | B4 Bauhaus | Capacity blocks become pure Bauhaus rectangles | SVG | app | Light | Move the wind slider and watch which plant sets the price. |
| 06 | Picture Palace | picture-palace | P | Owners of small art-house cinemas; Munich film fans | München · Obergiesing (fictional "Lichtspiele Bergl") | J13 Weimar cabaret and New Objectivity | 1920s film posters are cinema's own heritage | DOM/CSS | site | Dark | Tonight's programme as a 1920s poster, with seat requests and calendar files. |
| 07 | Paper Trail | paper-trail | T | New arrivals in Munich; HR teams that relocate staff | München · citywide | K23 Metropolitan | A city-guide feel makes bureaucracy feel navigable | DOM/CSS | app | Light | Your Munich paperwork route, in the right order, with real deadlines. |
| 08 | Chime Tower | chime-tower | W | Munich families, tourists, music-loving kids | München · Altstadt (Marienplatz) | J17 Maypole and guild signs | Painted guild figures suit a tower clock show | SVG | app | Light | Compose a tower show of chimes and dancing figures; share it as a link. |
| 09 | Coupling | coupling | E (map) | Energy analysts, journalists, students | Europe (SDAC bidding zones) | E10 Satellite / GIS ops | Dark basemap lets price heat and flows glow | WebGL | app | Dark | Scrub through a day of European prices and cross-border flows. |
| 10 | End Grain | end-grain | P | Carpenters' workshops; homeowners who want custom shelves | Lüneburg, Lower Saxony (fictional "Tischlerei Fennhorst") | L10 Wood marquetry | Inlaid veneers show the joiner's own craft | SVG | site | Dark | Configure a solid-wood shelf; price and cut list update live. |

### Allocation: background colour family and display font stack

Each page must use these values, so that no two pages share a background family or a display stack.

| # | Background family (hex) | Display font stack |
|---|---|---|
| 01 | rose pink `#fbe3e6` | "Snell Roundhand", "Segoe Script", "Brush Script MT", cursive |
| 02 | black `#07080a` | ui-monospace, "SF Mono", Menlo, Consolas, monospace |
| 03 | lime `#eef6b0` | "Avenir Next Condensed", "Arial Narrow", "Roboto Condensed", sans-serif |
| 04 | deep purple `#1a1230` | in-canvas bitmap font; HTML: "Courier New", "Nimbus Mono PS", monospace |
| 05 | ecru `#efe8d8` | Futura, "Century Gothic", "URW Gothic", sans-serif |
| 06 | oxblood `#2a0c10` | Didot, "Bodoni 72", "Bodoni MT", serif |
| 07 | pale turquoise `#d7efee` | system-ui, -apple-system, "Segoe UI", Roboto, sans-serif |
| 08 | sky blue `#d9e8f6` | Palatino, "Palatino Linotype", "Book Antiqua", serif |
| 09 | dark teal `#081c22` | Verdana, Tahoma, "DejaVu Sans", sans-serif |
| 10 | dark walnut `#2b1d14` | "Hoefler Text", Baskerville, "Baskerville Old Face", Garamond, serif |

### Self-check (minimums scaled from 20 to 10)

| Rule | Count / value | Result |
|---|---|---|
| Track P = 3 | 01, 06, 10 | ✓ |
| Track T = 2 | 03, 07 | ✓ |
| Track E = 3, different types | 02 trading game · 05 explorable · 09 map | ✓ |
| Track W = 2 | 04, 08 | ✓ |
| Tracks mixed, not grouped | P E T W E P T W E P: no two neighbours share a track | ✓ |
| P: ≥ 2 in Munich or Oberland | 01, 06 | ✓ |
| P: ≥ 1 elsewhere in Germany | 10 Lüneburg | ✓ |
| Munich ≥ 4, different districts | 01 Haidhausen, 06 Obergiesing, 07 citywide, 08 Altstadt | ✓ |
| Oberland or elsewhere in Bavaria ≥ 2 | 03 Bayern, 04 Miesbach area | ✓ |
| Elsewhere in Germany or Europe ≥ 2 | 02, 05, 09, 10 | ✓ |
| Style IDs used one time only | 10 different IDs | ✓ |
| Fit tags include the track | L7 P · E1 E · K22 T · A2 W · B4 E · J13 P · K23 T · J17 W · E10 E · L10 P | ✓ |
| Families ≥ 4 | J, K, L, A, B, E = 6 | ✓ |
| Family J: 2 to 3 | J13, J17 | ✓ |
| Family K: 2 to 3 | K22, K23 | ✓ |
| Family L: 1 to 2, ≥ 1 on a pitch site | L7 (01), L10 (10) | ✓ |
| Family A ≥ 1 / Family B ≥ 1 | A2 / B4 | ✓ |
| Any other family ≤ 2 | E = 2 | ✓ |
| Light ≥ 4 / Dark ≥ 3 | 01, 03, 05, 07, 08 = 5 / 02, 04, 06, 09, 10 = 5 | ✓ |
| Unique background family and display stack | see allocation table | ✓ |
| Hero SVG ≥ 2 / DOM ≥ 2 / Canvas ≥ 2 / WebGL ≥ 1 | 01, 05, 08, 10 / 03, 06, 07 / 02, 04 / 09 | ✓ |
| All pitch sites use layout `site` | 01, 06, 10 | ✓ |
| Titles in English, 1 to 3 words | all 10 | ✓ |
| EXCLUDE list respected | no title or concept repeats | ✓ |
