# Free HTML bubble tea shop website template with scroll animations and no libraries

This bubble tea shop website template ships as just one HTML file, free, made for a bar with a signature menu, a build-your-own guide and weekly limited drinks. Candy colours sit on white under navy capitals, with stacked cards and scalloped edges. Scrolling is animated by CSS alone, without any JavaScript library; Claude Code can swap in your menu.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/bubble-tea-shop-website-template/)** · **[Use this template](https://github.com/new?template_name=bubble-tea-shop-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/bubble-tea-shop-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/chewsday/)**

<a href="https://8bsite.github.io/bubble-tea-shop-website-template/"><img src="previews/desktop.png" alt="Bubble tea shop website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/bubble-tea-shop-website-template/"><img src="previews/phone.png" alt="Bubble tea shop website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/bubble-tea-shop-website-template/"><img src="previews/scroll.gif" alt="Bubble tea shop website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/bubble-tea-shop-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/bubble-tea-shop-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/bubble-tea-shop-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/bubble-tea-shop-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my drinks shop: name, city, signature cups with prices, build options with extras, weekly drop names and dates, opening hours, address, phone, email, allergen and vegan facts, and how groups order>. Replace the demo menu, drops, messages and name puns first. Motion is CSS scroll-driven animation plus the inline motion kit: keep the gate script, the ids, the data-8b-section, data-8b-motion and data-8b-items attributes and listed classes; add no animation library. Never invent prices, allergens, hours or contacts; ask me.
```

Working with Claude Code, Cursor or Codex on a bubble tea shop website template? Give the agent both index.html and AGENTS.md, then start on the drinks: four signature cups, five build layers with four options each and four dated weekly drops. Never rename the ids or the attributes data-8b-items, data-8b-motion and data-8b-section; the CSS animations and the inline motion kit look them up by name. Your agent should ask the owner for true prices, vegan and allergen claims, hours, the address and the drop dates, and rewrite the name puns.

No agent? Click **[Use this template](https://github.com/new?template_name=bubble-tea-shop-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: floating pill bar with the wordmark and four colour-outlined links. The pill bar hides itself once you have scrolled down 160 px, and comes back on any scroll up or on keyboard focus, reduced motion included.
- **Signature cups**: the page's opening: where-line, h1, lede and two buttons above four signature cups in staggered columns. Wheel scrolling glides on every part of the page. At load the heading rises and scales in while the where-line, lede and buttons fade up; after that, each cup flies in from alternating edges and settles straight as you scroll.
- **Build your cup**: five stacked colour cards (Tea, Milk or fruit, Pearls and toppings, Sweetness, Ice and shake), each with its options and a photo. Each colour card sticks below the previous one so the bands stack, and from the second card on it grows from 84% scale while the covered card recedes, tied to the scroll.
- **Cooked every two hours**: a scalloped photo frame with eight texture chips and a paragraph about the pearls. The scalloped photo frame grows from 55% scale while eight chips fly out from behind it and land at their tilted places, tied to the scroll.
- **How to order**: three ordering steps as big words: Pick, Shake, Sip. Each step card hangs from its top edge and swings from a tilt to rest once as it comes into view.
- **House rules**: House rules on a blue band with a scalloped hem and four white cards. The blue band is pulled down like a blind with the scalloped hem riding its edge, and each card swings in as the hem passes.
- **Overheard at the counter**: four regulars' messages as chat bubbles with the bar's replies. Each chat bubble swells from its tail as its row arrives, and the bar's reply slides into place behind it.
- **Tuesday drops**: four weekly limited drinks on a rail that travels sideways while the background changes colour. The stage sticks in place while the rail of four drop cards slides left, and its background turns blue, orange, green and lilac as each card reaches the centre.
- **Good questions**: five questions and answers in native details elements. Each question card swings from a tilt to rest once as it scrolls into view; the answers open without JavaScript.
- **Come chew it over**: full-bleed photo with a big invitation, then address, hours, contact details and a group order form. The photo widens from an inset rounded card to full width, the title grows into place and the colour bumps (five, three on phones) rise unevenly along its lower edge.
- **Footer**: large wordmark, contact and social links, four tile links and the legal line with the Design: 8B credit. The four tile links climb from below their row at different lags while the footer scrolls in.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page background, nav bar, FAQ, house rules and drop cards, the order form, secondary button, footer text and one chip fill  
![#02091d](https://img.shields.io/badge/-%2302091d-02091d?style=flat-square) text outside the footer and the visit photo, borders and outlines, the dark footer panel, button fill on hover  
![#529dff](https://img.shields.io/badge/-%23529dff-529dff?style=flat-square) primary button, house rules band, first build card, second ritual step, first chat bubble, first drop colour, Menu nav pill, first footer tile, tinted pearls section  
![#ff7a33](https://img.shields.io/badge/-%23ff7a33-ff7a33?style=flat-square) second build card, third ritual step, second chat bubble and second drop colour, Build nav pill  
![#53c690](https://img.shields.io/badge/-%2353c690-53c690?style=flat-square) third build card, first ritual step, third chat bubble and third drop colour, Visit nav pill  
![#f6f07a](https://img.shields.io/badge/-%23f6f07a-f6f07a?style=flat-square) FAQ panel, fourth build card, default chip fill, footer tile hover, visit bump  
![#e3a2f8](https://img.shields.io/badge/-%23e3a2f8-e3a2f8?style=flat-square) fifth build card, fourth chat bubble and fourth drop colour, Drops nav pill  
![#596078](https://img.shields.io/badge/-%23596078-596078?style=flat-square) grey-blue lede lines under section headings

**Bricolage Grotesque**: section headings, the wordmark, step numbers and the Pick, Shake, Sip words: weight 800, condensed to 75% width, uppercase. **Radio Canada Big**: body text, buttons, labels, prices, FAQ questions and addresses, in weights 400 to 600. **Playpen Sans**: loaded with the page and set on one badge style that no element uses, so it can be dropped (Google Fonts). Most blocks sit in rounded colour fields on white. The menu is a two-column grid with every second cup pushed down, the build section stacks five colour cards that stick under the nav, and the house rules band has a scalloped top and hem. Blue, orange, green, yellow and lilac repeat across cards, chat bubbles, drops and footer tiles, one colour per item.

## Questions

**Does the group order form send anything?**  
No. A script validates the required name and email and the cup count (10 to 200), then shows a line of thanks and wipes the form. With JavaScript off the browser posts it back to the page and nothing is sent. Wire up Formspree, Netlify Forms or your ordering tool first, whether from a [github.io website template](https://8b.com/templates/github/) copy or another host.

**How do the cups and drops behave in older browsers or with reduced motion?**  
If the browser has no CSS scroll-driven animations (older browsers) or the visitor picks reduced motion, the scroll-linked [website animation](https://8b.com/templates/animated/) for a bubble tea bar and the smooth wheel switch off; cups, chips, bubbles and bumps stay put and drops turns into an ordinary block. Build cards still stick and stack, the nav bar still hides, button fills still run; older browsers also play the opening load-in.

**Can my tea bar get a site like this with no code to edit?**  
Yes, using [8B's AI website builder](https://8b.com/). Say what the shop does in a sentence and the engine builds a fresh site in its own style, never this template. Restyling and designing are free. Pro ($9 a month billed yearly) adds hosting with SSL for publishing, plus HTML export and AI edits in chat. Claude and ChatGPT run it too.

## Is it the right base?

Pick this when a drinks business sells from a short signature menu and wants personality: a tea bar, a juice stand or a small cafe with weekly specials. A sit-down place with a long menu fits the [grill restaurant](https://8b.com/templates/hwaro/) template better. Here the look and the movement come without any animation library: about 25 KB of gzipped code, whereas the GSAP variant costs 71 KB spread over three requests. Two weak spots: a crowded opening view and no checkout.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, map, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/bubble-tea-shop-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 109 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 88 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
