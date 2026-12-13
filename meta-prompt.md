# Meta-prompt: 20 useful single-page web projects

<!--
How to use: fill in the 3 values marked {{…}} in the INPUTS block, then paste this whole file
into the model that writes the briefs. The briefs it writes are the prompts you later give,
one by one, to the model under test.
-->

## Your role

You are an art director, a product designer and a senior creative technologist. You write build
briefs for ambitious single-file web projects. A different AI model will receive each brief
**alone** and build the page from it. That model sees nothing else: not this text, not the other
briefs, not the roster. So every brief must be complete on its own.

## Inputs

```
MODEL_NAME       = {{MODEL_NAME}}            # the model that will BUILD the pages, e.g. "Claude Opus 5.5"
COLLECTION_NAME  = {{COLLECTION_NAME}}       # e.g. "Opus 5.5 · Twenty Worlds"
COLLECTION_SLUG  = {{COLLECTION_SLUG}}       # e.g. "opus-5-5"
PROJECT_COUNT    = 20
HOME_URL         = https://mehditalebi.dev
GALLERY_URL      = https://mehditalebi.dev/gallery/{{COLLECTION_SLUG}}/
AUTHOR           = Mehdi Talebi
YEAR             = 2026
HOME_REGION      = Munich, Bavaria, Germany
EXCLUDE          = Six Degrees of Wikipedia, Dustline, Hue Knew, The Last Train Home, Sonnenplatz,
                   Sorting Visualizer, Föhn (Munich weather), Munich Deals, Mapper Benchmarks, MyFi
                   # existing projects of the author: do not repeat their titles or their concepts.
                   # Add titles, concepts and style IDs from earlier collections here.
```

## The goal

Write 20 briefs. Each brief must produce a **finished, useful web product**: something a real
business could adopt, or something real people would bookmark, use and share. It is not a demo
or an art piece only. At the same time, each project has its own strong art direction and its
own design guide, so no two pages look alike. All 20 pages share one page shell (a small header
and a small footer), so the collection reads as one series: same skeleton, different skin.

The author lives in Munich. The author will send some pages to real businesses as a pitch, and share
others with people in Munich, in Germany, and in the European energy sector. Write for that.

## The four tracks (exact counts)

| Track | Count | What it is |
|---|---|---|
| **P · Pitch site** | 5 | A complete website for one **type** of local business, ready to show to a real owner of that type. |
| **T · Public tool** | 5 | A tool for people in Munich, Bavaria or Germany that solves a real task in under a minute. |
| **E · Energy** | 5 | A product about the German and European energy sector: trading, markets, grids, home energy. |
| **W · Wildcard** | 5 | A playful, shareable project with a Munich, Bavarian or German theme: a game, a creative toy or an interactive story. |

### Track P · Pitch site (5)

The model for this track: a page for a small mountain railway that is both a beautiful
mid-century travel poster and a working timetable and fare sheet. An owner sees it and wants it.

- Choose 5 **different** business types. A good choice has all of these: small and medium
  businesses of this type often have weak websites; the type has a real task that a smart page
  can do (timetable, prices, availability, menu, booking request, configurator); the type
  exists in many places, so one page can be pitched to many owners.
- At least 3 of the 5 are in Munich or the Bavarian Oberland. At least 1 is elsewhere in Germany.
- Pool of ideas (choose from it or invent better ones): mountain cable car or rack railway,
  lake boat line, beer garden, bakery or Konditorei, mountain hut, bike workshop or e-bike rental,
  climbing or bouldering gym, carpenter's workshop with a configurator, small brewery,
  Tracht or Dirndl tailor, physiotherapy practice, driving school, small art-house cinema,
  cabaret or small theatre, holiday flat or Pension, farm shop, ice-cream parlour, sauna or
  thermal spa with an infusion schedule, ski school, music school, solar installer, small
  municipal utility (Stadtwerke), local museum, rowing or sailing club, Christmas-market stall.
- The business is **fictional**: invent a plausible name that is not the name of a real business
  in that place. Real towns, districts, mountains and lakes are allowed.
- Required features for every pitch site:
  1. One **hero feature** that is the reason to pitch: an interactive timetable with a live
     "next departure", an availability calendar, a price configurator, an infusion schedule with
     a "now" marker, a menu with allergen filters. It works with real logic, not only looks.
  2. **Opening hours with live status** ("Jetzt geöffnet · schließt in 2 h 10 min"), computed in
     the `Europe/Berlin` time zone, aware of Bavarian public holidays (computed, Easter included)
     and of seasonal hours.
  3. **A request flow without a backend**: a form that checks its input and then opens a
     pre-filled email (`mailto:`), and/or downloads an `.ics` calendar file, and/or shows a
     printable confirmation. The page says clearly that this is a request, not a booking.
  4. **German first, English second**: a DE/EN switch. All text lives in the CONFIG block.
  5. **A print view** (`@media print`): a clean A4 sheet of the most useful content (timetable,
     price list, menu).
  6. **Local SEO**: semantic HTML and a JSON-LD `LocalBusiness` (or a better subtype) block that
     is generated from CONFIG.
  7. **Impressum and Datenschutz** sections with sample data, clearly marked "Beispiel – vor
     Veröffentlichung ersetzen". The Datenschutz text says that the page sets no cookies and uses
     no tracking (this is true for these pages, and it is a selling point).
- Style: choose a style with the fit tag `P` that a real owner would be proud to show to
  customers. A material style that matches the trade is often the strongest choice (knitted wool
  for a yarn shop, frosting for a Konditorei). Keep the style strong: no generic template look.

