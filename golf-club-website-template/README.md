# Free HTML golf club website template with scroll animations and no libraries

This golf club website template comes free as an HTML file for a members' links or a course that takes visitors: scorecard for the eighteen holes, wind guide, membership fees, green fees and tee time form. Deep green capitals, white ground, aerial photos. It needs no JavaScript library; AGENTS.md shows an AI agent how to adapt it.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/golf-club-website-template/)** · **[Use this template](https://github.com/new?template_name=golf-club-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/golf-club-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/sandlow/)**

<a href="https://8bsite.github.io/golf-club-website-template/"><img src="previews/desktop.png" alt="Golf club website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/golf-club-website-template/"><img src="previews/phone.png" alt="Golf club website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/golf-club-website-template/"><img src="previews/scroll.gif" alt="Golf club website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/golf-club-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/golf-club-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/golf-club-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/golf-club-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my golf club: name, founding year, holes with par and yards, hours, membership fees, visitor green fees, lessons, competitions, address, how people book>. Replace first the club name, the eighteen holes, the fees and the contacts. Keep every id, the data-8b-section, data-8b-motion and data-8b-part attributes and four winds, and set --len to the name's length. Ask me for missing facts and never invent yardages, fees, dates or contacts.
```

For vibe coding, this golf club website template for Claude Code, Codex, Cursor or Grok Build goes well only when the agent receives the details that live with the club alone: hole names and yardages, fees, competition dates, hours and the handicap rule. The demo invents every one, down to the professional and the lifeboat day. The name's --len values must match its length, and the wind keyframes fit exactly four winds. The package also holds a Next.js version, a [Next.js scroll animation](https://8b.com/templates/animated-nextjs/) starter with Tailwind CSS v4 set up.

No agent? Click **[Use this template](https://github.com/new?template_name=golf-club-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: top bar: club mark, six section links in two columns, a place line and a Book a tee time button; hides on scroll down; phone menu is a full-screen popover. The header bar slides up and away as the visitor scrolls down to the card, then drops back in on the way up, and menu links draw an underline on hover.
- **Sandlow**: first screen: the club name held large over an aerial photo, three captions, a short description and a twilight card; then the club statement and two links. On load the photo unrolls from its top edge, the name rises and the captions and card fade in; scrolling holds the name under the bar while the photo scales up beneath it, and the statement's lines rise one by one.
- **The course**: two scorecards, Out and In, with hole name, par and yards, sliding into line from below and above beside an aerial photo; totals and a note. Held for about 1.15 screens of scrolling, the Out table climbs from below and the In table comes down from above until they sit side by side, while the photo between them pans.
- **Clubhouse**: three photo cards (dining room, bar, rooms upstairs) and a row of opening hours. Each photo frame opens from its top edge downward as it arrives, while the picture settles from a slight zoom.
- **Playing the wind**: a held field of flowing lines beside a photo that turns to each wind's bearing as four winds scroll past (Westerly, South-westerly, Easterly, Northerly). A photo panel stays beside the list while its field of thin flowing lines turns to 270, 225, 90 and 0 degrees as the four winds pass, and the winds not being read dim to 30%.
- **Academy**: the head professional's lead line and bio, four lesson types with prices, a photo and a Book a lesson button. The photo unrolls and the rules between the four lessons draw from left to right, row by row.
- **Fescue, sand and weather**: a huge heading that the photo surges up through, with four notes on the land under it (no sprinklers, sheep, fescue, protected dunes). A photo field rises over the huge heading, which turns to a white outline where the grass passes it, holds, then sinks back below.
- **Membership**: a ledger of five membership categories as striped rows with the yearly fee, and a Join button. Each of the five rows starts as a thin line, thickens into its full pale green stripe as it crosses the screen, and the fee on that row enters from the right edge.
- **Open competitions**: five open competitions with dates, formats and entry fees beside a photo. The photo unrolls and the rules between the five events draw row by row.
- **Visitors**: a portrait photo, a table of six green fees and a tee time request form. The portrait photo opens from a 112 pixel square at its top corner to its full frame while the picture settles from a 1.4 zoom; the fee table and the form never move.
- **Before you come**: five questions and answers in native details elements under a heading. The rule above each question draws in on arrival, and a question's plus turns into a cross when it opens.
- **Find us on the dunes**: a wide shore photo that assembles from sliding bands, with four columns: address, office, pro shop, getting here. The shore photo arrives as six horizontal bands that slide in from alternate sides and lock into one picture.
- **Footer**: footer with the club mark and name, four links, an opening note, a back to top link and the copyright line.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page ground, the twilight card, outline type and text over photos, the footer text  
![#0d3a22](https://img.shields.io/badge/-%230d3a22-0d3a22?style=flat-square) the deep green: club name, buttons, display type, rules, fees, the mark and the footer ground  
![#e9f0e6](https://img.shields.io/badge/-%23e9f0e6-e9f0e6?style=flat-square) the lighter stripe: the questions ground, odd membership rows and the wind panel ground  
![#d7e4d2](https://img.shields.io/badge/-%23d7e4d2-d7e4d2?style=flat-square) the darker stripe: even membership rows  
![#56645b](https://img.shields.io/badge/-%2356645b-56645b?style=flat-square) secondary text: table heads, struck prices, field labels and captions  
![#2c5a33](https://img.shields.io/badge/-%232c5a33-2c5a33?style=flat-square) the field behind photos while they load, and the button fill on hover  
![#121a15](https://img.shields.io/badge/-%23121a15-121a15?style=flat-square) body text and the statements

**Asta Sans**: the only typeface, weights 400 and 500: the club name in mixed case, uppercase display, statements and titles at weight 500 with tight tracking, and 13px uppercase captions, 17px body text and form fields at 400 (Google Fonts). A 12-column grid puts small uppercase labels in the left three columns and large uppercase statements in the other nine. The club name is one word set to fill the screen width above an aerial photo. Two scorecards flank a photo, membership is five striped rows, competitions are ruled rows, and the wind guide pairs a photo panel with four entries. Corners are square and nothing has a shadow.

## Questions

**Is this one of the free golf club website templates, and can a golf league use it?**  
Yes: it is MIT licensed and has no build step. A pitch and putt, a driving range or a golf league swaps the holes, fees and fixtures; a team sport can compare [a grassroots football layout](https://8b.com/templates/kilnfield/). index.html is 144 KB and loads no library; the GSAP build is 135 KB plus four libraries from jsDelivr.

**Where does the tee time form send its request?**  
Nowhere. In index.html the form has no handler: the browser checks the name, email and date, then posts to the page itself and no thank-you line appears. Only index.gsap.html shows one. AGENTS.md has steps for wiring up Formspree or Netlify Forms; the other choice is deleting the form and leaving the phone links in place.

**Can I have a golf club site like this without touching code?**  
Yes. One sentence from the club secretary lets [8B's AI website builder](https://8b.com/) design a different site, in its own look. Restyling and designing are free. A full HTML export, edits by AI in chat and publishing on hosting with SSL sit on Pro, which costs $9 a month and is billed yearly. 8B works inside both Claude and ChatGPT.

## Is it the right base?

This is the right base for a club that sells membership and visitor rounds from one page. Anyone after a sports club website template can swap the holes for courts, but a venue with a shop or a members' login needs more than one page. A riding school or livery yard suits [a layout built around horses and rides](https://8b.com/templates/marram/) better. Its weak spot is the tee time form, which sends nothing, and a club secretary who never codes can turn to 8B's builder.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, form, phone, email) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/golf-club-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 144 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.11 from jsDelivr, 135 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
