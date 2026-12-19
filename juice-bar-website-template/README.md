# Free HTML juice bar website template with scroll animations and no libraries

Juice bar website template: a cold-pressed juice shop in one free HTML file, with nine numbered juices on a board, three growers, a weekly delivery case and a visit form. White ground, huge light serif capitals, one orange splash inking the titles. No JavaScript library is used, and an AI agent can adapt it from AGENTS.md.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/juice-bar-website-template/)** · **[Use this template](https://github.com/new?template_name=juice-bar-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/juice-bar-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/brix/)**

<a href="https://8bsite.github.io/juice-bar-website-template/"><img src="previews/desktop.png" alt="Juice bar website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/juice-bar-website-template/"><img src="previews/phone.png" alt="Juice bar website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/juice-bar-website-template/"><img src="previews/scroll.gif" alt="Juice bar website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/juice-bar-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/juice-bar-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/juice-bar-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/juice-bar-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my juice bar or food shop: what I press or sell, my growers or suppliers, the menu with prices, a weekly box if any, hours, address, phone, delivery area>. Replace first the name, the nine juices and prices, the three growers, the case prices, the quotes and the photos. Keep the ids, the data-8b-section, data-8b-motion and data-8b-part values, and the four season panels and twelve crate slots. Ask me for missing facts; never invent prices, hours, allergens or contacts.
```

Vibe coding this juice bar website template in Cursor (Grok Build), Claude Code or Codex goes well once the agent has the facts only your bar knows: juices and prices, growers, hours, address, phone and delivery area. The demo invents every one, quotes too. Replace the 15 photos as well. Keep every id, the data-8b-part values, the data-8b-motion values and those of data-8b-section; the seasons expect four panels, the crate twelve slots. A produce seller can turn the case into [a grower's weekly produce box](https://8b.com/templates/ridgerow/).

No agent? Click **[Use this template](https://github.com/new?template_name=juice-bar-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: wordmark with a drop, four links and a round menu button; full-screen orange menu on phones. While you scroll down the bar stays hidden and it returns on the way up. Once you scroll it gets a white ground and a hairline, and on phones it opens a full-screen orange sheet.
- **Blood orange, carrot, ginger &amp; lime cold pressed**: two screens: the title with a moving orange splash, a rail of facts and a pickup button, then an orange screen with the morning promise and a photo in a drop. On load the five title lines slide in and the splash drifts over the title; on scroll the splash grows down it, floods the first screen orange and the next heading's four lines slide in from alternate sides.
- **Who grew it**: three growers, each with a photo, a line and four facts. Each photo arrives as five strips at different heights that close into one picture as its row reaches mid screen, while the name slides in from the photo's side.
- **Today's board**: today's board: nine numbered juices with ingredients and prices, read under a moving splash. An orange splash rides down the list at the reading line, inks the juice name it crosses and darkens that row's number and ingredients.
- **How a bottle is made**: how a bottle is made: three steps in three staggered columns with photos. Each of the three press steps gets a hairline drawn over it as it arrives, and the section heading turns from grey to ink.
- **Nothing goes in the bin**: what happens to the waste: three destinations beside an orange pour that runs down the left. An orange pour fills the band on the left as you scroll, and each photo opens sideways once the pour reaches it.
- **The weekly case**: the weekly case on an ink ground: a crate of twelve bottles that fills while you read the two options. Twelve numbered bottles drop into the crate slots, six with each option; on wide screens the crate stays in view beside the copy.
- **Said at the counter**: four short customer quotes, staggered left and right. Each quote fills from grey to ink on arrival and two drops fall into place in the margins.
- **The board follows the fruit**: the year sideways: four season panels carried across a held screen, with giant season words. Pinned: four season panels travel sideways across a held screen while each giant season word drifts a little further left than its panel.
- **Before you ask**: five questions and answers in native details elements. The questions heading turns from grey to ink, and when a question opens its orange dot grows, using a CSS transition.
- **Come to the counter**: counter photo in a splash, opening hours, phone, email, directions and a contact form. The counter photo starts inside a small splash and opens to its full frame as the section scrolls in.
- **Footer**: wordmark, address and hours, phone and email, links, copyright and the Design: 8B credit. One drop falls into place at the top edge.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page ground, text on the ink weekly case, the main button on that ground  
![#0e0e0e](https://img.shields.io/badge/-%230e0e0e-0e0e0e?style=flat-square) text, the round buttons, the Send and Order buttons, and the ink ground of the weekly case  
![#f25430](https://img.shields.io/badge/-%23f25430-f25430?style=flat-square) the juice: splash, drops, pour band, second-screen ground, phone menu sheet, button hover fills, the dot beside each question, bottles in the crate  
![#8f8f8f](https://img.shields.io/badge/-%238f8f8f-8f8f8f?style=flat-square) resting grey of the huge capitals, labels on the ink ground, some crate bottles  
![#666666](https://img.shields.io/badge/-%23666666-666666?style=flat-square) small secondary text: rail labels, inactive menu links, board numbers and ingredients, form labels  
![#e4e4e4](https://img.shields.io/badge/-%23e4e4e4-e4e4e4?style=flat-square) hairlines: board rows, questions, the step rules, the season juice lines, the footer rules and the bar's line once you scroll

**Kalnia**: the display voice: uppercase headings at weight 200, the wordmark at 700, menu links at 500 and the serif leads at 300. **Matangi**: body copy at 400, labels, the thin index numbers at 300 and the values and buttons at 600 (Google Fonts). White page with a gutter of 4.2vw (20 to 60 px) and huge uppercase light serif headings. The board is nine rows of number, name, ingredients and price. Growers alternate photo sides, the three press steps drop lower each column, and the weekly case sits on an ink ground with a twelve-slot crate beside its options. Quotes alternate left and right, the seasons run as four panels, and the visit section has three columns.

## Questions

**Is this a free juice website template, and does it need libraries?**  
Yes, it is free under the MIT licence, and no. index.html is 113 KB with its CSS and scripts inline and loads no libraries; the GSAP build, index.gsap.html, loads GSAP, ScrollTrigger and Lenis from jsDelivr. Fonts and photos still come from other servers. With the juices swapped it also fits [a shop selling drinks by the cup](https://8b.com/templates/chewsday/).

**Can I have a juice bar site like this without writing any code?**  
Expect a new site, not this template: describe the juice bar in a sentence and let [8B's AI website builder](https://8b.com/) do the designing with its engine. It also works inside Claude and ChatGPT. Free: designing and restyling. Paid: Pro, for $9 a month billed yearly, with chat edits by AI, the full HTML export and SSL hosting once published.

**Does the visit form send anything?**  
No, nothing reaches a server. The form is a mailto form: Send opens the visitor's email program, so it sends nothing by itself until Formspree, Netlify Forms or another form handler takes over the submissions. Order for pickup and Start a case just jump to the same section; point them at your ordering or checkout page.

## Is it the right base?

Choose this when you sell a daily menu and a weekly box, and want one bright colour on white. A venue that sells the evening rather than the morning suits [a late-night bar page](https://8b.com/templates/key-change/) better. A shop with hundreds of products, a basket or a checkout needs more than one page: the Start a case button only jumps to a form that opens the visitor's email program. 8B's builder is the route without code.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, map, email, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/juice-bar-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 113 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 100 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