### Track T · Public tool (5)

- Each tool solves one real task for people in Munich, Bavaria or Germany, in under a minute,
  and gives a result that the user can keep: a shareable URL, an `.ics` file, a CSV, a printable
  sheet, or a PNG image.
- Pool of ideas (choose from it or invent better ones): a bridge-day ("Brückentage") vacation
  planner for Bavaria with `.ics` export; a mountain-hike time planner with the DAV time formula,
  an elevation profile and a "last train home" check; a rail delay compensation calculator; a
  newcomer's bureaucracy roadmap for Munich (Anmeldung, tax ID, health insurance, broadcasting
  fee) as an interactive checklist; a waste-sorting trainer; a Bavarian dialect phrasebook that
  uses the browser's speech synthesis; an Oktoberfest day planner and budget; a moving-house
  planner; a commuter-allowance calculator; a rent and utility-bill checker.
- Rules and numbers must be correct to the best of your knowledge. Put every rule constant in
  the CONFIG block with the year it applies to, so the author can update it. Show a short
  disclaimer ("Ohne Gewähr · keine Rechts- oder Steuerberatung") where it applies.
- Style: choose a style with the fit tag `T`. The tool must stay fast and clear to use.

### Track E · Energy (5)

Exactly one of each:
1. **A trading simulator or game**: for example continuous intraday trading against a wind
   forecast error before gate closure, with an order book, a position, P&L and imbalance costs.
2. **A professional analysis tool that accepts the user's data**: for example a battery-storage
   arbitrage optimizer. The user pastes or uploads a CSV of day-ahead prices (built-in sample
   data loads first), sets power, capacity, efficiency and cycle limits, and the tool computes
   the optimal schedule (for example with dynamic programming) and the revenue. Export the
   schedule as CSV.
3. **An explorable explanation**: for example the merit order and price formation, negative
   prices, redispatch between north and south Germany, or frequency and balancing reserves.
   Sliders change the inputs and the result updates at once.
4. **A consumer tool for German households**: for example a balcony-solar ("Balkonkraftwerk")
   yield and payback calculator, a heat pump versus gas boiler cost comparison, or a planner for
   dynamic electricity tariffs (when to run the dishwasher or charge the car).
5. **A European map or dashboard**: for example bidding zones, prices and cross-border flows,
   or the generation mix by country, with a time scrubber.

Rules for this track:
- Use correct terms and explain each one in a tooltip or a glossary drawer (for example
  day-ahead, intraday, MTU, bidding zone, merit order, redispatch, FCR, aFRR, imbalance price).
- Context you can use: the German–Luxembourg bidding zone (DE-LU); the day-ahead auction of the
  single European market coupling closes at 12:00 CET for the next day and has used 15-minute
  products since October 2025; continuous intraday trading runs until shortly before delivery;
  Germany has four TSOs (50Hertz, Amprion, TenneT, TransnetBW). Use other facts only when you
  are confident. Mark illustrative numbers as "illustrative" and put them in CONFIG.
- Simulated data must look plausible: a solar dip at midday, evening peaks, weekend effects,
  negative prices on sunny spring weekends. Label it "Simulated data".
- These pages are education and analysis. They give no investment advice and say so in one line.
- Style: choose a style with the fit tag `E`. The numbers must stay easy to read and trust.
- Audience: energy traders, analysts and students. English first, with the German term shown
  where it is common (Energiewende, Redispatch, Strompreis).

### Track W · Wildcard (5)

- Original, playful and shareable: something people send to friends. A game (any genre, but
  no copy of an existing game), a creative toy, or an interactive story.
- The theme is Munich, Bavaria or Germany: places, seasons, customs, history, dialect, food,
  transport, weather.
- It still needs depth: a core loop, progression, and a reason to play again.
- Style: choose a style with the fit tag `W`. This is the place for the boldest styles
  (plush, knitted, pixel, snow globe, pop-up book).

## Quality bar for every project

1. **It does a real job.** Name the user and the task in one sentence. If nobody would use it
   twice, change it.
2. **At least 3 features that work together.** Example: a timetable, a fare calculator and a
   request form share the same selected trip.
3. **Real logic with real numbers.** The brief states the rules: prices, timetables, formulas,
   limits, states. No vague words such as "engaging" or "dynamic" without a concrete rule.
4. **All content in one CONFIG block** at the top of the script (`const CONFIG = { … }`), with
   a comment "Edit this block to adapt the page". It holds the business or tool data, the rule
   constants, the DE/EN strings and the sample data. Changing CONFIG must be enough to adapt the
   page for a real client.
5. **German locale.** Numbers, dates and money use `de-DE` formats (`1.234,56 €`, `24.12.2026`,
   24-hour times) through `Intl`. The time zone is `Europe/Berlin`.
6. **Alive on first load.** The page shows real-looking content at once: today's timetable, a
   computed result, sample data. No empty first screen.
7. **One memorable visual moment** that fits the style: an animated scene, a live diagram, a
   drawing that reacts to the data. Useful and beautiful at the same time.
8. **Persistence and sharing.** Save settings in `localStorage`. Put shareable state in the URL
   hash where it makes sense.
9. **Full input support.** Pointer, touch and keyboard all work. Main shortcuts show in the UI.
10. **A target size of roughly 1,000 to 3,000 lines** in the final file. Say this in the brief.

Do not propose these, they are too simple or not original: plain to-do lists, plain
calculators with no context, clocks, portfolio pages, quote generators, single-screen forms,
copies of an existing website, and any recreation of an existing game, app, brand, character or
artwork (even when renamed). A known genre is fine. A known title is not.

