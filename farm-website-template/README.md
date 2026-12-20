# Free HTML farm website template with scroll animations and no libraries

Farm website template: this free HTML page suits a pick-your-own fruit farm that also sells jam and runs evening events, and it has a crop list, a picking-day guide, prices by the kilo and a slot form. Warm paper, deep green and berry red, with notched tickets. No JavaScript library is used, so an AI agent can adapt it.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/farm-website-template/)** · **[Use this template](https://github.com/new?template_name=farm-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/farm-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/pippin-row/)**

<a href="https://8bsite.github.io/farm-website-template/"><img src="previews/desktop.png" alt="Farm website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/farm-website-template/"><img src="previews/phone.png" alt="Farm website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/farm-website-template/"><img src="previews/scroll.gif" alt="Farm website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/farm-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/farm-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/farm-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/farm-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my farm or orchard: crops and seasons, prices per kilo, farm kitchen products, hours, events, how visitors book a slot, address, contacts>. Replace first the name, the six crops with seasons and prices, then hours, events and contacts. Set --len on the name to its character count, in the opening and the footer. Keep data-8b-items, data-8b-copies and data-8b-box, and four strawberry stages. Never invent prices, dates, hours or contacts; ask me.
```

If you vibe code the site, Grok Build, Cursor, Codex or Claude Code will adapt this farm website template fastest when you supply crops and seasons, prices per kilo, hours, event dates, rain rules and address: facts that only your farm has. Every one of these is invented in the demo. Update --len on the farm name in the opening and the footer. A farm that mostly delivers boxes will suit [a box-delivery layout](https://8b.com/templates/furrow/) better.

No agent? Click **[Use this template](https://github.com/new?template_name=farm-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: round-dot logo with the farm name, a ticket with today's status and three tabs, and a menu stub that opens a full-screen list of nine links. The bar drops in on load, hides when you scroll down past 72px and returns when you scroll up; the tab fills run on hover.
- **Pippin Row**: two screens: the farm name in huge type with a lead and booking button, then a field photo that splits into rows and gives way to a dark screen with a statement and three facts. The wordmark and lead slide in on load; on scroll the photo is held for about two screens, splits into six rows (five on phones) that slide out left and right, and the four statement lines slide in as the facts rise.
- **What's ripe**: list of six crops in huge type, each with season, place in the farm, a handwritten status and a round photo. Each crop name turns berry red when its row reaches the screen's midline and back to green as the row moves off, while hairlines draw and handwritten notes are written in.
- **How a picking day goes**: six numbered steps of a picking day in a grid, three with photos. Cell top lines draw and the numbered circles are stamped in, landing in threes 80ms apart.
- **Picked red, not picked early**: four narrow photo strips of a strawberry's stages that each open into a large frame with the stage word written across it. The block is held for about 2.8 screens while each photo strip in turn widens into a large frame with its stage word written across it, then folds back.
- **Seen in the rows**: seven visitor snapshots scattered on a 12-column grid with handwritten captions. Each snapshot arrives bunched towards the centre, lower and tilted, settles, then drifts outwards and upwards at its own depth while its caption is written in.
- **From the farm kitchen**: a row of six products that travels sideways while the section is held: intro, jam, juice, pie, tart, honesty shelf, ready-picked punnets. The section is held while the intro and six cards travel right to left as one row, each photo shifting sideways inside its frame.
- **Free to walk in. Pay for what you pick.**: one notched ticket with the price per kilo of each crop and a stub of visitor notes with a tilted stamp. Each price row's line draws and the round stamp is punched in.
- **Evenings and weekends**: four dark green event tickets that stack as you scroll: late picking, little pickers' mornings, orchard supper, pumpkin weekends. Each ticket sticks under the top of the screen a little lower than the ticket before it, the following ticket sliding up across it, and the photo on a covered ticket darkens.
- **Questions**: six questions and answers in native details elements. A line draws above each question and the handwritten note is written in; the plus turns as an answer opens.
- **Find the gate**: directions, a gate photo that opens to full width, address, opening hours and a slot booking form. The gate photo starts as a narrow window and widens to full width as it rises, while the picture settles from 122% to its resting size.
- **Footer**: email, phone, social links and season, footer links, the farm name written across in handwriting, and the copyright line. The footer content rises from under the page edge more slowly than the page, and the handwritten name is written across from left to right.

## Design

![#f5f2e8](https://img.shields.io/badge/-%23f5f2e8-f5f2e8?style=flat-square) page ground with a faint paper grain, text on the dark green screens, field fill, the button on dark grounds  
![#1e3a28](https://img.shields.io/badge/-%231e3a28-1e3a28?style=flat-square) body text, the dark second screen of the opening, the evening tickets, button hover fill, ticket borders and dashed edges  
![#a6cba6](https://img.shields.io/badge/-%23a6cba6-a6cba6?style=flat-square) ticket fill for the header, the price ticket and the slot form, the menu and footer ground, the ground behind photos while they load  
![#4c875a](https://img.shields.io/badge/-%234c875a-4c875a?style=flat-square) the wordmark, section headings, hairlines, two of the three logo dots, crop names out of focus  
![#f3a266](https://img.shields.io/badge/-%23f3a266-f3a266?style=flat-square) the one action fill on buttons, the last statement line on the dark screen, focus outline and hover fill on dark grounds  
![#b8293a](https://img.shields.io/badge/-%23b8293a-b8293a?style=flat-square) ripeness: the crop name in focus, handwritten status notes, kitchen prices, stage words, one logo dot, focus outline and hover colour

**Kalnia**: display serif at weight 500: the wordmark, section headings, crop, product and ticket names, the four statement lines and the menu links. **National Park**: body copy at 17px, tracked uppercase labels and buttons, weights 400 to 700. **Playwrite US Modern**: handwriting at weight 400, for status notes, photo captions, the menu sign-off and the footer name (Google Fonts). A heading with a lead beside it opens several sections. Crops are huge serif rows with a round photo, steps sit in a bordered grid of six, and seven snapshots scatter over twelve columns. Notched tickets, drawn in CSS, carry the header, the prices, the booking form and the four dark evening events. The footer is sage green with a handwritten name across it.

## Questions

**Is it free for a farm website, and does it need libraries?**  
Yes. The MIT license applies to index.html, which carries no JavaScript library and no script pulled from a CDN. Gzipped it is 31 KB, where the GSAP build, index.gsap.html, takes 74 KB and three libraries. Google serves the fonts and Unsplash the photos. Being a [free one page website template](https://8b.com/templates/one-page/), it may ship for client farms too.

**Where does the slot form send its details?**  
Nowhere. The browser checks the required fields, then the form submits to #, which only reloads the page. In index.html no thank-you line appears; just index.gsap.html has one. Hook up Formspree or Netlify Forms using the steps written in AGENTS.md. A farm that sells weekly boxes needs more than a slot form: see [a weekly box layout](https://8b.com/templates/ridgerow/).

**Which bits of the farm page stop working if I edit them?**  
Leave the section ids, data-8b-section and the attributes that the CSS and script depend on as they are: data-8b-bar and data-8b-items, data-8b-box and data-8b-copies, and data-8b-motion together with its data-8b-enter. The strawberry strips expect four items, the visitor snapshots seven photos and the evening tickets four. Set --len on the farm name, in the opening and in the footer.

## Is it the right base?

This is the right base for a farm that sells by the kilo to people who come and pick, with seasons, a farm kitchen and a few events. A plant nursery or garden centre that sells all year suits [a plant nursery layout](https://8b.com/templates/larchmoor/) better. The weak spot is booking: the slot form checks its fields but sends nothing. A grower who never touches code can try the 8B builder, which the questions further down describe.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, map, form, email, phone, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/farm-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 122 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 107 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
