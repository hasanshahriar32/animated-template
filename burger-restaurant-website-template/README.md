# Free HTML burger restaurant website template with scroll animations and no libraries

Burger restaurant website template for a burger bar or casual diner, free as a single HTML file: a six-burger menu board, a five-step method section, house pickles, weekly nights and a booth booking form. Lime, deep green and check paper make it loud, the scroll motion is CSS without libraries, and Claude Code can adapt the page by following AGENTS.md.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/burger-restaurant-website-template/)** · **[Use this template](https://github.com/new?template_name=burger-restaurant-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/burger-restaurant-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/dillys/)**

<a href="https://8bsite.github.io/burger-restaurant-website-template/"><img src="previews/desktop.png" alt="Burger restaurant website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/burger-restaurant-website-template/"><img src="previews/phone.png" alt="Burger restaurant website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/burger-restaurant-website-template/"><img src="previews/scroll.gif" alt="Burger restaurant website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/burger-restaurant-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/burger-restaurant-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/burger-restaurant-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/burger-restaurant-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my burger bar or diner: name, address, opening hours, the burgers and sides with prices, allergen and gluten-free policy, weekly nights, how groups book, phone, email, social links>. Replace first the wordmark, the six burgers, the method steps, the pickle list, the quotes and the photos. Keep the section ids, the classes AGENTS.md lists, the gate script in the head and three room stories; add no animation library. Never invent prices, hours, sourcing claims, reviews or contacts; ask me.
```

Giving a burger restaurant website template over to Claude Code, Cursor or Codex goes smoothly with vibe coding, once the agent has what only the bar knows: menu and prices, hours, address, allergens, weekly nights and group booking rules. Hours, prices, sourcing claims and quotes in the demo are made up. Start by swapping the wordmark, the six menu cells, the five method steps, the pickle list and the quotes, and keep your hands off the section ids and off every class AGENTS.md names for a script.

No agent? Click **[Use this template](https://github.com/new?template_name=burger-restaurant-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: lime top bar with four links, the wordmark, a map pin, a phone button and a booking link; full-screen phone menu. Scrolling down a little sends the navigation bar up out of sight, and scrolling back up returns it; on phones its links fold into a full-screen menu sheet.
- **Ninety seconds on the griddle. Not one more.**: one screen split in two: a photo of hands holding burgers on the left, a deep green panel with the h1 and the griddle claim on the right. On load the photo zooms in and the heading, text, facts and buttons rise in turn, then the photo drifts slowly in a CSS loop that pauses when it leaves the screen.
- **Six burgers. That's the menu.**: a checkerboard of six burgers, each a copy cell and a photo cell, plus a list of sides and drinks. Each burger cell slides in from the side as it climbs to mid-screen, alternating by row, while its photo settles from a zoom; the heading drops in with a squash.
- **Five moves, one griddle.**: dark griddle section: a full-bleed photo squeezed into a strip and the five cooking moves. On wide, tall screens the smash section stays pinned for roughly one and a half screens of scrolling as the photo flattens from a tall squeeze into a strip, the heading drops in and the five moves rise in turn.
- **Pickled upstairs before we open.**: photo of pickle jars with a price sticker beside a list of five house pickles. The photo arrives through a check pattern, the sticker stamps in with a small twist, the heading drops in with a squash, and the photo column stays in view beside the list on desktop.
- **A room built for elbows.**: a photo half and three short stories about the counter, the booths and the back bar. On desktop the photo column is held while the three stories pass, each new photo replacing the last through the check pattern as you scroll, and a centre seam draws down.
- **Every night has a thing.**: four weekly nights as rows with big day names, beside a photo and a sticker. The heading drops in, the photo arrives through the check pattern and the sticker stamps in, each once.
- **House rules.**: five house rules in huge type that a black band re-colours as they pass through the middle of the screen. A black band holds the middle of the screen while the five rules scroll behind it, and any rule inside the band reads lime on black.
- **Questions we hear a lot.**: six questions and answers (native &lt;details&gt;). The heading drops in once; each question opens natively and its plus icon turns into a cross.
- **Said at the counter.**: six customer quotes as stickers thrown on a table that settle into two columns. The six quote cards start displaced and tilted, then settle straight into two columns as the board crosses the screen.
- **Come in, or book for six.**: night photo, address, hours, contact lines and a booth booking form. The photo arrives through the check pattern and the heading drops in, each once.
- **Footer**: check strip, wordmark with one line, three link columns and the copyright line. The black and lime check strip slides sideways as the footer scrolls into view.

## Design

![#d7f36b](https://img.shields.io/badge/-%23d7f36b-d7f36b?style=flat-square) navigation bar, the lime menu cells, the pickles, rules and booking grounds, headings on dark bands, two of the six quote cards, footer check strip  
![#131510](https://img.shields.io/badge/-%23131510-131510?style=flat-square) text, the thin rules between rows, the griddle and nights bands, the footer, the black band that crosses the house rules  
![#12801f](https://img.shields.io/badge/-%2312801f-12801f?style=flat-square) filled buttons, round icon buttons and the plus icons on the questions  
![#0b3a17](https://img.shields.io/badge/-%230b3a17-0b3a17?style=flat-square) the opening's text panel, every second menu cell, the quotes band and the hard shadows under buttons, cards and stickers  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) menu, room and questions grounds, sticker faces, four of the quote cards and the booking form, text on the dark bands  
![#e2382a](https://img.shields.io/badge/-%23e2382a-e2382a?style=flat-square) only the small diamond above the text on each sticker

**Bricolage Grotesque**: weight 800 at 75% width: section headings, burger and method names, question text, sticker labels and the huge day names and house rules. **Besley**: prices, step numbers and pickle names in bold upright, the nav and footer wordmark and the customer quotes in italic. **Asta Sans**: body text at 400, buttons and links at 500 to 700, and small tracked uppercase labels at 700 (Google Fonts). Ten bands, each on its own ground: the photo and green panel, white menu, black griddle, lime pickles, white room, black nights, lime rules, white questions, green quotes and a lime booking block. Several open with a big condensed heading on one side and a short paragraph on the other. Two-column checkerboards, 1.5px black rules between rows and scalloped stickers repeat. Below 900 px most grids fold to one column.

## Questions

**Is it a restaurant website template with online ordering?**  
No. It shows the menu, not a basket: six burgers and six sides and drinks with prices, and no cart, payment or order form. The See the menu button can point to an ordering page you already use, and the demo's collection and booking lines are for you to replace. The nextjs folder in the repository carries the same CSS scenes over as [Next.js scroll effects](https://8b.com/templates/animated-nextjs/), with no animation package added.

**Where does the booth booking form send its requests?**  
Nowhere yet. On submit it validates name, mobile, date, time and party size, then displays a thank-you line promising a text within the hour and empties the fields. Set up Formspree or Netlify Forms using AGENTS.md's steps, or link out to OpenTable, SevenRooms or Resy; either way, rewrite that promise.

**Is there a way to get a burger site like this without touching code?**  
Yes, but not here. Hand [8B's AI website builder](https://8b.com/) one sentence on your burger bar and it returns a fresh design. Designing and restyling are free; the $9 a month Pro plan, billed yearly, adds AI chat edits, full HTML export and SSL hosting for publishing. Inside Claude and ChatGPT it runs via the 8B connector too.

## Is it the right base?

Choose it for a counter-service bar that wants noise and colour; a sit-down table-grill place with set menus suits the [Korean barbecue](https://8b.com/templates/hwaro/) template better. Nothing here pulls in a JavaScript library or a script from a CDN, yet the look and motion cost about 38 KB of gzipped code, where the GSAP version takes about 84 KB plus three extra requests. The booking form is the soft spot, since it sends nothing till a service is connected, and ordering or delivery are absent.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, map, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/burger-restaurant-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 163 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 113+ (it uses color-mix(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 144 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