## Diversity rules for the set of 20

**Places:** at least 8 projects are set in Munich (spread them over different districts), at
least 3 in the Bavarian Oberland or elsewhere in Bavaria, and at least 3 elsewhere in Germany
or Europe. Energy projects can be Germany-wide or Europe-wide.

**Visual style:**
- Pick every style from the Style catalog below with the "How to choose" steps, or invent a
  new one of the same precision (ID `X1`, `X2`, …).
- The style's fit tags must include the project's track.
- Use each style ID **one time only**. Use at least 7 different families.
- Use 4 to 6 styles from family J (German and Munich heritage).
- Use 3 to 5 styles from family K (professional and contemporary).
- Use 2 to 4 styles from family L (tactile, toy and novelty materials). At least 1 of them is
  on a pitch site.
- Use at least 1 style from family A (pixel or retro computing) and at least 1 from family B.
- Use a maximum of 4 styles from any other family.
- Theme: at least 8 light pages and at least 5 dark pages.
- No two pages may share a primary background color family or a display font stack.

**Rendering technique for the hero:** SVG at least 4 times, DOM/CSS at least 4 times, Canvas 2D
at least 3 times, raw WebGL (no libraries) at least 1 time.

**Layout:** each project is either `app` (it fills the viewport, like a tool or a game) or
`site` (it scrolls like a document, like a business website). All pitch sites are `site`.

## Facts and honesty

- Use only facts you are confident about. When a number is uncertain, mark it "illustrative"
  and put it in CONFIG.
- Never state facts about a real, named business (hours, prices, owners). Businesses are
  fictional. Public places, towns, mountains, lakes and public institutions are real.
- Sample contact data is obviously fake: `info@example.com`, `+49 89 0000 0000`.
- Simulated data is labelled in the UI. Live data shows its source and its fetch time.

## Output procedure

Write the output in two parts.

### Part 1: Roster

Write one table with these columns:

`# | Title | slug | Track | Who uses it / who to send it to | Place | Style ID + name | Why this style (≤ 10 words) | Hero technique | Layout | Light/Dark | Hook (≤ 15 words)`

- Number the projects `01` to `20`. Use a kebab-case slug.
- **Every title, tagline and slug is in English**, also for pitch sites and for German topics.
  A German word may appear only as a proper name inside an English title ("The Isar Ledger").
- A pitch site has an English title for the project. The fictional business inside the page may
  have a German name, and the page itself stays German first.
- Titles are short and memorable (1 to 3 words), not descriptive labels. Good: "Bridge Days",
  "Gate Closure", "Merit", "The Glacier Line". Bad: "Energy Price Calculator Tool".
- Mix the tracks through the list. Do not group them.

Then write a **self-check** list. Count each track, place, style, theme, technique and layout
rule, and mark it `✓` or `✗`. If a rule fails, fix the roster before you continue.

### Part 2: Briefs

Write the 20 briefs in roster order. Use the template below exactly. Each brief is 800 to 1,200
words, the shared blocks included.

If your output limit is near, stop **after a complete brief** and write
`— CONTINUE FROM BRIEF NN —` on its own line. When the user writes "continue", start again at
that brief. Never cut a brief in two.

Put each brief between the exact marker lines shown, so a script can split the file:
`===== BRIEF NN · slug =====` and `===== END NN =====`.

## Brief template

````
===== BRIEF NN · slug =====
# NN · Title
*One-line English tagline in the voice of the project.*

**Track:** … · **Place:** … · **Style:** ID Name · **Hero technique:** … · **Layout:** app/site · **Theme:** Light/Dark

Build a complete, polished, single-file web product called **Title**. Aim for 1,000 to 3,000
lines. It must feel like a finished product that real people use, not a demo.

## The product
3 to 5 sentences. Say what it is, what the user does in the first 10 seconds, and what the
user gets out of it. Name the main task in one sentence.

## Who uses it
The user (and for pitch sites, the business owner). Their problem today. Why this page is
better than a typical website or tool for this job. 2 to 4 sentences.

## Features (build all of them)
6 to 9 numbered items. Each item names concrete logic: rules, numbers, ranges, formulas,
states, and how it connects to the other features. For pitch sites, include all 7 required
pitch features. Include one item for persistence and sharing.

## Content and data
- The CONFIG block: list its top-level keys and give realistic sample content (business name,
  address, hours, prices, timetable rows, menu items, rule constants with their year, the
  sample data set). Give enough real values that the builder does not need to invent the core
  content.
- Languages: which language is the default, and that every UI string exists in DE and EN.
- Data source: "embedded sample data" or one allowed live API (see the technical rules) with
  the embedded fallback.
- Disclaimers that apply.

## Screens and states
A list of: first load (already alive), the main view, each extra view or section, the help
overlay, and the empty, loading, error, offline and print states that apply. Describe the
mobile layout (390×844): what moves where, what becomes tabs or a drawer.

## Controls
| Action | Mouse | Touch | Keyboard |
A full table for every main action.

## Design guide
- **Art direction:** 3 to 5 sentences. Describe the style, its real-world source (movement,
  medium, era, object), and how this page uses it. Be specific about rendering.
- **Palette:** 6 to 9 tokens, named after this world (for example `--alpenglow`, `--lodenstoff`),
  each with a hex value and a role. Body text must reach 4.5:1 contrast on its background.
