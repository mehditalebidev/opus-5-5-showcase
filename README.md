# Opus 5.5 · Ten Worlds

Ten single-file web products about Munich, Bavaria and the European energy sector. Claude Opus 5.5
built each page from one written brief. Each page works offline, loads no external files and sets
no cookies.

**Live gallery:** https://mehditalebi.dev/showcase/opus-5-5/

| # | Project | Track | Style | Live page |
|---|---|---|---|---|
| 01 | Piped: Torte configurator for a Konditorei | Pitch site | L7 Cake and frosting | [/piped/](https://mehditalebi.dev/showcase/opus-5-5/piped/) |
| 02 | Gate Closure: intraday wind trading game | Energy | E1 Trading terminal | [/gate-closure/](https://mehditalebi.dev/showcase/opus-5-5/gate-closure/) |
| 03 | Bridge Days: Bavarian leave planner | Public tool | K22 Typography first | [/bridge-days/](https://mehditalebi.dev/showcase/opus-5-5/bridge-days/) |
| 04 | Maypole Night: guard the maypole | Wildcard | A2 16-bit pixels | [/maypole-night/](https://mehditalebi.dev/showcase/opus-5-5/maypole-night/) |
| 05 | Merit: merit order explained | Energy | B4 Bauhaus | [/merit/](https://mehditalebi.dev/showcase/opus-5-5/merit/) |
| 06 | Picture Palace: art-house cinema site | Pitch site | J13 Weimar cabaret | [/picture-palace/](https://mehditalebi.dev/showcase/opus-5-5/picture-palace/) |
| 07 | Paper Trail: Munich newcomer paperwork route | Public tool | K23 Metropolitan | [/paper-trail/](https://mehditalebi.dev/showcase/opus-5-5/paper-trail/) |
| 08 | Chime Tower: compose a tower clock show | Wildcard | J17 Maypole and guild signs | [/chime-tower/](https://mehditalebi.dev/showcase/opus-5-5/chime-tower/) |
| 09 | Coupling: European prices and flows (WebGL) | Energy | E10 Satellite / GIS ops | [/coupling/](https://mehditalebi.dev/showcase/opus-5-5/coupling/) |
| 10 | End Grain: solid-wood shelf configurator | Pitch site | L10 Wood marquetry | [/end-grain/](https://mehditalebi.dev/showcase/opus-5-5/end-grain/) |

## Structure

```
NN-slug/NN-slug.html   the page (one file, all inline)
NN-slug/NN-slug.txt    the brief (the prompt the page was built from)
NN-slug/thumb.jpg      gallery thumbnail
00-roster.md           roster, style allocation and self-check
meta-prompt.md         the meta-prompt that defines tracks, quality bar and brief template
tools/check.mjs        offline Playwright check at 1440×900 and 390×844
tools/publish.mjs      copies the pages into the site and writes the gallery page
tools/scan.sh          secret and personal-data scan of the staged files
```

## Use

Open any `NN-slug/NN-slug.html` file in a browser. To adapt a page, edit its `const CONFIG` block.
Businesses, prices and market data are fictional, simulated or illustrative. Ohne Gewähr.

## License

MIT. See [LICENSE](LICENSE).
