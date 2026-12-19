# Free HTML hat shop website template with scroll animations and no libraries

Hat shop website template for a made-to-measure hatter or milliner, delivered as a single free HTML file: six house shapes with prices, six making steps, repairs, a Saturday class and a fitting form. White, with one cobalt colour and photo cards with a stepped upper edge. Claude Code or Codex can adapt it through AGENTS.md, and no script library loads.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/hat-shop-website-template/)** · **[Use this template](https://github.com/new?template_name=hat-shop-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/hat-shop-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/buruko/)**

<a href="https://8bsite.github.io/hat-shop-website-template/"><img src="previews/desktop.png" alt="Hat shop website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/hat-shop-website-template/"><img src="previews/phone.png" alt="Hat shop website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/hat-shop-website-template/"><img src="previews/scroll.gif" alt="Hat shop website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/hat-shop-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/hat-shop-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/hat-shop-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/hat-shop-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my hat or accessory workshop: name, city, shapes or products with prices and lead times, repair prices, class, hours, address, phone, email, how people book>. Replace first the name, every price, the six shape cards, the quotes and the contacts. It is built for six shapes, six steps, five portrait columns and the data-8b attributes it reads. Update --len when the txapela word changes. Ask me for missing facts and never invent prices, lead times, reviews or contacts.
```

Vibe coding this hat shop website template, whether in Cursor (Grok Build), Codex or Claude Code? Before it starts, supply what only the milliner has to hand: the city, each shape's price and lead time, the materials, repair prices, the class fee, opening hours and the street address. Every one of those in the demo was made up. Replace those first and keep the data-8b-items, data-8b-box, data-8b-motion and data-8b-bar attributes. To write your own prompt, the [prompts for web design](https://8b.com/templates/prompts/) guide shows how.

No agent? Click **[Use this template](https://github.com/new?template_name=hat-shop-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: white top bar: lowercase wordmark, five section links, Book a fitting button; hides on scroll down; phone menu as a full-screen drawer. The script hides the bar while you scroll down past 144 px and brings it back on the way up; on a phone the navigation links unfold into a menu that fills the screen.
- **every hat we block, steam and sew in Bilbao’s old town fits one head — yours.**: two screens: a woven headline with a round button and a note over five columns of portraits, then a rounded photo panel with a statement and a link. On load the headline lines and five portrait columns rise in and the columns then float up and down in a loop; on scroll the outer columns drift apart and up and the centre one sinks while a rounded panel opens from the width of the centre card to full width.
- **six shapes named after streets we walk past, each one cut to measure**: six hat shapes in a row of tabbed photo cards, each with name, price, material line and lead time. The section holds one screen while the row of six cards travels sideways, each card rising the further it is from the centre of the screen and sinking back as it passes it.
- **six steps from a felt cone to your initials inside, all on one bench**: six folder-like steps that stack under the navigation, each with a number tab, a photo, a title, a line and a duration badge. Six folders stack under the bar with CSS sticky; as each new one slides over, the covered folder's contents shrink to 92 percent, rise slightly and fade to 20 percent while its tab stays readable.
- **felt, straw and wool, chosen for a city where it drizzles**: three rows, each with a swatch photo, a big woven word and a short paragraph (felt, straw, wool). The heading's two lines close in from opposite sides, each material word slides in from the left, and each swatch photo lifts into place as it scrolls into view.
- **Bilbao wears its txapela a little wider than anyone else**: dark section with a giant split word, a photo, a paragraph, three facts and an order link. The giant word is split into letters that start raised and tilted, lowest at the centre, and settle into one straight word once the txapela section has scrolled to the middle of the screen.
- **made for the day everyone will photograph**: two overlapping photos beside a heading, a list of four occasions with lead times, a note and a button. The heading closes in, both photos lift into place and the note's arrow draws itself while the note text slides in a moment after it starts.
- **worn, crushed, left in the car all August? we put it back in shape**: a worn hat photo beside a heading, a paragraph, four repair prices and a lead-time line. The photo's frame arrives tilted and its photo grey, then they straighten and the colour returns while the four price rows slide in one after another.
- **come in, the door on Calle Somera is open and watch the blocks**: a wide workshop photo, a heading, two text columns (the workshop, the Saturday class with price) and a second photo. The heading closes in and both photos lift into place as they scroll into view.
- **worn in the wind on the Zubizuri, at weddings in Getxo and to the market**: three customer quotes in a zigzag column, each with a handwritten signature on a yellow highlighter. The three quotes slide in from alternate sides into one zigzag column while the highlighter under each signature is drawn across.
- **questions we hear at the counter almost every week**: five questions in native details elements beside a heading. The five hat questions use the browser's own details elements and need no JavaScript to open; the row highlight and the plus turning into a minus are CSS transitions.
- **book a forty-minute fitting at the workshop or simply ask us anything**: cobalt booking panel: heading, workshop details (address, hours, phone, email) and a request form. The booking panel opens from a cobalt circle the size of the round button, in its top corner, to the full rounded panel.
- **Footer**: footer: brand line, one sentence, Instagram and Questions links, copyright with back-to-start link. Nothing moves; the links have a CSS hover underline.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page ground, the navigation bar, text on the ink and cobalt grounds, and the borders of the booking form's fields  
![#131316](https://img.shields.io/badge/-%23131316-131316?style=flat-square) ink: all type, the txapela ground, the rules between rows, every second process folder and the hover fill of buttons  
![#d3d4df](https://img.shields.io/badge/-%23d3d4df-d3d4df?style=flat-square) quiet pale grey: the first screen's panel, photo placeholders, every other process folder and the hover bar behind a question  
![#2b46d6](https://img.shields.io/badge/-%232b46d6-2b46d6?style=flat-square) the one action colour: the round button and the booking panel  
![#5d5e69](https://img.shields.io/badge/-%235d5e69-5d5e69?style=flat-square) secondary text: lead times, materials, notes under prices and the repair line  
![#f1df62](https://img.shields.io/badge/-%23f1df62-f1df62?style=flat-square) the highlighter stroke under the three customer signatures

**Funnel Display**: the display voice: woven headings, card titles, prices, quotes and the lowercase wordmark, at weight 800 for big words and 400 for small words and quotes. **Miranda Sans**: body text at 17px, small labels, buttons and form fields, weights 400 to 600. **Playwrite US Modern**: handwriting at weight 300 for the notes beside actions and the customer signatures (Google Fonts). Most photos sit in a tabbed card whose upper edge steps down on one side, alternating left and right. Headings are woven: the big and small words of one sentence share lines, all in lowercase. The first screen is five staggered portrait columns, then a rounded panel. Shapes are a row of six cards, steps are folder tabs stacked under the bar, and the txapela section is the one ink ground, with a giant word.

## Questions

**Where does the booking form send its messages?**  
Nowhere yet. In index.html the fitting form insists on a name plus either a phone number or an email, then posts to # without any script: no message leaves the page and the visitor gets no thank-you line. To make it work, use Formspree or Netlify Forms. Only index.gsap.html has the thank-you line, and even there nothing is sent.

**What will the hat shop show a visitor whose browser is old, whose motion setting is reduced, or whose JavaScript is off?**  
Scroll motion first plays in Safari 26.2, in Chrome or Edge 138 and in Firefox 159, and later. Elsewhere, with motion reduced, or with JavaScript off, the finished layout shows: shapes in a three-column grid (two on phones), panels open, quotes in place. With JavaScript off, the bar stays visible and a tapped phone-menu link leaves the menu open.

**Could a hat maker who doesn't code still have a site like this?**  
Yes: [8B's AI website builder](https://8b.com/). Give it a one-line description of the hat shop and it designs a new site, unlike this template. Designing and restyling are free. What Pro adds is AI edits in chat, the full HTML export and publishing with SSL and hosting, billed yearly at $9 a month. It works inside Claude and ChatGPT.

## Is it the right base?

This is the right base for a workshop that sells fitted, priced pieces by appointment: a few named products, a making process and repairs. A shop selling ready-made stock by size needs a basket, which this page does not have; for children's clothes, [a playwear shop's one-page site](https://8b.com/templates/tumbli/) is the closer start. The weak spot is the booking form, which sends nothing until you connect a service. An owner who does not code can describe the shop to 8B's builder instead.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/hat-shop-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 112 KB, no build step. Chrome and Edge 108+, Safari 15.4+, Firefox 121+ (it uses :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 95 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
