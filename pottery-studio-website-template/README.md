# Free HTML pottery studio website template with scroll animations and no libraries

This pottery studio website template gives a workshop that throws tableware to order, runs classes and sells a few pieces one free HTML file. Pale grey, huge type, visible grid lines: commissions, a six-step process, four glazes, class prices, makers, membership and a shop. Scrolling is CSS with no JavaScript library, and AGENTS.md guides an AI agent.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/pottery-studio-website-template/)** · **[Use this template](https://github.com/new?template_name=pottery-studio-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/pottery-studio-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/fettle/)**

<a href="https://8bsite.github.io/pottery-studio-website-template/"><img src="previews/desktop.png" alt="Pottery studio website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/pottery-studio-website-template/"><img src="previews/phone.png" alt="Pottery studio website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/pottery-studio-website-template/"><img src="previews/scroll.gif" alt="Pottery studio website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/pottery-studio-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/pottery-studio-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/pottery-studio-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/pottery-studio-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my studio: what we make, classes with days and prices, commission terms, glazes, makers, membership, shop pieces, address and hours>. Replace first the name, Sheffield address, three client venues, prices and makers. Keep the classes AGENTS.md lists, the gate script, the data-8b attributes, the five grid lines and the counts AGENTS.md fixes, and set --len on each glaze name and the footer wordmark; add no animation library. Never invent prices, firing details, food-safety claims or contacts; ask me.
```

Vibe coding this studio goes smoothly once the agent has been told what only you know: class days and prices, commission minimums and lead times, firing temperatures, glaze safety claims, membership terms, makers, address and hours. The agent should replace the name in every letter case, then write the character count of each glaze name and of the footer wordmark into its --len. A glaze is recoloured on its own row. It must not invent food-safe or dishwasher claims. Anyone working in React can fetch the nextjs folder alone with degit, which holds this page as a [free template for Next.js](https://8b.com/templates/free-react/) licensed MIT.

No agent? Click **[Use this template](https://github.com/new?template_name=pottery-studio-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: a bar with three plus-marked links around a lowercase logo and a Contact us pill (a menu button on phones); a full-screen menu with seven links. Once the page is scrolled down past 140px the nav bar slides out of view, then returns as soon as you scroll upward; on a phone, a menu button opens an overlay covering the screen, with seven links in it.
- **Pottery Studio**: a photo band under a huge heading that rises into a full-screen photo in four strips, then an about screen with a statement and two big links. On load the heading lines and photo rise in, and the studio photo keeps drifting sideways in a loop. Scrolling then keeps the first screen in place as the photo opens in four strips along the grid lines to fill the screen, then the about screen slides over and its statement darkens word by word.
- **Where clay meets the table**: three venue cards (restaurant, cafe, hotel) whose rooms open full screen behind them. A restaurant photo stays fixed behind the text and two more photos open full screen from the cafe and hotel cards as those cards scroll up.
- **Mud to table in six steps**: six steps in a horizontal row (wedge, throw, trim, bisque, glaze, fire) with a rule that fills. The section holds (CSS sticky) while the six steps slide sideways and a rule below fills, and each step photo grows from 72 percent to full size as it arrives.
- **Four glazes, mixed in the back room**: four glaze rows whose names are huge; the section's ground and text colour turn into each glaze as its row reaches the middle. The section's ground and text colour blend into each glaze's colours while that glaze row passes the centre line of the viewport.
- **Classes for any pair of hands**: a photo and four class rows with when, how long, price and a Book link. The heading, intro and each class row rise into view once, and the plus marks turn into place as you scroll.
- **Three pairs of hands**: three potters as portraits that deal out of a fanned stack. The three portraits start fanned in one stack and deal out to their places, then the names and notes fade in.
- **Open studio membership**: a photo of studio shelves and the open studio offer with price and five benefits. The heading, price and five benefits rise into view once, and their plus marks turn into place.
- **From the shelf**: six one-off pieces with prices and Reserve links; photos turn from pale bisque to colour as they cross the middle. Each photo starts under a pale grey, washed-out layer that wipes away as the photo crosses the middle of the screen.
- **Questions**: six questions as native &lt;details&gt;. Each question rises into view once; opening one turns its plus into a cross.
- **Come by the studio**: address, hours, email, phone and a message form under a heading whose words gather into a line. The four words of the heading slide in from their grid columns and settle into one line.
- **Footer**: a huge lowercase wordmark, address and hours, page links and follow links.

## Design

![#f1f2f2](https://img.shields.io/badge/-%23f1f2f2-f1f2f2?style=flat-square) page ground, nav bar, about screen, the glazes section before the first glaze  
![#0f0f10](https://img.shields.io/badge/-%230f0f10-0f0f10?style=flat-square) text, black buttons, hairlines, footer and phone menu ground, ink on the celadon glaze  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) venue cards and shop photo frames, button labels, footer text, ink on the cobalt, iron red and tenmoku glazes  
![#656869](https://img.shields.io/badge/-%23656869-656869?style=flat-square) captions and small descriptions  
![#1d42cf](https://img.shields.io/badge/-%231d42cf-1d42cf?style=flat-square) plus marks, button hover fill, form status line, the cobalt glaze ground  
![#b9361a](https://img.shields.io/badge/-%23b9361a-b9361a?style=flat-square) second plus mark colour, the iron red glaze ground  
![#a9c4b7](https://img.shields.io/badge/-%23a9c4b7-a9c4b7?style=flat-square) the celadon glaze ground, used only there  
![#2a1c15](https://img.shields.io/badge/-%232a1c15-2a1c15?style=flat-square) the tenmoku glaze ground, the commissions section ground behind its photos, loading colour of photo frames

**TikTok Sans**: the only typeface, a variable font running 400 to 800 in weight and 100 to 112 percent in width: headings at weight 720 to 780 and 112 percent width with tight tracking, body text at 400, small labels in 12px uppercase semibold, buttons at 14px semibold (Google Fonts). Four columns with five hairlines fixed over the whole page, which the opening photo and the contact heading follow. Headings are huge, tight, wide-set sans type, mostly in sentence case; the logo and the footer wordmark are lowercase. Text blocks often start on column three, with full-bleed photo backdrops, a horizontal row of steps, class rows with price and Book link, and white venue cards. Photos and cards have square corners, buttons are pills.

## Questions

**Where does the contact form send messages?**  
Nowhere yet. The form checks for a name, a valid email and a message, then displays a thank-you line that promises an answer inside two working days, and empties itself. To make it real, connect Formspree or Netlify Forms, steps in AGENTS.md, or drop the enquiry form and leave the studio email and phone. Change that promise as well.

**Can I have a studio site like this without touching code?**  
Not this file, but a site of your own, yes.[8B's AI website builder](https://8b.com/) takes a sentence about your pottery and returns a new site, styled its own way. Designing and restyling cost nothing. Pro is $9 a month billed yearly and holds hosted publishing, HTML export, plus AI edits made in chat. 8B runs inside Claude and ChatGPT too.

**How do the glaze rows and process steps look on mobile, in older browsers, or when motion is reduced?**  
On a phone the process row still slides sideways. Where CSS scroll-driven animations are unsupported (an older browser) or reduced motion is chosen, the six steps stack in a grid, glaze rows stay colour bands and the wheel scrolls natively, though in an older browser the opening photo still loads in and drifts. No JavaScript, no menu.

## Is it the right base?

Choose it when classes, commissions and a few pieces share one page. If the shop is most of your income, a [shop-led one-page site](https://8b.com/templates/quire/) fits better. A studio that needs a basket, a booking calendar or many pages needs more: Book links go to the form and the shop uses email links. The look and movement arrive without an animation library or a CDN script, at 27 KB of gzipped code; the GSAP build of the same design costs 75 KB plus four more requests.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, email, phone, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/pottery-studio-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 108 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 113+ (it uses color-mix(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 94 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