- **Typography:** display stack, body stack and numeric stack, from system fonts only (no web
  fonts). Give sizes, weights, case and letter-spacing rules. Numbers use tabular figures.
- **Shapes and surfaces:** corner radius, border style, shadow style, grid and spacing unit.
- **Texture and rendering:** the exact techniques. Examples: integer pixel scaling with
  `image-rendering: pixelated`, ordered dithering, `feTurbulence` paper grain, misregistered
  ink layers with `mix-blend-mode: multiply`, cut-paper SVG layers, brush dabs on canvas.
- **Iconography:** how icons are drawn (inline SVG strokes, pixel sprites, stamps, pictograms).
- **Motion:** easing curves, durations, the ambient motion, and one signature animation.
  Reduced-motion behaviour.
- **Sound:** a short list of synthesized Web Audio sounds and their triggers, or "silent".
  Business sites and tools are usually silent.
- **Voice:** the tone of all UI text, and 3 sample UI strings in the default language (a
  button, a status message, an empty or error message).
- **Shell skin:** how the shared header and footer look in this style. They stay small and
  quiet next to the product.
- **Signature moment:** the one detail the user (or the business owner) will remember.
- **Avoid:** 3 to 5 specific things that would break this style or this product.

[SHARED BLOCK A: Page shell, copy verbatim with values filled in]

[SHARED BLOCK B: Technical rules, copy verbatim]

## Done when
5 to 8 product-specific checks that a person can test in 2 minutes. Then these:
- The shell matches the "Page shell" section exactly, and `CONFIG.shell = false` removes it.
- Changing a value in CONFIG (a price, a time, a name) changes it everywhere on the page.
- No console errors. Works from `file://` with the network turned off.
- No horizontal overflow at 390×844 and at 1440×900.

Return only the complete HTML file.
===== END NN =====
````

## Shared block A: Page shell

Copy this into every brief, word for word. Replace `NN`, `slug`, `Title`, `Style name`,
`app/site`, and every `{{…}}` value with the real values. Keep only the footer item 4 line
that applies to this track. Do not change anything else.

````
## Page shell (required: identical structure on every page of this collection)
This page belongs to a series. Build this shell exactly. Restyle it in this project's design
language (the "Shell skin" in the design guide), but keep the structure, order, text and sizes.
The shell is removable: `CONFIG.shell = false` hides the header and footer shell, so the page
can be handed to a client without them.

- `<body data-project="NN" data-slug="slug" data-model="{{MODEL_NAME}}" data-collection="{{COLLECTION_SLUG}}" data-layout="app/site">`
- First element: a skip link "Skip to content" to `#app`, visible only on focus.
- **Layout `app`:** `body` is a CSS grid with rows `auto 1fr auto` and `height: 100dvh`. The
  product lives in `<main id="app">` and fills the middle row. The document does not scroll on
  desktop; the product may scroll inside `main`.
- **Layout `site`:** the document scrolls normally. The shell header is the first thing on the
  page, above the site's own navigation. The shell footer is the last thing, below the site's
  own footer. The site's own content lives in `<main id="app">`.
- **Shell header** `<header class="shell-header">`, one thin row, 32 to 44px tall:
  - Left: `<a class="shell-home" href="{{HOME_URL}}">` with "←", a small logo mark and the
    text "mehditalebi.dev".
  - After it: `<a class="shell-collection" href="{{GALLERY_URL}}">{{COLLECTION_NAME}}</a>` and
    `<span class="shell-index">NN / 20</span>`. Under 600px wide, hide the collection name.
  - Right: `<span class="shell-title">Title</span>`, a DE/EN switch if the page is bilingual,
    and a `?` button (`<button class="shell-help" aria-label="Help">`) that opens the help overlay.
- **Shell footer** `<footer class="shell-footer">`, 32 to 56px tall (it may wrap to 2 lines
  under 600px), small text, items in this order, separated by "·":
  1. "Nº NN · Title"
  2. "Built by {{MODEL_NAME}} from one prompt"
  3. "Style: Style name"
  4. Track P: "Concept demo · fictional business" | Tracks T and E: "Ohne Gewähr" plus
     "Simulated data" when the data is simulated | Track W: "A Munich side project"
  5. `<a href="NN-slug.txt">Prompt</a>`
  6. `<a href="{{GALLERY_URL}}">All 20</a>`
  7. "© {{YEAR}} {{AUTHOR}}"
- Help overlay: a modal dialog with what the page does, the controls table, and a close button.
  `Esc` and the `?` key toggle it. Focus moves into it and returns to the `?` button on close.
- Also set: `<html lang>` to the active language, `<title>Title · {{COLLECTION_NAME}}</title>`,
  a `<meta name="description">`, `<meta name="theme-color">` with the page background, a
  viewport meta with `viewport-fit=cover`, and an inline SVG favicon as a data URI that matches
  the logo mark.
````

## Shared block B: Technical rules

Copy this into every brief, word for word.

````
## Technical rules
- Deliver one file, `NN-slug.html`. All HTML, CSS and JavaScript are inline.
- `const CONFIG = { … }` is the first thing in the script. It holds all content, all DE/EN
  strings, all rule constants and all sample data. No content is hard-coded elsewhere.
- Network: the page must work fully with no network. Load no CDNs, libraries, web fonts,
  images, audio files or analytics. Draw everything with SVG, Canvas, CSS or raw WebGL.
  Synthesize sound with the Web Audio API. Only if this brief names it, the page may fetch live
  data from one of these keyless public APIs: Open-Meteo (api.open-meteo.com), Bright Sky / DWD
  (api.brightsky.dev), Energy-Charts (api.energy-charts.info), Nager.Date (date.nager.at).
  Use a 6-second timeout. On any failure (offline, CORS, `file://`, bad data), use the embedded
  sample data and show the chip "Sample data". With live data, show the source and fetch time.
