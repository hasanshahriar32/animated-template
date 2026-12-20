# Free HTML food market website template with scroll animations and no libraries

Food market website template for a street food night market, in one free HTML file: six stalls, four lot zones, three ticket cards, eight house rules and a form for new traders. Forest green, pale lime and a single vermilion accent in heavy capitals and stickers. No script library loads, and AGENTS.md prepares Claude Code to edit it.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/food-market-website-template/)** · **[Use this template](https://github.com/new?template_name=food-market-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/food-market-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/moonbite/)**

<a href="https://8bsite.github.io/food-market-website-template/"><img src="previews/desktop.png" alt="Food market website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/food-market-website-template/"><img src="previews/phone.png" alt="Food market website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/food-market-website-template/"><img src="previews/scroll.gif" alt="Food market website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/food-market-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/food-market-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/food-market-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/food-market-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my food market: name, site, days and hours, entry and token prices, stalls and zones, house rules, how traders apply, how to get there>. Replace first the name, email, hours, stalls, prices and the six invented quotes. Keep the four zones with the runway height written for them, and the data-8b-items, data-8b-box and data-8b-copies attributes. Ask me for missing facts and never invent prices, hours, addresses, permits, stall names or contacts.
```

When you vibe code this food market website template in Claude Code or Cursor (Grok Build), hand the agent what only the market knows: opening hours, token prices, the stall list, the zones, the rules and how traders apply. None of it is real in the demo, which also invents the six overheard quotes. Movement comes from CSS plus a short inline script, the same approach used by each [scroll animation website template](https://8b.com/templates/css-scroll-animations/) on this site, so no library needs updating.

No agent? Click **[Use this template](https://github.com/new?template_name=food-market-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed top bar: moon logo and wordmark, four section links, Menu button that opens a full-screen list of eight links. The bar slides up out of view after 152 px of scrolling down and returns on the way up, driven by the page script; the menu is a native popover.
- **A street-food night market that lights forty grills under the viaduct every weekend**: two screens: a wall of word slabs, polaroid and stickers under the headline and two buttons, then a vermilion screen with a wave, a framed photo and a manifesto. On load the word slabs slide in row by row and the rows sway in a loop, then scrolling shears the wall apart, a vermilion screen rises on a wave and the manifesto fills in word by word.
- **This weekend's stalls**: this weekend's six stalls as cards on a sideways track over a tilted band of slogans (demo: Ember &amp; Bone, Noodle Hands, Luz Taquería, Steam Room, Bao Down, Churro Riot). A sticky stage holds while the six cards travel right to left over a tilted band drifting the other way, each card after the first arriving tilted and settling straight.
- **One long table**: a two-word giant heading and one sentence with five small photos set into it, then a short note. The two heading lines drift in from opposite sides, the sentence fills from faint to full as you read, and the small photos inside it land turned and enlarged.
- **Four corners of the lot**: four corners of the lot as a pinned walk: each corner slides up over the last with its dish chips, an index marks where you stand (Fire Row, Noodle Alley, Sweet Corner, The Arches). A sticky stage holds for about 2.4 screens while each next corner slides up over the last, its chips slap on one by one and an index lights the current corner.
- **Tickets &amp; tokens**: three ticket cards: Walk in (free), Taster card (£20), Group bench (£15), each with a stub and a button. The sticker and each of the three tickets land turned and enlarged, one after another, once.
- **Started on Lot 9**: two stories of stalls that grew into shops, each with a photo and text that zip together, under a wavy ribbon of text (demo: Mama Wu's, Smoke Signal). A ribbon of text runs along its wave while the section scrolls, and in each story the photo and the text come from opposite sides and meet in the middle.
- **Overheard at the long tables**: an endless row of six quotes overheard at the tables, each with a place and a day. The six quotes run past in a 60 second loop that pauses on hover or focus; the script appends a hidden copy of each quote.
- **The Moonbite code**: eight house rules as stickers that start piled in the middle of the board and are dealt out to a grid. The eight house rules start piled and turned in the middle of the board and are dealt out to their grid places one after another.
- **Good questions**: five questions in native details elements (rain, children, vegetarian and vegan food, allergies, getting a stall). The Ask away sticker slaps on once; the questions open as native details elements.
- **Find the smoke**: a night photo opening from a slit over three address slabs, then hours, directions, access and a trader application form. The night photo widens out of a thin slit into the whole frame as the three address slabs come in from alternating sides and straighten.
- **Footer**: a drifting band of three slogans, the market email across the width, three patches (Instagram, TikTok, Newsletter) and the copyright line. The slogan band enters from the left edge, then the three footer patches drop in turned and enlarged.

## Design

![#00241a](https://img.shields.io/badge/-%2300241a-00241a?style=flat-square) the night ground and dark text: the first screen, table, tickets, quotes, questions and footer grounds, the zone cards and the form panel  
![#f2f4e1](https://img.shields.io/badge/-%23f2f4e1-f2f4e1?style=flat-square) the pale lime cream: light section grounds, ticket cards and text on the night ground  
![#ee5d36](https://img.shields.io/badge/-%23ee5d36-ee5d36?style=flat-square) the one loud accent: slabs, the second screen, stickers, stall cards, bands, ticket stubs, chips and prices

**Savate**: the loud voice, weight 900 and all capitals, for headings, slabs, stickers, bands, buttons and the menu. **Asta Sans**: body copy at 17px, labels, chips, form fields and the manifesto, weights 400 to 800 (Google Fonts). Sections alternate between a forest green ground and a pale lime one, with one vermilion screen inside the opening. Giant capital headings sit beside a short lead on a 7 to 4 split. Repeating devices: vermilion word slabs, stamp-edged slogan bands, oval and burst stickers, ticket stubs cut by round notches, and patches with dashed inner stitching. Stalls ride a sideways track (a grid without motion), each zone pairs a chip card, text and photo, rules form a four-column grid.

## Questions

**Is this food market template free for a real market?**  
Yes, use it at a real market: index.html ships under the MIT licence together with AGENTS.md. Out of the box no script library is loaded; only the GSAP edition next to it depends on a CDN for GSAP, ScrollTrigger and Lenis. A hall of second hand stalls may suit [a flea market layout](https://8b.com/templates/sara/) better.

**Does the trader application form send anything?**  
No. The trader form has no action address, so in index.html it only validates the fields and then reloads, without any thank-you message. The thank-you or error message appears in index.gsap.html alone, and that file posts nothing as well. Before opening day, send its data somewhere: Formspree or Netlify Forms both work.

**What do visitors get with an outdated browser, reduced motion or JavaScript switched off?**  
Scroll motion plays on Safari 26.2, on Firefox 159 or later and on Chrome and Edge 138. Everyone else, plus visitors with reduced motion or JavaScript off, sees the settled layout: stalls in a grid, zones in a list, house rules and quotes in grids. The bar only stays put with JavaScript off; the menu and the questions still open.

## Is it the right base?

This is the right base for a market with a name, a lot and a weekly rhythm: stalls, zones, a pass and house rules. If the offer is one counter with a short menu, [a juice bar's single-counter page](https://8b.com/templates/brix/) fits better. The weak spot is height: the stalls row and the zones walk hold one screen, so a phone held sideways can cut off a card. Owners who never touch code can tell 8B's builder about the market instead.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/food-market-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 162 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 113+ (it uses color-mix(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 151 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
