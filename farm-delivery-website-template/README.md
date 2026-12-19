# Free HTML farm delivery website template with scroll animations and no libraries

A farm delivery website template for an organic veg box scheme that delivers by postcode, free and kept in one HTML file. Inside: this week's box, the growers, one delivery day as a timeline, six promises, a box builder with a live price, recipes and a postcode check. Lime green, near-black and white; CSS drives the scrolling, no JavaScript library.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/farm-delivery-website-template/)** · **[Use this template](https://github.com/new?template_name=farm-delivery-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/farm-delivery-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/furrow/)**

<a href="https://8bsite.github.io/farm-delivery-website-template/"><img src="previews/desktop.png" alt="Farm delivery website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/farm-delivery-website-template/"><img src="previews/phone.png" alt="Farm delivery website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/farm-delivery-website-template/"><img src="previews/scroll.gif" alt="Farm delivery website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/farm-delivery-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/farm-delivery-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/farm-delivery-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/farm-delivery-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my box scheme: what I sell, growers, box sizes and prices, extras, delivery areas with postcode prefixes and days, returns, certifier, contacts>. Replace the vegetables, growers, prices and area rows first. Keep the section ids, the gate script in the head, the classes AGENTS.md lists and the data-8b, data-price, data-fit, data-label, data-prefix and data-day attributes, set the footer --len, and add no animation library. Never invent prices, certification, delivery days or contacts; ask me.
```

Vibe coding this farm delivery website template with Claude Code or Cursor goes smoothly once the agent is handed what only the farm knows: the growers, box sizes and prices, extras, delivery areas and days, certifier and licence numbers, crate policy, phone hours. Swap the seven vegetables, four growers and six area rows first. Section ids and the classes AGENTS.md names must stay as they are; give the footer wordmark's --len the letter count of the new name. The terminal steps with Claude Code cover this in more detail, as the walkthrough for [templates for Claude Code](https://8b.com/templates/for-claude-code/) lays out.

No agent? Click **[Use this template](https://github.com/new?template_name=farm-delivery-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: wordmark, six links and a Start a box button; a menu icon opens a full-screen overlay with seven links and the button. Once you have scrolled down 80 px the bar slides away, and it comes back on the first scroll up, in every browser and with reduced motion on.
- **Every box starts as a row in somebody's field.**: one statement as the h1 over a full-screen field photo, with a short paragraph, a button and a link on a card. When the page loads, the heading and the lime card lift into position while the field photo drifts back from a faint zoom; none of this follows the scroll.
- **In the box this week**: this week's seven vegetables as a table of rows with farm, cut day and a small photo, laid out like a field that swings up to face the reader. The list starts tipped back 60 degrees (48 on phones) and swings flat as it scrolls in, while each photo opens upward from its slot.
- **Twenty-seven growers. Four of them filled this box.**: four grower cards that stack like crates: each holds under the header while the next slides over it. Each card sticks 84 px below the top of the screen while the next slides over it; the covered card shrinks, moves up and darkens.
- **One day, from the row to your door**: one delivery day as five steps that travel sideways while the section is pinned; the ground runs from pale dawn through lime to near-black dusk. Held (CSS sticky): the five steps travel sideways while the section background runs from a pale lime tint through lime to near-black; a small inline script measures how far the track travels.
- **The box comes back.**: a crate photo beside a panel about returnable crates, with a grid of dots that fills as it scrolls. The dot grid fills column by column as it crosses the screen, and the heading rises line by line.
- **The asterisk is the promise, not the small print.**: six promises read one at a time while a six-armed asterisk assembles and turns. The asterisk turns 120 degrees over the list and each arm grows as its promise nears the middle, while the promise being read is full strength and the rest are dimmed.
- **Choose a box. Change it any week.**: a box builder: size, frequency and extras with a live price. The heading rises on arrival; the total and the label under it change as you pick a size, a frequency or extras.
- **Cook the box**: four recipe cards that arrive as a fanned stack and are dealt into the grid. The four recipe cards begin fanned in a single stack, centred over the first row, then get dealt out to their spots as the section scrolls in; the inline script measures where each card starts.
- **Questions, answered plainly**: six questions and answers (native &lt;details&gt;) with an email link. A rule draws across above each question, and the star turns 60 degrees when one opens.
- **Do our vans come down your lane?**: a barn photo behind a card that asks for a postcode, lists six delivery areas and gives contacts. The lime sheet starts as the whole section and contracts into the card, uncovering the barn photo, which settles from a zoom.
- **Footer**: dot row, call to action, page links, contacts, a furrow rule, the wordmark across the width and small print. The dot row fills from left to right and the rule above the wordmark draws across.

## Design

![#c9e36b](https://img.shields.io/badge/-%23c9e36b-c9e36b?style=flat-square) nav bar and menu overlay, growers and promises grounds, the lime cards (opening, box builder, contact), the footer button and wordmark, the star on near-black buttons  
![#131512](https://img.shields.io/badge/-%23131512-131512?style=flat-square) text, rules, the near-black buttons, grower and returns panels, recipes and footer grounds, selected choices, the last colour of the day section  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) box, boxes and questions grounds, the day and recipe cards, the promises asterisk, text on near-black  
![#c4c7be](https://img.shields.io/badge/-%23c4c7be-c4c7be?style=flat-square) secondary text and rules on dark grounds, footer headings and small print, the returns and footer dot grids  
![#5c6257](https://img.shields.io/badge/-%235c6257-5c6257?style=flat-square) secondary text on white: leads, farm lines in the box rows, notes, times, recipe meta, answers, the field placeholder

**Host Grotesk**: one typeface throughout: headings in regular weight and tightly tracked, card titles and links in medium, buttons in semibold, the nav logo and footer wordmark in bold (Google Fonts). Full-width colour blocks follow one another: a photo ground, white, lime, a pale lime tint, near-black, lime, white, near-black, white, then a photo under a lime card. Most headings sit in a two-column head beside a short lead. Lists are square-cornered rows or cards; box rows are split by 1px near-black rules. The only curves are the pills, the round menu buttons and the dot grids; the six-armed asterisk returns as a three-bar star on buttons and questions.

## Questions

**Does the box builder or the postcode check take real orders?**  
No. The builder adds the size and ticked extras into a total, and the Check button reads the leading letters of a postcode against six area rows, then shows a delivery day or a no. Neither sends anything. Connect them to your checkout or Formspree, and edit each row's data-prefix and data-day. Numeric ZIP codes need a rewrite. The nextjs folder holds a [Next.js template on GitHub](https://8b.com/templates/free-react/) of this page, free under MIT.

**Where do I find the farm delivery website design prompt and what do I do with it?**  
Beneath the short prompt is a longer farm delivery website design prompt for whichever AI tool you use. For the template itself, curl index.html and AGENTS.md into a fresh folder using AGENTS.md's lines, and let the agent read that file first. Hand over files, not the address. Bolt opens the repository from the veg box card among the [Bolt website templates](https://8b.com/templates/for-bolt/).

**Can I have a veg box site like this without touching code?**  
Yes. One line about your veg box scheme is enough for [8B's AI website builder](https://8b.com/), whose engine produces a fresh design rather than this template. You pay nothing to design or restyle. Pro, $9 a month billed yearly, brings SSL hosting, a complete HTML export and chat-based AI edits. Claude and ChatGPT can run it too.

## Is it the right base?

As a farm shop website template it is right when customers order a recurring box and need to know whether you reach them. A flower grower that sells by the stem fits the [florist](https://8b.com/templates/moth-marigold/) template better. A shop with a basket and card payment needs more: the builder adds up a price but takes no payment. Nothing comes from a CDN and the motion stays: this one ships 26 KB of code gzipped, the GSAP build 73 KB over four extra requests.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, form, email, phone) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/farm-delivery-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 99 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.4 from jsDelivr, 86 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
