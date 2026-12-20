# Free HTML moving company website template with scroll animations and no libraries

This moving company website template comes as a free HTML file for a removals crew: a poster opening, six kinds of move, three before and after stories, a four step process, an area wall and a quote form, in signal red on grey. No JavaScript animation package is needed, so Claude Code, Cursor or Codex can restyle it from AGENTS.md.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/moving-company-website-template/)** · **[Use this template](https://github.com/new?template_name=moving-company-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/moving-company-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/here-there/)**

<a href="https://8bsite.github.io/moving-company-website-template/"><img src="previews/desktop.png" alt="Moving company website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/moving-company-website-template/"><img src="previews/phone.png" alt="Moving company website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/moving-company-website-template/"><img src="previews/scroll.gif" alt="Moving company website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/moving-company-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/moving-company-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/moving-company-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/moving-company-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my removals firm: name, city, kinds of job with starting prices, crew size, storage terms, areas served, insurance cover, hours, address, phone, company number>. Replace the brand, prices, places, reviews and contacts first, then update every --len to its word's character count and give each area tile its own --areas-from. Keep the section ids and the data-8b-section, data-8b-motion, data-8b-items, data-8b-box and data-8b-bar attributes. Ask me for missing facts; never invent prices, cover, reviews or contacts.
```

A moving company website template is easiest to adapt with an agent (Claude Code, Cursor or Codex) once it holds the facts only the crew knows: prices, insurance cover, hours, areas with move counts, crew size, address and phone. The demo invents them all. If you vibe code the edit, have the agent reword the giant words and update their --len numbers, then rewrite the three move stories. A crew with vans for deliveries can borrow from [a courier's page](https://8b.com/templates/byfour/).

No agent? Click **[Use this template](https://github.com/new?template_name=moving-company-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed bar: wordmark, four section links, a clock with the city and open status, Get a quote button; hides on scroll down; phone menu overlay. The bar hides while you scroll down past 200px and returns on scroll up; below 960px the Menu button brings up an overlay that covers the whole screen.
- **We Move**: two screens: poster heading WE MOVE with a slash, intro, quote button, phone and a photo, then YOU IN. with a photo, a band and a short paragraph. On load the intro, the quote button, the phone and the two giant words rise in turn, the portrait opens and the slash draws; over the next screen of scrolling the slash widens until the heading zone floods red, We and Move drift apart, the portrait lifts away and You in. slides in beside a photo that opens along the slash.
- **What we move**: six service rows with a giant word each, a lead line and a starting price (flats, houses, offices, pianos, studios, students). Each giant word travels from the left edge of its row to the right edge as the row rises up the screen, while the text beneath stays still.
- **Moves this season**: three move stories as before and after photos split by a red slanted edge, with route, facts and a short story. In each card a red slanted edge sweeps across the frame from right to left as the card crosses the screen, so the old room gives way to the new one.
- **How a move goes**: pinned horizontal track: an intro and four steps with a photo each (Survey, Pack, Carry, Unpack) and a progress rule. The section stays pinned through one to one and a half screens of scrolling, during which the four steps travel sideways, a red rule fills along the bottom and photos that start off screen open along the slash.
- **Four flights. No lift. No fuss.**: three poster lines, a round photo of a spiral stair, a lead line, a list of four and a small photo. The round photo turns and grows while the three poster lines slide past each other and settle at the middle of the crossing, and the small photo opens along the slash.
- **Same faces both ends**: red section with a heading, a collage of four tilted photos with two bands, a statement, a paragraph, a button and a hiring card. The four photos begin stacked together at the centre of the collage and are dealt out to their tilts, then the two bands grow across them.
- **Here In between There**: heading Here / In between / There, a photo, a lead line, a paragraph, three facts and a button. Here and There come in off the left edge with a slight turn, and the photo opens along the slash as they reach the lower part of the screen.
- **Every postcode, every stair**: wall of eighteen neighbourhood tiles with move counts, a heading and a card for long moves. The eighteen tiles start in alphabetical order and each travels to its place in this year's ranking as the wall crosses the screen.
- **After the move**: heading beside four review sheets that stack like papers. Four review sheets stick near the upper edge and stack, and each sheet that gets covered shrinks and tilts slightly while the one after it slides across.
- **Ask us**: heading Ask us with a phone line beside six questions as native details. The heading arrives from the left and stays sticky beside the questions on wide screens; each plus mark rotates into a cross as its question opens.
- **Where to next?**: closing line Where to next? above a quote form, two contact cards and a checklist sign-up. The red ground rises behind a slanted top edge and flattens as the section arrives, and the closing line slides in from the right until it fills the width.
- **Footer**: footer: copyright with the Design: 8B credit, four links, a clock and status line.

## Design

![#dedcd3](https://img.shields.io/badge/-%23dedcd3-dedcd3?style=flat-square) the grey page ground, the text and button fill on the red sections, the label bands and the menu overlay ground  
![#eb2420](https://img.shields.io/badge/-%23eb2420-eb2420?style=flat-square) signal red for the giant headings, the menu overlay links, the slanted edge in the move photos and the process progress rule; never body text  
![#b0141b](https://img.shields.io/badge/-%23b0141b-b0141b?style=flat-square) body text on the grey, buttons, the nav mark, the opening slash, the even review sheets and the ground of the second opening screen, the crew and the contact sections  
![#1c1716](https://img.shields.io/badge/-%231c1716-1c1716?style=flat-square) dark ink for the process and areas text, the text of the grey review sheets, form field text and the button hover sweep  
![#d2cfc4](https://img.shields.io/badge/-%23d2cfc4-d2cfc4?style=flat-square) quiet fills: area tiles, form fields, photo grounds and the odd review sheets

**TikTok Sans**: every display heading and giant word, weight 800 at 75% width, always in capitals with a line height of 0.8. **Host Grotesk**: statements at 400, subheads and buttons at 500, 17px body text, and 12px uppercase tracked labels (Google Fonts). Heavy condensed poster capitals sized to fill their row, on twelve column grids with a gutter of 16 to 32px and no centred wrapper. Six ruled service rows each carry one giant word; three staggered cards pair before and after photos; four steps sit in a row; four tilted crew photos make a collage; an eighteen tile wall lists the areas; four review sheets stack.

## Questions

**Does the Send for a price form send my customers' requests anywhere?**  
No. The browser checks the required postcodes and email, but no service receives the answers: index.html just posts back to the page, and a thank-you line appears only in index.gsap.html. The checklist sign-up behaves identically. To collect requests, follow the AGENTS.md steps for Netlify Forms or Formspree, or aim the quote buttons at a page you already run.

**What do I change first, and which counts are fixed?**  
Change the words, prices, areas, photos, phone and address, then update each --len. The styles are built for six service rows, three moves, four steps, four crew photos, eighteen area tiles and four reviews. To drop storage, delete its section and its two menu links; a firm that only stores goods fits [a storage facility's page](https://8b.com/templates/elbowroom/) better.

**Does it use GSAP, and what do older browsers or reduced motion show?**  
No. Motion is CSS animation tied to scrolling plus one short script, 28 KB gzipped; the GSAP build is 71 KB and adds three requests. Firefox from version 159, Safari from 26.2, and Chrome and Edge from 138 play it. With reduced motion, no JavaScript or an older browser, every section shows finished; hover effects and phone menu stay.

## Is it the right base?

This page suits a local crew that quotes a fixed price and wants to show its people, stairs and neighbourhoods. A trade where the crew visits first and quotes by survey, such as [a crew that erects scaffolds](https://8b.com/templates/baylift/), wants a different mix of sections. The weak spot is the quote form: no answer goes anywhere until a form service is connected, and nothing works out a price. For no code at all, ask 8B's AI website builder for a fresh site built around the crew.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, form, email, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/moving-company-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 107 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 113+ (it uses color-mix(), container query units, cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 88 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
