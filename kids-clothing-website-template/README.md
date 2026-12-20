# Free HTML kids clothing website template with scroll animations and no libraries

This kids clothing website template is one free HTML file without JavaScript libraries, meant for a children's clothing shop or kidswear label. It holds a parade of children, an autumn drop with prices, free mending, three bundles and shop hours, in white with one tomato red accent. AGENTS.md serves Cursor (Grok Build), Codex, GitHub Copilot and Claude Code.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/kids-clothing-website-template/)** · **[Use this template](https://github.com/new?template_name=kids-clothing-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/kids-clothing-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/tumbli/)**

<a href="https://8bsite.github.io/kids-clothing-website-template/"><img src="previews/desktop.png" alt="Kids clothing website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/kids-clothing-website-template/"><img src="previews/phone.png" alt="Kids clothing website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/kids-clothing-website-template/"><img src="previews/scroll.gif" alt="Kids clothing website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/kids-clothing-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/kids-clothing-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/kids-clothing-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/kids-clothing-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my children's clothing shop: name, town, ages and sizes with heights, seasonal drop with pieces and prices, bundles and contents, repair and return promise, delivery terms, opening hours, address, reviews>. Replace first the shop name, prices, hours, address and reviews. Keep the section ids, the data-8b attributes AGENTS.md lists, five sizes, five reviews and three bundles, and reset --len when a giant word changes. Ask me for missing facts; never invent prices, reviews or contacts.
```

If you vibe code the shop, give this kids clothing website template the facts that only your shop holds, whether the agent is Cursor (Grok Build), Codex or Claude Code: prices, sizes, opening hours, address, the repair promise and delivery terms. In the demo all of these are invented, and so are its five parents and three coat owners. Set --len again when a giant word changes. React projects get a Next.js 16 version, built on Tailwind CSS v4, and the [React templates free to use](https://8b.com/templates/free-react/) collection has more.

No agent? Click **[Use this template](https://github.com/new?template_name=kids-clothing-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: sticky bar with a turning three-capsule mark and the name, five section links and a Get in touch button. The three-capsule mark turns in a 14 second loop that pauses while the bar is hidden; the bar slips off the top when you scroll down and drops in again when you scroll up.
- **Tumbli**: two screens: a band with a lead line, the giant name and a Shop the drop button over a parade of children, then a red panel with a heap of photos and facts that tumble in. On load the name and photos rise in and the parade loops; on scroll the red panel opens from a narrow capsule while the parade's photos tip and sink, then three photos, four fact pills and a badge fall in, spin and bounce into place.
- **The autumn drop**: the autumn drop: four kinds of day with a photo, three priced pieces and a shop link each. Pinned for the track's overflow: the four days slide past sideways, each giant day name arriving faster than its panel and each photo swinging upright.
- **Room to grow**: five capsules of growing height for ages 1 to 10, each gaining a red fold-down band. The five capsules rise one after another from a low cut to their own heights, then each red fold-down band grows; on phones they lie down and grow from the left.
- **One coat, three winters**: one yellow coat passes between three children while a red marker steps down their names. Pinned for about two extra screens: each next photo pushes in from the right over the last, the red marker steps down the names and each name turns from grey to ink.
- **What it is made of**: four cloths with a photo, a name and a line each under a lead that fills with ink as you scroll. The lead's words fill from pale grey to ink as you scroll, each photo opens from a narrow capsule and each cloth name rolls in from the left.
- **Mended for life**: a torn knee is mended as you scroll: a darned patch grows over the photo while a red line runs down three steps. From 760px wide the mending stage holds still for roughly a screen and a half while a round darned photo grows over the torn knee, a dashed ring grows with it and the red line runs down the three steps; on phones the same motion plays without a pin.
- **Bundles**: a giant word whose letters spread out while three bundle cards rise through it. The letters of the giant word start crowded in the middle and spread out while the three cards rise at different speeds, the most chosen one last and highest.
- **The shop on Example Street**: a photo of the shopfront, a lead, opening hours for three day groups and the address with a directions link. The shopfront photo opens from a narrow capsule, the lead fills with ink word by word and the three hour chips roll in.
- **From the school gate**: five parent reviews dealt like cards from one pile. The five cards start as one tumbled pile and fly out to their places and tilts; on phones they are dealt in from alternate sides.
- **Questions parents ask**: six questions and answers (native details). The small plus icon of each question rolls in as it scrolls into view; opening an answer is plain HTML.
- **Say hello**: a giant greeting over a bundle of lines that spread open, contact details and a message form. Eight hairlines under the giant greeting start packed into one short line, then drop to their own spacing and run out to full width.
- **Footer**: company name, three link columns, a slow band of the closing line and two photos, copyright and the Design: 8B credit. The closing line and two photos run as one band that loops across the footer in 38 seconds and pauses while the footer is off screen.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page ground, lettering over the red and dark panels, white fact pills and the round badge  
![#141414](https://img.shields.io/badge/-%23141414-141414?style=flat-square) text, primary buttons, the dark bundles panel, ink fact pills, step discs and the dark review cards  
![#5e5e5e](https://img.shields.io/badge/-%235e5e5e-5e5e5e?style=flat-square) secondary text: intro lines, leads, form labels, review places and the grey start of the coat names  
![#dd3019](https://img.shields.io/badge/-%23dd3019-dd3019?style=flat-square) the one accent: the opening's red panel, button chips, fold-down bands, markers, the mending line, the most chosen bundle card, the logo mark and focus rings  
![#f2f2f2](https://img.shields.io/badge/-%23f2f2f2-f2f2f2?style=flat-square) quiet surfaces: review cards, the contact form, chips, fact pills, photo placeholders and the footer ground  
![#e2e2e2](https://img.shields.io/badge/-%23e2e2e2-e2e2e2?style=flat-square) hairlines and rules, the menu button outline, and the pale start of text that fills with ink  
![#a8a8a8](https://img.shields.io/badge/-%23a8a8a8-a8a8a8?style=flat-square) secondary text on the dark panel and on the dark review cards

**Reddit Sans**: the only family, weights 400 to 600: giant words, headings and labels at 500 with negative tracking, body at 400, the logo name and the round badge at 600 (Google Fonts). A white ground with hairline rules. The first screen is a three-cell band, lead line, giant name and button, above a row of capsule photos; a red panel follows. Down the page, two-column splits take turns with rows that run the full width: four drop days in a two-column grid, five size bars of growing height, three bundle cards on a dark panel, five tilted review cards. Giant words are sized to the width of their box.

## Questions

**Does it cost anything, and how big is the download?**  
It costs nothing: index.html is a single file under the MIT license, about 31 KB gzipped, with no JavaScript libraries. The index.gsap.html build that ships beside it is about 77 KB, since it pulls in GSAP, ScrollTrigger, SplitText and Lenis. A shop that also sells toys can compare [a toy shop layout](https://8b.com/templates/squiggle/).

**Where do messages from the shop's contact form go?**  
Nowhere yet. Name, email and message are required, and a menu offers four child ages. The form posts to #contact with no sending code, so the thank-you line is never shown by the plain index.html; only index.gsap.html reveals it. Hook up Formspree or Netlify Forms, then reword that line.

**How do I give it to a coding agent, and is there a kids clothing website design prompt?**  
Save index.html next to AGENTS.md in a new folder, tell the agent to start with AGENTS.md, then paste this page's prompt and your prices and hours. Codex, Cursor (Grok Build), Claude Code and GitHub Copilot all fit. Lovable, v0 or Bolt take the kids clothing website design prompt below. A resale shop can start from [a pre-loved clothing site](https://8b.com/templates/twice-told/).

## Is it the right base?

Choose this when the shop sells seasonal drops, size ranges and a repair or take-back promise, and wants a white page with one red accent. A store whose stock is specifications rather than sizes fits [a template made for audio equipment shops](https://8b.com/templates/spindle/) better. Its thin spot is the message form: it sends nothing until you hook it to a form service. For a different look and no code at all, 8B's builder can design another site from one sentence.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, map, phone, email, social, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/kids-clothing-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 119 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 99 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