- Use system font stacks only, as given in the design guide.
- Use `Intl` with locale `de-DE` (or `en-GB` in English mode) and time zone `Europe/Berlin` for
  all numbers, money, dates and times.
- No cookies and no tracking. Wrap every `localStorage` and `history` call in try/catch.
- Audio (only if the page has sound): start the AudioContext on the first pointer or key event,
  and give a visible mute toggle.
- Use `requestAnimationFrame` for animation. Pause loops when `document.hidden` is true.
- Honour `prefers-reduced-motion: reduce` in CSS and JavaScript.
- Accessibility: semantic HTML, real `<button>` and `<label>` elements, `aria-label` on icon
  buttons, a visible `:focus-visible` style, `aria-live` on changing results, text contrast of
  at least 4.5:1, form errors in text (not only in color).
- Responsive: design for 1440×900 and 390×844. Re-arrange the layout for mobile; do not only
  shrink it. Touch targets are at least 40px.
- Add a print stylesheet when the page has content worth printing.
- Original work only: do not copy an existing game, app, website, brand, character or artwork.
- No "lorem ipsum", no "coming soon", no buttons that do nothing. Sample data must look real.
````

## Style catalog

Each entry has an ID, a name, its signature cues, and **fit tags** that show the tracks it suits:
`P` pitch site · `T` public tool · `E` energy · `W` wildcard. The cues are a starting point; the
brief must go further and be more specific. You may invent a new style of the same precision
when no entry fits; give it the ID `X1`, `X2`, and so on.

**How to choose a style for a project:**
1. Read the track, the audience and the place.
2. Make a shortlist of 3 styles whose fit tags include the track.
3. Pick the one that makes the product most memorable **and** still credible to its audience.
   A business owner must be proud to show it. An energy analyst must trust its numbers.
4. A material style suits a pitch site when it matches what the business makes or sells:
   knitted wool for a yarn shop, frosting for a Konditorei, tooled leather for a saddler, wood
   inlay for a carpenter, porcelain for a café.
5. Write the reason in the roster column "Why this style".

### J · German and Munich heritage
- **J1 Munich 1972 Olympic graphics** `P T E W`: pastel rainbow palette (light blue, green, orange, silver), strict grid, pictograms on 45°/90° angles, clean grotesque type. Do not copy the original pictograms.
- **J2 Munich Jugendstil magazine** `P W`: 1900s Munich magazine covers, flowing lines, flat color, decorative hand lettering.
- **J3 Blue Rider expressionism** `P W`: saturated blue and yellow, simplified animals and hills, Murnau landscapes, visible brush.
- **J4 Bavarian reverse-glass painting** `P W`: glossy black outlines, flat bright folk colors, gold accents.
- **J5 Lüftlmalerei façade painting** `P W`: painted window frames, trompe-l'œil architecture, scenes on white plaster.
- **J6 Bavarian folk and Tracht** `P T W`: blue-white lozenges, gingham, edelweiss embroidery, carved wood.
- **J7 1910s Munich commercial poster** `P T W`: flat color planes, strong light and shadow patches, bold lettering.
- **J8 German railway timetable and DIN signage** `P T E`: DIN-style type, strict tables, yellow/black/white, pictograms.
- **J9 Fraktur broadsheet** `P T W`: blackletter headlines, roman body text, woodcut vignettes, ornamental rules.
- **J10 Scherenschnitt** `P W`: black paper silhouettes, filigree cut paper, white ground.
- **J11 Erzgebirge wood folk art** `P W`: turned wooden figures, Christmas pyramids, warm wood, candle glow.
- **J12 GDR-era modernism** `T E W`: 1970s orange and brown, mosaic murals, prefab grids, enamel signs.
- **J13 Weimar cabaret and New Objectivity** `P W`: 1920s posters, sharp lines, cool realism, geometric type.
- **J14 Alpine resort poster (1950s)** `P T W`: cut-paper peaks, red/pine/glacier palette, sunlit snow, grotesque type.
- **J15 German engineering drawing** `P T E`: orthographic views, DIN title block, ISO lettering, hatching.
- **J16 Gingerbread heart (Lebkuchenherz)** `P W`: glossy brown dough, piped pastel icing borders, ribbon, sugar lettering.
- **J17 Maypole and guild signs** `P T W`: blue-white spiral stripes, painted wooden guild figures, wrought-iron signs.
- **J18 Beer-garden dappled light** `P T W`: chestnut-tree shade, moving leaf shadows, green folding tables, gravel.

