# Free HTML cheese shop website template with scroll animations and no libraries

Cheese shop website template, free and built as one HTML page for a cheesemonger who ages their own wheels in a cellar. It has a counter list, five cellar steps, tastings, a monthly club and a visit form, light grey and black with hairline grids. Plain CSS drives the scroll, no libraries; AGENTS.md instructs Claude Code, Cursor or Codex.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/cheese-shop-website-template/)** · **[Use this template](https://github.com/new?template_name=cheese-shop-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/cheese-shop-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/affina/)**

<a href="https://8bsite.github.io/cheese-shop-website-template/"><img src="previews/desktop.png" alt="Cheese shop website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/cheese-shop-website-template/"><img src="previews/phone.png" alt="Cheese shop website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/cheese-shop-website-template/"><img src="previews/scroll.gif" alt="Cheese shop website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/cheese-shop-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/cheese-shop-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/cheese-shop-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/cheese-shop-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my shop: name, address, hours, counter cheeses with milk, age and price per kilo, farms we buy from, tastings, club plans, phone, email>. Replace the shop name, address, cheeses, farms and prices first. Keep the section ids, the classes AGENTS.md lists, the gate script, the data-8b attributes, the --h and --w values and each --len equal to its word's character count; add no animation library. Ask me for any missing fact; never invent prices, ages, farms, hours or contacts.
```

Vibe coding this cheese shop website template in Claude Code, Cursor or Codex begins with what only the cheesemonger knows: prices per kilo, milk, ageing times, tasting dates, club plans and delivery rules. The agent swaps the shop name in the bar, menu and footer wordmark, gives each new counter panel its own height and width, and keeps five cellar steps, three milks and three parcels, the counts the CSS motion is written for. The steps for editing it in Claude Code, first session included, are on the page with a [Claude Code website example](https://8b.com/templates/for-claude-code/).

No agent? Click **[Use this template](https://github.com/new?template_name=cheese-shop-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: bar with the wordmark, four links and a menu button; full-screen overlay with seven links, address, phone and email.
- **Ripened down here**: two screens: a two-line headline with a small pill, a product label panel, a framed cellar photo, then the dark cellar with three facts. As the page loads, the headline lines climb into place while the product label and cellar photo open upward; scrolling floods the page black from the bottom left, parts the headline to the sides, widens the cellar photo leftward across its frame and brings the second screen's copy in from the right.
- **On the counter this week**: five cheeses on a stepped skyline of tall panels, each with a label of milk, age, name and price. With the scroll, each panel climbs out of the floor a beat after its left neighbour until the row settles into its stepped heights, and on phones the panels slide in from the left.
- **What the cellar does**: five steps of the maturing process beside a held square frame that turns a quarter turn per step and changes photo. A square frame held by CSS sticky turns a quarter turn per step while its photo stays upright and fades to the next step's photo, and each step's hairline fills as it passes.
- **Three milks, three tempers**: three bands (cow, ewe, goat), each with a photo of the animals, a black field with a giant word and a short text. Each band's black field starts across the whole band and recedes to its 40 percent side as you scroll, with the giant word riding the edge and the photo settling from a closer crop.
- **Cut to order, wrapped in paper**: a photo of a wheel being cut beside a heading and four ruled tips. The photo opens upward from its bottom edge, the heading climbs in line by line, and each of the four tips gets a hairline drawn over it, once, as they enter.
- **Seven farms we buy from**: seven farms on a horizontal track that slides sideways while the page scrolls down. The section holds a screen-high stage while the track of seven panels slides sideways by its own overflow and each photo drifts against the movement.
- **Thursdays in the cellar**: a heading, a photo of a laid table and four dated tasting rows with seats, price and a Book a seat link. Heading lines come in one after another, the photo opens upward and every one of the four dated rows has a hairline drawn over it.
- **The cellar club**: three monthly parcels (Pair, Board, Cellar) with photos, prices and join buttons, dealt out of one stack. On wide screens the three parcels start piled on the middle one, each tilted, and spread into their row with the scroll; on narrower screens each is dealt in from alternating sides.
- **Questions at the counter**: six questions in native details elements with hairlines, beside a heading. The heading comes up and each of the six questions gets a hairline drawn over it; a question that is opened swaps its plus for a minus.
- **Come downstairs**: a text column with address, hours, phone, email and a message form, beside a shop photo cut into three sliding columns. Three columns showing thirds of one shop photo start offset by different amounts, some up and some down, and slide to meet as a single picture as the section nears mid-screen.
- **Footer**: footer with a one-line description, two link lists, a very wide wordmark and a base line.

## Design

![#f3f3f3](https://img.shields.io/badge/-%23f3f3f3-f3f3f3?style=flat-square) page ground of the first screen, counter, milk, cut, tastings, questions and footer sections, and the bar once scrolled  
![#0e0e0e](https://img.shields.io/badge/-%230e0e0e-0e0e0e?style=flat-square) text and button borders against the light bands, and the ground of the second screen, cellar, farms, club, visit and the labels  
![#5c5c5c](https://img.shields.io/badge/-%235c5c5c-5c5c5c?style=flat-square) intro paragraphs, tasting descriptions, seats, cut tip terms, answers and the footer base line on light grounds  
![#d3d3d3](https://img.shields.io/badge/-%23d3d3d3-d3d3d3?style=flat-square) hairlines on light grounds, the outlined ghost word and the grid rules of the first screen  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) text and outline buttons on black grounds, the label text, and the visit form's inputs  
![#a5a5a5](https://img.shields.io/badge/-%23a5a5a5-a5a5a5?style=flat-square) small text on black: label meta, step numbers, paragraphs on black, form labels and the milk cheese lists  
![#2e2e2e](https://img.shields.io/badge/-%232e2e2e-2e2e2e?style=flat-square) rules on black, the ground of club parcels and the cellar frame, and the placeholder behind photos

**Geist**: the only typeface: weight 300 for the headline, section titles and giant words at tight negative tracking, 400 for body text, labels, links and buttons, and 500 only for the wordmark in the bar (Google Fonts). Light grey bands alternate with black ones. The first screen is crossed by two vertical hairlines, and a black block grows from its bottom left corner. Counter panels stand at five different heights like a skyline, each with a black label of milk, age, name and price above a portrait photo. Section heads sit in a wide column beside a narrower intro. Milk bands alternate sides, while tastings, cut tips and questions are ruled rows.

## Questions

**Can a deli, butcher or farm shop use it instead of a cheese shop?**  
Yes, if the shop sells by weight from a counter and buys from named makers. Swap cheeses for hams, pies or loaves, turn the cellar steps into curing or baking, and the farm panels into suppliers. A shop with a long catalogue needs more pages than this one. The nextjs folder holds a Next.js copy of the page with Tailwind CSS v4 set up, so new sections can follow its [Tailwind CSS website design](https://8b.com/templates/tailwind/).

**Does the visit form send messages?**  
No. A visitor's name and a valid email are checked, then a thank-you line appears and the boxes empty, but no message leaves the page. To receive them, wire up Formspree or Netlify Forms by following AGENTS.md, or drop the form and leave the email link. Tasting and club buttons open a mail program rather than a checkout.

**What appears for a cheese buyer in older browsers, or when reduced motion is on?**  
With an older browser lacking CSS scroll-driven animation, or reduced motion, the scenes stay still: the opening keeps its small black block, the cellar frame stays square on its first photo, the farms sit in a grid, the parcels in a row, and the browser does the scrolling. Older browsers lift the headline on load and drifts the ghost word.

## Is it the right base?

It suits a shop that buys from named makers and sells by weight, tastings or box; for drinks and desserts the [bubble tea bar](https://8b.com/templates/chewsday/) template fits better. This lighter build gives the GSAP version's look and motion but drops the animation library and the CDN script: 29 KB of code gzipped, where GSAP needs 75 KB and four more requests. Ordering is the weak spot: the visit form sends nothing, the club and tasting buttons open an email, and no cart exists.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/cheese-shop-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 125 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 95 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
