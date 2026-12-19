# Free HTML pharmacy website template with scroll animations and no libraries

Pharmacy website template for the independent chemist, free in a lone HTML file: weekly packs, a walk-in clinic, a vaccination table, a shop of four shelves, a bike delivery round and a repeat form. Each part is a pastel paper folder on grey. Motion is plain CSS, no JavaScript libraries, about 24 KB gzipped, ready for Claude Code or Cursor.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/pharmacy-website-template/)** · **[Use this template](https://github.com/new?template_name=pharmacy-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/pharmacy-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/hale/)**

<a href="https://8bsite.github.io/pharmacy-website-template/"><img src="previews/desktop.png" alt="Pharmacy website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/pharmacy-website-template/"><img src="previews/phone.png" alt="Pharmacy website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/pharmacy-website-template/"><img src="previews/scroll.gif" alt="Pharmacy website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/pharmacy-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/pharmacy-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/pharmacy-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/pharmacy-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my pharmacy: name, town, address, services (repeats, packs, clinic, jabs, shop, delivery), hours, delivery days and stops, team, how people order a repeat>. Replace first the name, Leeds address, hours, delivery stops, people and the clinic and jab rules. Motion is CSS plus the inline kit: keep the gate script, section ids, data-tab, data-step and data-8b attributes, four shelves and three portraits; add no library. Set the footer wordmark's --len to the name's length. Never invent rules or contacts.
```

Give the agent the facts only the pharmacy has: name, address, hours, which conditions the clinic treats, who qualifies for each jab, delivery days and area, and the team. The demo invents all of them, NHS Pharmacy First wording included. Replace the pharmacy name, and set the footer wordmark's --len to match it. Vibe coding this in Claude Code is quick if the agent keeps the counts the CSS animates: four conditions with four photos, four shelves, three people, and each shelf button tied to its panel by aria-controls.

No agent? Click **[Use this template](https://github.com/new?template_name=pharmacy-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed header: HALE wordmark with a caption, two quick links and a strip of six coloured file tabs that marks where you are. The tab of the section in view is raised as you scroll, and any tab rises on hover; both are CSS transitions that keep running with reduced motion.
- **Sealed by the week, sorted by the hour**: first screen: headline about weekly packs, a paragraph, a button, a link, a photo of pill boxes and an example week grid. On load the intro lifts into place, the bars draw and the week grid fades in, then a black seal bar runs down the grid once and each row of pockets fills as it passes.
- **Seen today in the room behind the counter, with no appointment**: folder with four photos that wipe over each other beside a column of four conditions, with a marker that steps down the list. Scrubbed with the scroll, a white marker steps down the four conditions and the matching photo wipes down over the one before.
- **Jabs by the season, given in the same room**: sheet with a photo and a table of four vaccines: who, when and a Book link. A thick bar draws along the sheet and the photo opens from its tab as they come into view.
- **The shop: four shelves chosen by our pharmacists**: four shelf rows, one open at a time, each with a photo, a list of three things and a link. As the section comes up the four rows deal down from a stacked pad, and pressing a row opens its panel and closes the others.
- **Delivered by bike, Tuesdays and Fridays**: delivery round: heading and paragraph, a route bar and five stops that slide sideways under the header. The stage is held under the header while the five stops slide sideways and the route bar fills, scrubbed with the scroll.
- **The people at the counter**: three portraits as slats that widen in turn beside three name cards (owner, clinic lead, counter). The three portrait slats widen in turn while the other two narrow, and the card beside each is ruled off with a bar.
- **Independent since 1987, and still nobody's branch**: the story of the shop as a letter with a photo of the shop dog. The photo opens from its tab and a bar draws along the letter.
- **Asked at the counter**: seven questions as native details elements, each with a coloured tab naming its part of the pharmacy. The decorative tabs slide from the left edge of their rows into place while the list scrolls in.
- **1 Example Street, Leeds LS0 0AA**: address, hours, phone, email and a shop-door photo beside the repeat order form. The photo opens from its tab and a bar draws along the repeat form.
- **Footer**: footer with a large HALE wordmark, shop name and address, phone, five links, email and a legal line.

## Design

![#c9c9c7](https://img.shields.io/badge/-%23c9c9c7-c9c9c7?style=flat-square) grey page ground and header bar, empty photo frames, the Visit tab of the questions  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) white sheets, the first header tab, question cards, text on the dark folders  
![#131313](https://img.shields.io/badge/-%23131313-131313?style=flat-square) text, black bars and rules, table lines, the seal bar and the route fill  
![#d4e3f3](https://img.shields.io/badge/-%23d4e3f3-d4e3f3?style=flat-square) pale blue: weekly packs folder, bedtime row, form fields, default button fill, Repeats tab  
![#f6d4dc](https://img.shields.io/badge/-%23f6d4dc-f6d4dc?style=flat-square) pink: clinic and vaccination folders, midday row, Clinic tab  
![#d1e8d9](https://img.shields.io/badge/-%23d1e8d9-d1e8d9?style=flat-square) green: shop and delivery folders, evening row, the thank-you line, Shop tab  
![#fbefc4](https://img.shields.io/badge/-%23fbefc4-fbefc4?style=flat-square) yellow: people and story folders, morning row, the form button, People tab  
![#575757](https://img.shields.io/badge/-%23575757-575757?style=flat-square) dark grey: questions and contact folders, the Visit tab in the header

**Gabarito**: headings, the big Walk in line, numbers in the pack grid and condition names at weight 500, links, and the wordmark at weight 400. **Geist**: body text, captions, table labels, small uppercase labels and form fields at weights 400 to 600 (Google Fonts). Every part is a pastel paper folder; the clinic, shop, people and questions folders carry a slanted tab on top, set at their position in the six-tab strip of the fixed header. Sheets carry heavy black bars top and bottom, photos have a notched top edge, and tables use thick ruled lines. Clinic, people, story and contact split into two columns. The name sits in wide-spaced capitals in the header and as the huge footer line.

## Questions

**Does the repeat form send anything?**  
No. A small script validates the fields, then shows a thank-you message and wipes the entries; nothing leaves the page. Connect Formspree, Netlify Forms or your own secure endpoint and add a privacy notice, because the form asks for name, date of birth, phone and medicines, which is health data.

**Is GSAP needed for the CSS version, and how do older browsers and reduced motion treat the folders?**  
No. Each folder moves through scroll-driven CSS and one short inline script: 24 KB gzipped, where the GSAP build costs 70 KB and three more requests. Older browsers, and visitors who ask for reduced motion, get every folder finished: the clinic shows its first photo and the delivery stops sit together. The opening animation still runs in older browsers.

**How to create a pharmacy website like this without editing code?**  
Open [8B's AI website builder](https://8b.com/) and write one sentence about your counter: it designs a brand new site instead of using this template. Restyling and designing cost nothing. The Pro plan, $9 a month billed yearly, holds publishing on hosting with SSL, exporting the full HTML, and AI edits made through chat. It runs inside Claude and ChatGPT.

## Is it the right base?

If you are comparing templates for pharmacy sites, this suits one counter that offers several services, each filed as its own part of a single page. This is the lighter version: an identical look and scrolling feel with no animation library, 24 KB gzipped where the GSAP version needs 70 KB. A business selling timed classes, like a [class studio](https://8b.com/templates/hundred/), needs another shape. The weak spot is health data: the form sends nothing and asks for a date of birth. 8B's builder needs no code.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/pharmacy-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 102 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 84 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