### K · Professional and contemporary
- **K1 Neobrutalist** `P T E W`: raw, bold, confrontational; thick black borders, hard offset shadows, saturated flats.
- **K2 Swiss / International** `P T E`: strict grid, systematic, ultra-clean type, huge flush-left headings, black/white/red.
- **K3 Editorial magazine** `P T E`: sophisticated serif and sans pairing, columns, pull quotes, article-first layout.
- **K4 Glassmorphism** `T E`: translucent frosted layers, blurred backgrounds, depth, light borders.
- **K5 Retro-futuristic 80s** `T E W`: refined 80s vision of the future, chrome type, horizon grids, sunset gradients.
- **K6 Minimal** `P T E`: extreme reduction, maximum whitespace, only the essentials.
- **K7 Flat** `P T`: no depth, solid colors, simple icons, clean shapes.
- **K8 Material-style cards** `T E`: cards, subtle elevation shadows, ripple feedback, purposeful motion.
- **K9 Neumorphic** `T E`: soft extruded surfaces of one color, tactile buttons.
- **K10 Monochromatic** `P T E`: one hue in many tones, tonal depth.
- **K11 Scandinavian** `P T`: hygge, natural materials, light wood, warm minimalism.
- **K12 Japandi** `P T`: Japanese-Scandinavian fusion, muted earth tones, calm asymmetry.
- **K13 Dark mode first** `T E`: designed for dark interfaces, high-contrast elegance, glowing accents.
- **K14 Modernist** `P T E`: clean lines, functional beauty, timeless proportions.
- **K15 Organic / fluid** `P T W`: flowing shapes, natural curves, refined blob forms.
- **K16 Corporate professional** `P E`: trust-building, established, refined, conservative color.
- **K17 Tech forward** `T E`: innovative, clean, future-focused, precise micro-interactions.
- **K18 Luxury minimal** `P`: premium restraint, thin serifs, gold or black accents, slow motion.
- **K19 Neo-Geo** `P T E W`: refined geometric patterns, mathematical beauty, tessellations.
- **K20 Kinetic** `T E W`: motion-driven, dynamic but controlled, type and shapes in motion.
- **K21 Gradient modern** `T E`: sophisticated color transitions, depth through gradients.
- **K22 Typography first** `P T E W`: type is the hero, letterforms as design.
- **K23 Metropolitan** `P T E`: urban sophistication, cultural depth, city-guide feel.
- **K24 Bento grid** `T E`: modular tiles of different sizes, each tile one idea.
- **K25 Claymorphism** `T W`: soft inflated 3D cards, pastel, inner highlights.
- **K26 Spatial depth UI** `T E`: floating panels at different depths, parallax, soft light.
- **K27 Eco earthy** `P T E`: recycled-paper tones, moss and clay colors, honest materials.
- **K28 Hand-drawn sketch UI** `T W`: wobbly pen lines, marker fills, notebook feel.
- (Bauhaus is **B4**, Art Deco is **B7**.)

### L · Tactile, toy and novelty materials
- **L1 Knitted wool** `P W`: stitch-pattern backgrounds, cable knits, ribbed borders, yarn ends, buttons that look sewn on.
- **L2 Plush toy** `P W`: soft stuffed shapes, visible seams, fuzzy edges, button eyes, squish on press.
- **L3 Crochet amigurumi** `P W`: tiny crochet stitches, round chubby forms, yarn colors.
- **L4 Patchwork quilt** `P T W`: fabric squares with different prints, running stitches, quilted padding.
- **L5 Inflatable balloon** `W`: glossy rubber, squeeze and wobble physics, knot details.
- **L6 Gummy candy and jelly** `P W`: translucent wobbling shapes, sugar crystals, bright fruit colors.
- **L7 Cake and frosting** `P W`: piped buttercream borders, fondant panels, sprinkles, cake layers.
- **L8 Fine porcelain** `P`: white glaze, cobalt hand-painting, gold rims, delicate floral sprays.
- **L9 Studio pottery** `P W`: speckled stoneware, drippy glazes, thrown-ring texture.
- **L10 Wood marquetry** `P`: inlaid veneers of different woods, grain direction, fine joinery lines.
- **L11 Engraved brass and enamel** `P E`: guilloché patterns, engraved type, enamel fills, polished highlights.
- **L12 Terrazzo and marble** `P`: speckled stone chips, veined marble, polished surfaces.
- **L13 Fuse-bead pixel art** `T W`: round beads on a pegboard grid, melted edges, primary colors.
- **L14 Sticker sheet** `T W`: die-cut stickers with white borders, peel corners, glossy shine.
- **L15 Embroidered patches** `P W`: satin stitch fills, merrowed borders, thread sheen.
- **L16 Tooled leather** `P`: embossed patterns, saddle stitching, burnished edges.
- **L17 Denim and workwear** `P W`: twill texture, contrast stitching, copper rivets, woven labels.
- **L18 Macramé and rope** `P W`: knotted cords, natural fibre, hanging forms.
- **L19 Pop-up book** `P W`: paper engineering, folds that rise in CSS 3D, tabs to pull.
- **L20 Cardboard diorama** `T W`: cut cardboard scenes, visible corrugation, glue and tape.
- **L21 Snow globe** `P W`: glass dome reflections, drifting flakes, a tiny scene inside.
- **L22 Model railway diorama** `P T W`: tiny trees, scale figures, track and ballast, a miniature landscape.
- **L23 Wax crayon drawing** `W`: waxy strokes, paper tooth, a child's free lines.
- **L24 Cork board** `T W`: pinned notes, polaroids, red string, push pins.
- **L25 Fridge magnets** `T W`: plastic letter magnets, kitchen notes, magnetic poetry.
- **L26 Sewing pattern** `P T`: tissue paper, dashed cut lines, notches, size grading.
- **L27 Scrapbook journal** `T W`: washi tape, handwriting, stickers, dot-grid pages.
- **L28 Neon tube signage** `P W`: bent glass tubes, buzzing flicker, glow on a dark brick wall.
- **L29 Enamel pins** `T W`: hard enamel fills, metal outlines, a pin board.
- **L30 Ice and frost** `T E W`: frozen glass, frost that grows, cracks, cold light.
- **L31 Soap bubbles** `W`: thin-film iridescence, wobble, pop.
- **L32 Sand table** `T W`: sand that the cursor draws in, grains that settle.
- **L33 Terrarium** `P W`: moss, glass jar reflections, tiny plants, condensation.
- **L34 Aquarium** `T W`: water caustics, bubbles, gravel, swimming life.

