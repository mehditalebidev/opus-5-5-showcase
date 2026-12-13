# Instructions for each project subagent

You make ONE project of the collection "Opus 5.5 · Ten Worlds". Your project number `NN` and
`slug` are in your task message. Repo root: this repository.

## Read first

1. `00-roster.md`: your roster row, your background colour and display font allocation, and the
   overrides to the meta-prompt (10 projects, `NN / 10`, `All 10`, the `/showcase/opus-5-5/` URL).
2. `meta-prompt.md`: the track rules, the quality bar, the facts rules, the brief template,
   shared block A (page shell), shared block B (technical rules) and the style catalog.

## Step 1: write the brief

Write the brief for your project to `NN-slug/NN-slug.txt`. Follow the brief template in
`meta-prompt.md` exactly, 800 to 1,200 words. Copy shared blocks A and B verbatim, with values
filled in and with the overrides from `00-roster.md` applied. Do not include the
`===== BRIEF` / `===== END` marker lines in the `.txt` file. Use your roster row as given
(title, place, style, technique, layout, theme). Use your allocated background colour family and
display font stack. Use only facts you are confident about; mark the rest "illustrative" and put
them in CONFIG.

## Step 2: build the page from the brief

Build `NN-slug/NN-slug.html` from your brief. Act as if the brief is the only prompt you have.
Target 1,000 to 3,000 lines. One file, everything inline, no network, no libraries, no web fonts.
`const CONFIG = { … }` is the first thing in the script. Make it a finished, polished product.
Write the file in several parts if it is long (Write the first part, then append with Edit or
Bash), so no single tool call is too large.

## Step 3: test and fix

1. Run `node tools/check.mjs NN-slug` from the repo root. It loads the page offline at 1440×900
   and 390×844, and reports errors, overflow and shell problems. It writes screenshots to
   `shots/`.
2. Open both screenshots with the Read tool and look at them critically. Fix layout, contrast and
   visual quality problems.
3. Test the main interactions in a short Playwright script of your own (put it in
   a temporary folder, never in the repo). Import Playwright like
   `tools/check.mjs` does. Check the hero feature, the result logic with 2 or 3 known inputs, the
   DE/EN switch (if any), and the print stylesheet (`page.emulateMedia({media:'print'})`).
4. Repeat until `check.mjs` prints `OK` and the page works.

## Rules

- Touch only your own folder `NN-slug/` (and temporary files outside the repo). Do not edit
  `tools/`, `00-roster.md`, `meta-prompt.md` or other projects.
- Do not run `git commit`, `git push` or any deploy. The main session does that.
- No secrets, no real personal data, no home paths in the files. Contact data is obviously fake
  (`info@example.com`, `+49 89 0000 0000`). Businesses are fictional.
- Do not copy an existing game, app, website, brand, character or artwork.

## Done means

- `NN-slug/NN-slug.txt` (the brief) and `NN-slug/NN-slug.html` (the page) exist.
- `node tools/check.mjs NN-slug` prints `OK`.
- Your final report (short, plain text) gives: the line count, the check result, what you tested
  by interaction, and any known gaps or facts you marked "illustrative".
