# Free HTML auction website template with scroll animations and no libraries

Auction website template for an auction house or valuer, delivered as one free HTML file with a sale calendar, eight lots, three ways to bid, a free valuation day and a contact form. The look is a newspaper front page in grey newsprint, black ink bars and red stamps, and an AI agent can adapt it.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/auction-website-template/)** · **[Use this template](https://github.com/new?template_name=auction-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/auction-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/pellbridge/)**

<a href="https://8bsite.github.io/auction-website-template/"><img src="previews/desktop.png" alt="Auction website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/auction-website-template/"><img src="previews/phone.png" alt="Auction website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/auction-website-template/"><img src="previews/scroll.gif" alt="Auction website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/auction-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/auction-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/auction-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/auction-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my auction house: name, address, sale dates and lot counts, commission and buyer's premium, viewing and valuation hours, specialists, how people bid>. Replace first the name, the sale calendar, the eight lots and estimates, the fees, the six specialists and the reader letters. Keep the ids, the data-8b attributes AGENTS.md lists and every --len equal to its text's character count. Ask me for missing facts and never invent estimates, results, fees, hours, licences, staff or contacts.
```

Vibe coding with this auction website template for GitHub Copilot, Cursor (Grok Build), Codex or Claude Code? The agent still needs facts only the auctioneer has: sale dates, lot numbers and estimates, commission and premium, viewing hours, the six specialists. The demo makes up all of it, results and reader letters included. Keep the ids and data-8b attributes, set each --len to its text's character count, and change the lens keyframes to follow any map pin you move. A [template that is not AI generated](https://8b.com/templates/not-ai-generated/) gives the agent a finished design to keep.

No agent? Click **[Use this template](https://github.com/new?template_name=auction-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed paper bar: edition line, centred wordmark, four section links, Register to bid button; hides on scroll down; phone menu overlay on ink. Scrolling down lifts the bar out of view and scrolling up lowers it again; on narrower screens a button opens a full-screen ink menu.
- **Next sale!**: two screens: a newspaper front page (two lots, the next sale, a large masthead bar, a dateline), then an ink screen with lot one and four ruled lines. On load the masthead drops in and the three columns rise; on scroll the ink bar grows to flood the front page while its word swells away, then the portrait grows into its lamp glow and four ruled lines slide in from alternating sides.
- **Sale calendar**: the sale calendar: one lead sale with a photo and a Next stamp, and a ruled list of five further sales. The heading slides in, the Next stamp drops onto its tilt and a vertical divider draws from the top, each as it comes into view.
- **On the block this Thursday**: pinned horizontal run of eight lots past a fixed rostrum mark, ending on a closing card (demo: a Thursday sale). Pinned: the eight lots run sideways past a rostrum mark, and the lot under the mark gets its number inked and its photo in colour while the others stay grey.
- **How to bid**: three ink bars with the calls Going once, Going twice and Sold, each beside a way to bid, then a Hammer down stamp and a Register to bid button. On wide, tall screens it is pinned for about 2.4 screens while three ink bars roll in with their words and the Hammer down stamp lands last; below 900 px wide each call animates as it crosses the screen.
- **Bring it in on a Tuesday**: valuation day: intro and photo on the left, a sticky map with four numbered pins and a magnifying lens on the right, four notes below. A round lens walks across the sticky map from pin to pin at 2.4 times magnification while the matching note number and pin turn red.
- **Sold this season**: three newspaper clippings of results, black and white photos with a red stamped price each. Each price stamp drops onto its tilt when it enters the screen, the heading slides in, and the clipping photos are always black and white.
- **Six specialists, one long table**: six rows, one per department: huge name, photo and a specialist with a short line and an email link. In every row the photo opens from a thin slit as that department row passes the screen's midpoint and closes as it leaves, while the name slides into its column.
- **Letters to the rooms**: four reader letters on paper coupons, dealt out from a pile. The four letters begin as a single tilted heap at the grid's centre and are dealt out to their places, the last letter first, as the grid scrolls into view.
- **Buying &amp; selling, answered**: six questions in two columns beside a heading (native details elements). The heading slides in; the plus on each question turns when it opens.
- **Write to the rooms**: ink bar "Write to the rooms", then three columns: hall photo and address, phone, email and hours, and a valuation form. The ink bar opens from a hairline while its knocked-out line shrinks from giant letters to fit the bar.
- **Footer**: wordmark bar, a drawn rule, copyright and four links. A hairline draws from the left under the wordmark as it comes into view.

## Design

![#cdc6be](https://img.shields.io/badge/-%23cdc6be-cdc6be?style=flat-square) newsprint page ground with a paper grain, the fixed bar, and the letters knocked out of ink bars, the ink screen and the menu overlay  
![#1d1d1b](https://img.shields.io/badge/-%231d1d1b-1d1d1b?style=flat-square) ink: all text, rules and borders, the ink bars, the second screen, the full-screen menu, and the fill behind the small ink buttons  
![#a5350f](https://img.shields.io/badge/-%23a5350f-a5350f?style=flat-square) stamp red: rubber stamps, badges, the rostrum tick, the current map pin and note number, and the wipe across small buttons on hover  
![#e4e0dc](https://img.shields.io/badge/-%23e4e0dc-e4e0dc?style=flat-square) fresh paper: coupons for letters and the form, the map plate, and the text on badges and small buttons

**Roboto Serif**: display voice at weight 600 and its narrowest width, in capitals: mastheads, headings, lot numbers, labels, buttons, stamps and drop caps. **Source Serif 4**: reading text at weight 300, with weight 400 for captions and small print: leads, paragraphs, listings and form fields (Google Fonts). A newspaper page: three columns on the front, then mostly a seven to five split, with ruled rows for the further sales and the six departments. Headings are huge condensed capitals, some stacked as ruled lines or fitted to the column width from a character count. Paper coupons with dashed inner rules hold the letters and the form; ink bars with knocked-out words carry the masthead, the three calls and the contact line. Most photos wear thin ink borders.

## Questions

**Is this auction website template free, and does it need libraries?**  
Yes. The MIT license covers it: one index.html, no build step and no JavaScript libraries, about 30 KB gzipped against 75 KB for index.gsap.html with its three libraries. Scroll motion runs on Safari 26.2, Firefox 159 and Chrome or Edge 138 or newer; elsewhere, or if a visitor wants reduced motion or blocks JavaScript, the lots and calendar show finished.

**Is this a live auction website template with online bidding?**  
No. It is the front page of a sale, with no timer, bid count or lot database. Register to bid and Leave a bid jump to sections of the page, so point them at your sale platform. Dealers who sell at fixed prices, not by hammer, may prefer [a template for market stallholders](https://8b.com/templates/sara/).

**Does the valuation form send anything?**  
No. It asks for a name, an email, a department among seven options and a message, and sends nothing. Send in index.html posts to #contact without any thank-you line, and only index.gsap.html has one. Hook the form to Formspree or Netlify Forms using the steps in AGENTS.md, or remove it and keep the email links.

## Is it the right base?

Choose it when the sale is a dated event with numbered lots. It is not an auction engine: there is no timer, bid count or lot database, and the Register to bid and Leave a bid links only jump to parts of this page until you aim them at your sale platform. For a list of titles rather than lots, the [catalogue of a book publisher](https://8b.com/templates/octavo/) suits better. The first screen is dense on a phone.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, email, map, phone, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/auction-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 119 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container queries, container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 106 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