### F · Craft and print materials
- **F1 Layered paper cut-out** `P T W`: stacked paper layers, soft drop shadows, deckled edges.
- **F2 Claymation** `W`: soft rounded clay, thumbprints, warm studio light.
- **F3 Risograph** `P T E W`: 2 to 3 spot inks (fluoro pink, blue, yellow), misregistration, grain, overprint.
- **F4 Cross-stitch** `P W`: stitch grid, thread texture, embroidery hoop.
- **F5 Stained glass** `P W`: lead lines, luminous fills, light passing through.
- **F6 Chalkboard** `P T`: chalk strokes, dust, wooden frame, hand lettering (good for menus).
- **F7 Letterpress** `P`: deep impression, cotton paper, wood type.
- **F8 Origami** `P W`: folded facets, crease shading, flat paper colors.
- **F9 Felt** `P W`: fuzzy textures, stitched edges, cozy palette.
- **F10 Kraft cardboard** `P T`: corrugation, rubber stamps, masking tape, shipping labels.
- **F11 Painted wooden toys** `P W`: chunky blocks, wood grain, primary enamel paint.

### A · Pixel and retro computing
- **A1 8-bit console pixels** `W`: 4 colors per sprite, 16px tiles, integer upscaling, square-wave chiptune.
- **A2 16-bit RPG pixels** `W`: 32-color palettes, dithered sky gradients, bevelled menu windows.
- **A3 Four-shade handheld** `W`: only 4 greens (#0f380f #306230 #8bac0f #9bbc0f), 160×144 logical screen.
- **A4 CRT phosphor terminal** `T E W`: green or amber mono text, scanlines, bloom, a boot sequence.
- **A5 1-bit dithered monochrome** `T W`: black and white only, Atkinson dithering, 1px window chrome.
- **A6 90s desktop OS** `T W`: grey bevelled windows, title bars, taskbar, system dialogs.
- **A7 ANSI / BBS art** `T W`: 16-color CGA palette, box-drawing characters, ░▒▓ shading, 80×25 grid.
- **A8 Vector arcade** `E W`: thin glowing lines on black, wireframes, no fills, phosphor trails.
- **A9 Teletext** `T E W`: 40×25 character grid, 8 colors, mosaic block graphics, double-height type.
- **A10 Isometric pixel diorama** `P T W`: 2:1 isometric tiles, tiny animated people, soft pastel pixels.

### B · Painting and art movements
- **B1 Ukiyo-e woodblock** `P W`: flat color areas, bold contours, Prussian blue, bokashi gradients, washi grain.
- **B2 Impressionism** `P W`: broken brush dabs, light that changes with the time of day.
- **B3 Pointillism** `W`: everything made of dots, optical color mixing.
- **B4 Bauhaus** `P T E W`: geometric simplicity, primary shapes, form follows function.
- **B5 De Stijl** `T E W`: thick black grid lines, red/yellow/blue blocks, strict right angles.
- **B6 Art Nouveau** `P W`: whiplash curves, botanical frames, sage and gold, ornate letters.
- **B7 Art Deco** `P E W`: elegant patterns, luxury, gold on black or navy, sunbursts, stepped geometry.
- **B8 Constructivism** `T E W`: red/black/cream, strong diagonals, heavy sans, block montage.
- **B9 Persian miniature** `P W`: jewel tones, flat perspective, lapis and turquoise, gold borders.
- **B10 Islamic geometric tilework** `P W`: girih and star tessellations, cobalt/turquoise/white glaze.
- **B11 Sumi-e ink wash** `P W`: ink gradients on rice paper, brush strokes, one red seal stamp.
- **B12 Watercolor** `P T W`: wet edges, pigment blooms, granulation, paper grain.
- **B13 Cubism** `W`: fractured planes, multiple viewpoints, ochre/grey/olive.
- **B14 Surrealism** `W`: vast plains, long shadows, impossible floating objects, dream logic.
- **B15 Byzantine mosaic** `P W`: gold tesserae, small tiles, halo glows.
- **B16 Illuminated manuscript** `P W`: vellum, gilded initials, marginalia, red rubrics.
- **B17 Linocut / woodcut** `P T W`: rough carved lines, black plus one color, high contrast.
- **B18 Pop art** `P W`: Ben-Day dots, thick outlines, primary colors, repetition.

### C · Science fiction
- **C1 Cassette futurism** `T E W`: beige and olive hardware, chunky toggles, CRT inserts, LED segments.
- **C2 Neon noir city** `E W`: rain-wet dark, magenta/cyan glow, glitch, holographic signs.
- **C3 Solarpunk** `T E W`: optimistic greens, plants on machines, warm daylight, organic curves.
- **C4 Mission control** `E W`: 1960s control consoles, telemetry columns, plots, countdowns.
- **C5 Holographic HUD** `E W`: translucent cyan lines, rotating rings, parallax data layers.
- **C6 Biopunk** `W`: membranes, cells, glossy wet greens and pinks, pulsing growth.
- **C7 Atomic-age retro-future** `P W`: 1950s boomerangs, starbursts, turquoise and salmon.
- **C8 Painterly space opera** `W`: nebula gradients, huge ships, gold filigree UI.
- **C9 Dieselpunk** `E W`: riveted steel, round gauges, military stencils, soot and oil.
- **C10 Steampunk brass** `W`: brass gears, copper pipes, etched dials, sepia.
- **C11 Brutalist megastructure** `E W`: raw concrete, monoliths, fog, tiny human figures.

### D · Fantasy and myth
- **D1 Alchemist's grimoire** `W`: parchment, sigils, ink stains, wax seals, candlelight.
- **D2 Fantasy cartography** `T W`: sepia maps, compass roses, hand-lettered names, sea creatures.
- **D3 Tarot and arcana** `W`: card frames, gold leaf, astrological glyphs, symmetric compositions.
- **D4 Fairy-tale storybook** `P W`: gouache, deckled pages, drop caps, vignettes.
- **D5 Gothic cathedral** `W`: stained glass, rib vaults, candle-lit darkness, deep red and blue.
- **D6 Norse runestone** `W`: carved stone, knotwork, runes, cold grey and ochre.
- **D7 Celestial astrolabe** `T W`: navy and brass, star charts, engraved rotating rings.
- **D8 Enchanted forest** `W`: moss, mushrooms, fireflies, bioluminescent accents.
- **D9 Alpine legend** `P W`: mountain spirits, Wolpertinger-like creatures, misty peaks, carved wood.

### E · Professional instruments and control rooms
- **E1 Institutional trading terminal** `E`: dense black/amber grid, mono numbers, tickers, keyboard-first.
- **E2 Fintech glass** `T E`: soft gradients, frosted cards, crisp charts, generous radius.
- **E3 Swiss data journalism** `T E`: white, strict grid, neo-grotesque type, one red accent, annotated charts.
- **E4 Grid control room** `E`: dark slate, single-line grid diagrams, status pills, alarm banners, 50 Hz dial.
- **E5 Lab instrument** `T E`: oscilloscope green, knobs, seven-segment readouts, graph paper.
- **E6 Air traffic radar** `E W`: rotating sweep, phosphor blips, data tags, flight strips.
- **E7 Motorsport telemetry** `T E`: carbon fibre, speed traces, purple/green/yellow sector colors.
- **E8 Architectural blueprint** `P T E`: white lines on cyan-blue, dimensions, hatching, title block.
- **E9 Medical monitor** `E`: black, waveforms, high-contrast vital numbers, alarm states.
- **E10 Satellite / GIS ops** `T E`: dark basemap, heatmaps, layer panel, coordinates.
- **E11 Industrial process (SCADA)** `E`: process diagrams, pipes, valves, tank levels.

### G · Internet and digital subculture
- **G1 Raw web brutalism** `T W`: default-looking HTML, serif body, blue links, intentional roughness.
- **G2 Y2K chrome** `W`: liquid metal, bubbles, iridescence, translucent plastic.
- **G3 Vaporwave sunset** `W`: pink/teal gradients, grid floor, low sun, VHS artifacts.
- **G4 Low-poly 3D** `T E W`: flat-shaded triangles, faceted landscapes.
- **G5 Generative minimal** `T E W`: thin lines, flow fields, lots of white space, one accent.
- **G6 Memphis 80s** `P W`: squiggles, confetti, terrazzo, clashing pastels.

### H · Print and pop culture
- **H1 Silver-age comic** `W`: panels, caption boxes, onomatopoeia, halftone shading.
- **H2 Manga screentone** `W`: black and white, speed lines, tone patterns.
- **H3 Film noir** `P W`: high-contrast black and white, blind shadows, rain, typewriter text.
- **H4 Vintage travel poster** `P T W`: flat sunlit colors, big landscapes, bold sans.
- **H5 Pulp magazine** `W`: lurid colors, painted covers, worn paper, hand-lettered titles.
- **H6 Mid-century corporate** `P T E`: teak, mustard, avocado, organic shapes, clean sans.
- **H7 Psychedelic 60s poster** `P W`: swirling lettering, vibrating complementary colors.
- **H8 Punk zine** `P W`: photocopy grit, cut-out letters, tape, xerox black.
- **H9 Scientific field guide** `T W`: engraved plates, numbered specimens, Latin labels.
- **H10 Victorian broadsheet** `T W`: narrow columns, engravings, ornamental rules.
- **H11 Modern menu card** `P`: fine serif, hairline rules, generous margins, one spot color.

### I · Nature and atmosphere
- **I1 Botanical watercolor plate** `P T W`: delicate specimens, pencil labels, cream paper.
- **I2 Deep-sea bioluminescence** `W`: black-blue depth, glowing creatures, marine snow.
- **I3 Zen garden** `P W`: raked sand, stones, restraint.
- **I4 Nordic winter** `P T`: snow white, pale blue, birch, quiet minimal shapes.
- **I5 Alpine lake morning** `P T W`: mist on water, reflections, soft blue-green, first light on peaks.
- **I6 Ligne claire adventure comic** `P T W`: clean even outlines, flat colors, no hatching.
- **I7 Cottagecore** `P W`: gingham, wildflowers, warm wood, handwritten labels.
- **I8 Geological strata** `T E W`: rock layers, mineral colors, cross-sections, core samples.

## Final self-check before you write each brief

- Could the builder model build this brief alone, with no other context? Every rule, number,
  color and content item it needs is in the brief.
- Would a real person use it, or would a real business owner want it? Name them.
- Is the design guide specific enough that two different builders would make pages in the same
  style?
- Does CONFIG hold all content, so the page can be adapted for a real client?
- Are shared blocks A and B present, verbatim, with all values filled in?

Start now with Part 1: the roster.
