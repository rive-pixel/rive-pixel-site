# Design system: "Sobre"

A studio site built the way visitors already know (clear menu, one promise, one action, then the
work shown large and clean, prices, method, team, contact), made elegant by space, one upright
typeface and the deep blue of the lake. Do not change colours, fonts or layout unless asked.
The tokens live in `app/globals.css`.

## Palette (light / dark)

| Token | Light | Dark | Role |
|---|---|---|---|
| `--papier` | `#F6F7F4` | `#0B161D` | Page background |
| `--surface` | `#FFFFFF` | `#101E26` | Price table, browser frames |
| `--eau` | `#E0EAEC` | `#14303C` | Main tinted panel: hero visual, every other work row, Danny, free meeting |
| `--brume` | `#E8EBE7` | `#15232B` | Second panel: the other work rows, Amine |
| `--encre` | `#0F2533` | `#E6ECEA` | Text |
| `--encre-douce` | `#4A5C67` | `#9DB0B8` | Secondary text (AA on Papier and Eau) |
| `--filet` | `#D3DBDC` | `#22343E` | Lines |
| `--lac` | `#12384A` | `#CFE5EA` | Primary button |
| `--lien` | `#15586F` | `#8CCFDF` | Links |
| `--point` | `#1F8AA5` | `#4FB6CC` | The dot of the mark, the final full stop, check marks, step dots. Never text |
| `--bande` | `#12384A` | `#102A35` | Final contact band |

Dark is drawn, not inverted: the page goes night blue, panels become deeper water, the primary
button turns pale so it stays the brightest thing on screen. The theme follows the device setting.

## Type

**Host Grotesk** only (Google Fonts, OFL, loaded by `next/font`). 500 for headings (−3.5 %
letter-spacing at display size), 400 for text, 600 for names (packages, people, projects,
wordmark). Tabular figures for prices and the phone number.

| Role | Phone | 1440 | Line height |
|---|---|---|---|
| Display (h1) | 42 | 76 | 1.03 |
| Section (h2) | 32 | 44 | 1.10 |
| Name (h3) | 21 | 24 | 1.25 |
| Price | 40 | 40 | 1.0 |
| Lead | 18 | 20 | 1.55 |
| Body | 17 | 17 | 1.6 |
| Small | 15 | 15 | 1.5 |

## Layout

Mobile first. Content 1312 px wide at 1440; 120 px between sections on desktop, 72 px on phone.
Section heads: heading left, one sentence right. Hero: text left, real work right. Work rows: one
tinted panel with a large browser and two smaller ones beside it, then name left and one line plus
the link right; rows alternate panel and side. Offer: one bordered table, four packages, then
Entretien and the free meeting. Method: four dots on a line (a column on phone). Team: Danny's
panel around his number, Amine's around his portrait. Corners 4 px (buttons) and 6 px (panels),
never pills. No shadows except under browser frames. Touch targets at least 44 px.

## Screens

Real screenshots of live sites, in a plain browser frame with three grey dots. Never tinted, cut,
reflected or put in a phone frame (no honest phone-width screens exist).

## Mark

One wave (the shore) rising toward one point (the pixel), the point in `--point`, like the final
full stop of "rive & pixel.". No squares, no tiles, nothing blocky. `app/icon.svg` switches
colour with the device's scheme.

## Motion

One moment, on first load: the hero text rises 10 px and fades in line after line (60 ms apart,
500 ms), then the two browsers (200 and 320 ms in). Nothing on scroll. Buttons change colour in
150 ms. With "reduce motion", nothing moves.
