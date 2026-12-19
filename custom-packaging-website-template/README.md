# Free HTML custom packaging website template with scroll animations and no libraries

Custom packaging website template built as a free HTML file for a box printer serving small brands with mailer boxes, cartons and tissue, with recent parcels, five materials, prices by run size and a sample pack. The look is a grey sheet, black type and one orange spot colour. The download also carries AGENTS.md for Claude Code, Cursor or Codex.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/custom-packaging-website-template/)** · **[Use this template](https://github.com/new?template_name=custom-packaging-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/custom-packaging-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/creaseworks/)**

<a href="https://8bsite.github.io/custom-packaging-website-template/"><img src="previews/desktop.png" alt="Custom packaging website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/custom-packaging-website-template/"><img src="previews/phone.png" alt="Custom packaging website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/custom-packaging-website-template/"><img src="previews/scroll.gif" alt="Custom packaging website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/custom-packaging-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/custom-packaging-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/custom-packaging-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/custom-packaging-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my packaging business: name, town, what I print, run sizes with prices, materials, lead times, proof and sample pack terms, address, hours, how clients ask for a quote>. Replace first the brand name, the Leeds address, the pound prices, the four client parcels and the rating line. Keep the section ids, the data-8b-box and data-8b-motion attributes, and the four parcel rows, five swatches and six sample tiles. Ask me for missing facts; never invent prices, certifications, reviews or contacts.
```

Will Codex write your box printer's page, or Claude Code, or Cursor (Grok Build)? Then a custom packaging website template only helps if the agent is given the run sizes, prices, boards, lead times, proof terms, address and hours of your own press. Rewrite the demo's clients, quotes and rating first. The section ids stay, and so do the motion attribute data-8b-motion plus data-8b-box and data-8b-items; the agent must never invent certifications. A workshop that sells inkless finishes wants [a finishes-led packaging page](https://8b.com/templates/low-relief/).

No agent? Click **[Use this template](https://github.com/new?template_name=custom-packaging-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: left sidebar on desktop with logo mark, brand line, print slot status, social icons, section links and contact; a top bar with a Menu button on phones. No scroll motion; on phones the Menu button opens the link panel as a native popover.
- **Boxes small brands are proud to post.**: two screens: headline, intro and a photo with two buttons and a rating, then a black screen where five parcel pieces open from a concertina into a strip. On load the headline block and photo rise into place and the photo then drifts slowly; once you scroll the black screen folds up from its upper crease, the first screen tips back and five pieces pull open from a tight concertina into a flat strip.
- **Recent parcels**: four recent client parcels as rows: tags, client, order, quote and a photo. Each photo arrives tilted back and shaded, lies flat through the middle of the screen and tips forward as it leaves, while the hairline above each row draws from the left.
- **From file to doorstep in ten working days.**: four ordering steps beside a sticky photo that develops from grey to colour with a proof outline. The photo frame opens from a small box to full size and turns from grey to colour, a dashed proof outline closes onto it and the dark rail fills as you pass the four steps.
- **Nine people, two presses, one cutting table.**: the workshop: two photos, a heading and two paragraphs about the team and materials. Both photos unfold from a fold along their upper edge on arrival and the hairline above the two paragraphs draws from the left.
- **Print the inside, too.**: a gatefold: two photo flaps open over a message about printing the inside of a box. Two photo flaps start folded over the panel, showing orange backs with a centre crease, and swing open as the section crosses the screen.
- **Five materials. Nothing you can't recycle.**: a swatch book of five materials that fans out from a stack into a row. The five swatches start stacked as one closed book, fan out around a pivot below the stack and lay flat into the row.
- **Prices by run size**: three run sizes as rows with who each is for, price per box and what is included. Each of the three price rows unfolds from a fold along its upper edge as it arrives.
- **Hold one before you order.**: orange section with the sample pack offer and six tiles that pack into a kit. The six tiles start loose, spread apart and turned, and close into the grid while a dashed kit outline closes around them.
- **Questions**: five questions and answers in native details elements.
- **Let's put your product in a box.**: contact details, a product plus box equation and an enquiry form. The product photo starts inside the dashed Our box outline and slides out to its own place as the plus turns in.
- **Footer**: tagline, copyright, social links and back to top. The hairline above the footer draws from the left on arrival.

## Design

![#f4f4f4](https://img.shields.io/badge/-%23f4f4f4-f4f4f4?style=flat-square) page ground, a cool light grey sheet  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) sidebar, gatefold panel, swatch cards, form fields, secondary buttons and text on the black screen  
![#0c0c0c](https://img.shields.io/badge/-%230c0c0c-0c0c0c?style=flat-square) text, primary buttons, step badges, the black second screen, the dashed kit outline and the step rail fill  
![#575757](https://img.shields.io/badge/-%23575757-575757?style=flat-square) small text: specs, client lines, contact labels, the copyright line and FAQ answers  
![#d6d6d6](https://img.shields.io/badge/-%23d6d6d6-d6d6d6?style=flat-square) hairlines, borders, form field outlines and photo placeholders  
![#ff5527](https://img.shields.io/badge/-%23ff5527-ff5527?style=flat-square) the one spot colour: sample pack section ground, gatefold backs and primary button hover panels  
![#a6a6a6](https://img.shields.io/badge/-%23a6a6a6-a6a6a6?style=flat-square) secondary text on the black second screen

**Golos Text**: the only typeface, a variable font for weights 400 to 800: 800 for headings, set with tight tracking, row titles at 700, buttons at 600, captions at 500, body and specs at 400 (Google Fonts). A fixed white sidebar, 320px wide on desktop, holds the logo mark, brand line, print slot status, social icons, eight links and contacts; on phones it becomes a 60px top bar with a Menu button. Content sits in a 1200px column. Each section pairs a small caption column with a wide column, rows are ruled with hairlines, corners are square and photos keep fixed ratios.

## Questions

**Is this a free packaging box website template that a print studio can hand to a customer?**  
Yes. This is one free MIT-licensed index.html, so a freelancer may deliver it to a box printer's customer. No library is loaded and the page is about 27 KB gzipped; Golos Text comes from fonts.gstatic.com and CREDITS.md credits the Unsplash photos. A counter shop that prints flat jobs fits a [queue-based print shop page](https://8b.com/templates/shortrun/) better.

**Is there a Next.js version that works with Tailwind?**  
Yes. The package holds a nextjs folder with the same page as a Next.js 16 project: React 19, TypeScript and a static export, working with Tailwind CSS v4. Browse the others in the [Tailwind template collection](https://8b.com/templates/tailwind/).

**Does the enquiry form send anything?**  
No. The form in index.html has no script: the browser checks the required name and email, Send enquiry posts to #contact and the thank-you line never appears. Just index.gsap.html reveals it, and neither file sends anything. Point it at Formspree, Netlify Forms or a handler you host, and reword the reply-within-one-working-day line.

## Is it the right base?

Pick this as the base for a maker that sells boxes by run size and wants a calm grey page with one loud colour. The weak spots: a basket or online configurator needs more than one page, and the form sends nothing yet. If the brand you pack for is staging a launch show, a [catwalk event page](https://8b.com/templates/kade-week/) suits that job. A box maker who never touches code can turn to 8B's builder instead.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, social, email, phone, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/custom-packaging-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 107 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 90 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
