# Free HTML hi-fi store website template with scroll animations and no libraries

Hi-fi store website template for the independent dealer who sells turntables and amplifiers, installs them in the customer's living room and fixes them on the bench, all in one free HTML file. Product shelf, bookable listening room, repair prices, used-gear list. Grey and white panels, one red accent, no JavaScript libraries, and a file an AI agent can adapt.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/hi-fi-store-website-template/)** · **[Use this template](https://github.com/new?template_name=hi-fi-store-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/hi-fi-store-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/spindle/)**

<a href="https://8bsite.github.io/hi-fi-store-website-template/"><img src="previews/desktop.png" alt="Hi-fi store website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/hi-fi-store-website-template/"><img src="previews/phone.png" alt="Hi-fi store website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/hi-fi-store-website-template/"><img src="previews/scroll.gif" alt="Hi-fi store website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/hi-fi-store-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/hi-fi-store-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/hi-fi-store-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/hi-fi-store-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my hi-fi shop: name, address, opening hours, product categories with starting prices, home setup area, listening-room systems and slots, repair prices, used stock, trial terms, event dates, reviews, contacts>. Replace first the Leeds address and contacts, the prices, the evening dates and the portraits with reviews. Keep the section ids, the data-8b attributes AGENTS.md lists and the five shelf categories; set the wordmark's --len. Ask me for anything missing and never invent prices, hours, reviews or contacts.
```

When you vibe code the shop, give Claude Code, Codex or Cursor (Grok Build) this hi-fi store website template and begin with what only the owner knows: prices, address, hours, listening-room slots, repair prices, return terms and reviews. Swap out the Leeds demo and the stock portraits, set the footer wordmark's --len, and do not touch the section ids, the data-8b attributes or the five shelf and four step counts. A shop that mostly fixes phones and laptops is closer to [a repair counter page with a price list](https://8b.com/templates/reflow/).

No agent? Click **[Use this template](https://github.com/new?template_name=hi-fi-store-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: top bar: search icon, five section links, wordmark, Contact pill, phone icon and a Book a listen button; hides on scroll down; phone menu sheet. The header bar leaves the screen as the visitor scrolls down the shop page and reappears at the first scroll back up; once the page is away from the top, the bar takes on a grey fill.
- **Hi-fi that gets out of the way**: two screens: heading "Hi-fi that gets out of the way" over a white panel with horn towers, a review line, a model card and a thumbnail; then "You'll stop hearing the system." with a card. On load the heading lines, loudspeakers and model card rise in, the loudspeakers float and the badge photo turns; then the first screen holds for one screen of scroll while the loudspeakers sink, the heading lines part, the cards slide off, the panel's step moves left and the listening photo opens in from the right.
- **The shelf**: product categories as a list beside one panel: Turntables, Amplifiers, Loudspeakers, Headphones, Phono stages, each with a text line and a from price. The section holds for about three and a half screens: the list advances row by row, the current row turns dark and shows its text, and each product rises into one shared panel as the previous one sinks out through the upper edge.
- **Set up in your room, not ours.**: headline with a photo, a book button and four numbered steps hanging from a tilted rule (demo: home setup). The photo rises in; the rule starts tilted and the four step cards hang crooked at different heights, then turn and settle into a level row while the red marker slides to the centre.
- **The listening room**: listening room: heading and lead line, a large photo with a free-hour note, and a booking form (day, system, time chips, name, email). The photo rises out of its lower edge and the booking form slides in from the lower left as they enter the screen.
- **First Thursdays**: dark band: First Thursdays listening evenings as a horizontal track of two photos and four dated album cards. The dark band holds while the six cards travel sideways under the heading, a distance the script measures from the track width, and the two photos slide a little further the same way inside their frames.
- **The bench**: repair bench: heading, a priced list of five jobs, a workshop photo and a note on turnaround and collection. The five price rows slide in from the lower left with a staggered delay and the photo rises.
- **Second spin**: used gear: a list of four graded items between the two halves of one photo that part as you scroll. The two photo strips start closed together over the list and part to show it as the section crosses the screen, by a distance measured from the list height.
- **Live with it for thirty days at home.**: one large statement "Live with it for thirty days at home." with round badges, and three terms cards. The two round badges roll in from the left with a turn, and the three term cards slide in one after another.
- **From the sofa**: three quotes with names and districts on a panel whose step travels along the row. The panel's raised step travels along behind the three quotes as you scroll, and each quote it passes turns from grey to dark.
- **Before you visit**: questions and answers in native details elements beside a heading and a line about ringing the shop. The five question rows slide in one after another; every row is a native details element whose little plus rotates into a cross as the answer opens.
- **Come and listen**: "Come and listen": a record-shop photo with an address card (shop, opening hours, phone, email) and a call button. The notch in the record-crate photo opens from a small corner to full size and, on wide screens, the address card slides out of the corner with it.
- **Footer**: footer: a one-line note, three link columns (Shop, Visit, Talk), a large wordmark and the copyright line. The large wordmark rises out of its lower edge on arrival.

## Design

![#dfe2e6](https://img.shields.io/badge/-%23dfe2e6-dfe2e6?style=flat-square) page ground, the header bar's fill once scrolled, the menu sheet, form fields and small cards set on white panels  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) panels, cards, pills, question rows, bench rows, and text on the dark band  
![#121316](https://img.shields.io/badge/-%23121316-121316?style=flat-square) text, round icon buttons, button discs, the chosen time chip, grade tags and the cards of the dark band  
![#565b62](https://img.shields.io/badge/-%23565b62-565b62?style=flat-square) secondary text, captions, footer column heads, answers, and quotes the panel has not reached yet  
![#d42e22](https://img.shields.io/badge/-%23d42e22-d42e22?style=flat-square) the one accent: logo mark, round arrow button, setup marker, stars, bullet and date dots, trial icons, link hover  
![#c9cdd3](https://img.shields.io/badge/-%23c9cdd3-c9cdd3?style=flat-square) quiet fills and rules: shelf dots, used-gear rules, the footer rule, photo strip backgrounds, time chip hover  
![#17181b](https://img.shields.io/badge/-%2317181b-17181b?style=flat-square) ground of the First Thursdays evenings band  
![#a3a9b1](https://img.shields.io/badge/-%23a3a9b1-a3a9b1?style=flat-square) secondary text on the dark evenings band

**Host Grotesk**: the only family, weights 400 to 600: medium headings with tight negative tracking, 400 body text at 16px, semibold wordmark and footer wordmark (Google Fonts). This hifi website design sets a cool grey ground with one recurring shape: a white panel whose upper edge steps up at one point and whose lower left corner is cut by a rounded notch, drawn in CSS. It frames the first screen, the shelf photos, and the setup, room, bench and contact photos. Several section heads set the heading left and a lead line right; pills and round icon buttons repeat, and the evenings band turns dark.

## Questions

**Can I get a hi-fi store site without editing code?**  
Yes. Yes. After one sentence about your shelf and bench, [8B's AI website builder](https://8b.com/) draws a layout of its own instead of reusing this one. Nobody pays to design or restyle. Pro, at $9 a month billed yearly, covers SSL hosting and AI edits in chat, plus full HTML export. 8B works inside Claude and ChatGPT through its connector.

**Does it load JavaScript libraries, and what happens in older browsers?**  
None. Among [animated website templates free](https://8b.com/templates/animated/) to download, this one moves the shelf and the evenings band with CSS scroll-driven animation, and weighs about 28 KB gzipped, where the GSAP build with its libraries weighs 71 KB. The motion is shown by Safari 26.2, by Chrome and Edge 138, and by Firefox 159 or later. Anywhere else, or with reduced motion or JavaScript off, the page simply appears finished, with hovers, the menu and the questions still working.

**Can an audio shop or a record shop use it, or only a hi-fi store?**  
Yes. As a hifi template it fits any shop that sells, sets up and repairs equipment, and renaming the five shelf categories makes it an audio shop website for any range. For a vinyl record store website that mostly sells used records, [a second-hand record shop with a grading guide](https://8b.com/templates/hiss-and-crackle/) may suit better.

## Is it the right base?

Pick this when you sell considered gear and the sale depends on a listen, a home visit or a repair. A shop that assembles computers to order is better served by [a workshop that builds PCs to order](https://8b.com/templates/caldera/). The weak spot is the first screen, which is positioned by hand, so recheck it at 375 px after changing text. Without coding skills, you can let the 8B builder design a fresh shop site out of one sentence about your business.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, form, email) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/hi-fi-store-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 107 KB, no build step. Chrome and Edge 108+, Safari 16+, Firefox 121+ (it uses container queries, container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.11 from jsDelivr, 91 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
