# Free HTML podiatrist website template with scroll animations and no libraries

This podiatrist website template is a free HTML page for a foot clinic with bookings and home visits: a four-step first visit, six condition areas, a gait lab, insoles, seven prices and a call-back form. Of the free podiatry website templates, it fits a small practice. Motion is plain CSS, no library, and AGENTS.md steers Claude Code, Cursor or Codex.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/podiatrist-website-template/)** · **[Use this template](https://github.com/new?template_name=podiatrist-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/podiatrist-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/footnote/)**

<a href="https://8bsite.github.io/podiatrist-website-template/"><img src="previews/desktop.png" alt="Podiatrist website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/podiatrist-website-template/"><img src="previews/phone.png" alt="Podiatrist website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/podiatrist-website-template/"><img src="previews/scroll.gif" alt="Podiatrist website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/podiatrist-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/podiatrist-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/podiatrist-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/podiatrist-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my clinic: name, town, treatments, prices, hours, registration body, insurers, podiatrists, home visits, how people book>. Replace the clinic name, prices, staff, the three patient stories and the 23 photos first. Motion is CSS scroll-driven animation plus the inline kit: keep the gate script, section ids, data-8b-* attributes, the classes AGENTS.md lists and one condition photo per row in order; add no library. Ask me for missing facts; never invent prices, registrations, clinical claims, patient quotes or contacts.
```

As a podiatrist website template to hand to Claude Code or Cursor, the quickest route is to vibe code it, once the agent has what only the clinic knows: name, address, hours, registration body, prices and times, staff, insurers and the home-visit radius. Every one of those is made up in the demo, as are the three patient quotes. Have the agent change the clinic name in the logo, phone menu, footer wordmark, copyright line and title tags, then swap the photos. Real patient stories need written consent. For React, the repository's nextjs folder turns this page into a [Next.js website template for a podiatry clinic](https://8b.com/templates/nextjs/) with the same sections.

No agent? Click **[Use this template](https://github.com/new?template_name=podiatrist-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: wordmark, six links and a booking button; a round menu button and full-screen sheet on small screens.
- **Since 2011, three podiatrists in Nottingham have looked after more than 11,000 pairs of feet: toddlers’ first shoes, marathon training blocks, ninety-year-old gardeners and everyone in between.**: one screen: a long statement as the h1 with two actions and two round photo discs in a pale cell, and three lime trust notes under it. Wheel scrolling is smoothed everywhere. When the page loads, the opening statement and buttons rise into place, and the two round photos pop in as a green fill shrinks off each one, all in CSS keyframes.
- **Your first visit, step by step**: your first visit as four numbered cards in a green frame beside a photo, each card washed by a green fill in turn. Tied to scroll: a green wash sweeps across each of the four step cards in turn, its numeral nudges right, and the round photos shrink and bounce back.
- **Where does it hurt?**: six body regions from toes to skin as a list, beside a held green cell whose photo changes for each region. A light green stage stays in view while the six rows scroll; each new row opens its photo as a circle growing from the left edge.
- **We watch you walk**: a held stage with a runner photo cut into strips that slide into one frame, then four gait observations in a row. Held on screen for a little over one screen of scrolling on a desktop: the runner photo is cut into nine strips (seven on phones) that slide into one picture as you scroll.
- **Insoles made from your own feet**: insole offer with a button, then four stages from scan to fit on a grid. Each of the four insole stage cards comes in from one side, then the other, with a slight tilt, as it comes into the bottom of the viewport.
- **Back on their feet**: three patient stories with round portraits, each quote filling from faint to full ink word by word. Each quote fills from faint to full ink word by word while you scroll, and each round portrait shrinks slightly and springs back once on arrival.
- **Three podiatrists, one standard**: a green heading cell and three podiatrist cards with portraits, specialities and an ask-about line. The three podiatrist cards enter from left and right in turn as they arrive.
- **We come to you**: home visit offer on the left, a round portrait with three growing rings on the right. Tied to scroll: the round portrait turns upright and grows while three rings scale up and fade in around it.
- **Prices, plainly**: lime note cell and a pale list of seven services with duration and price. Each of the seven rows slides in from alternating sides once.
- **Questions we hear at the door**: six questions and answers (native &lt;details&gt;) with a green heading cell and the front desk phone. The six question rows start piled toward the first and deal down into the list as it scrolls into view; opening a row changes its plus sign to a minus.
- **Book an assessment**: call-back form with eight topics and a lime cell with the clinic address, contacts and opening hours. The three detail blocks slide in from alternating sides on arrival.
- **Footer**: lime footer: wordmark with a line, two link columns, the address and phone, and the legal line. The three link columns slide in from alternating sides when the footer reaches the lower part of the screen.

## Design

![#eef68e](https://img.shields.io/badge/-%23eef68e-eef68e?style=flat-square) lime tiles (trust notes, first visit, condition rows, insole intro, price note, contact details, footer), the phone menu sheet and the focus colour inside form fields, and the text of the home visit section  
![#0e3a1e](https://img.shields.io/badge/-%230e3a1e-0e3a1e?style=flat-square) text everywhere outside the home visit section, the frame and 4px gaps between tiles, button rims, borders, price row rules and the FAQ plus marks  
![#b8ec80](https://img.shields.io/badge/-%23b8ec80-b8ec80?style=flat-square) light green tiles (conditions stage, team and FAQ headings), hover fill on buttons, the wash across each first-visit card, photo-disc fills, the top of the page background and the rings on the home visit section  
![#f2f8e8](https://img.shields.io/badge/-%23f2f8e8-f2f8e8?style=flat-square) pale tiles (opening, price list, stories, team cards, FAQ rows, form), the navigation bar, form fields and the lower page background  
![#23c45f](https://img.shields.io/badge/-%2323c45f-23c45f?style=flat-square) the fill of the label pill in the main buttons and the arrow on their dark caps  
![#157a3d](https://img.shields.io/badge/-%23157a3d-157a3d?style=flat-square) step numerals, the Day labels in the insole stages and the background of the home visit section

**Roboto Serif**: headings, the opening statement, prices and card titles at weight 400, condensed to 62% width; uppercase for section headings, italic for the logo and footer wordmark. **Asta Sans**: body text at 400, small labels at 500, buttons and form labels at 600 (Google Fonts). Every section is a set of rounded 12px tiles separated by 4px gaps of deep green, all inside one green frame, so the page reads like a tiled board. Tiles alternate pale, lime and light green. Most sections split 4/8, 5/7 or 7/5. Photos are round discs in the opening, first visit, stories and home visit, and masked portraits in the team. Section headings are uppercase condensed serif; the opening statement is sentence case.

## Questions

**Does the call-back form send anything?**  
No. The script checks for a name and a phone number, answers with a thank-you message and wipes the form, and no data goes anywhere. To make it live, follow the steps in AGENTS.md for Formspree or Netlify Forms. Since the form has a free-text box, add a privacy notice and ask patients not to type sensitive details.

**Will the animations play in all browsers, and with reduced motion enabled?**  
Lacking CSS scroll-driven animations, as older browsers do, or set to reduced motion, the page appears in its finished layout. The conditions stage then keeps only the last photo, for skin, next to every row, and the gait lab holds a plain photo for a little over a screen. Hover still works; in older browsers the opening text still rises.

**Can I get a clinic site like this without editing code?**  
Yes: [8B's AI website builder](https://8b.com/) makes one. In one sentence you say what your clinic does and it designs a site of its own instead. Designing and restyling are free. Pro adds hosted publishing with SSL, plus full HTML export and chat-based editing by AI, at $9 a month billed yearly. Inside Claude or ChatGPT it runs too.

## Is it the right base?

This podiatrist website template suits a clinic that wants a calm, rounded look. It is the light build: identical look and behaviour, no animation library, nothing loaded from a CDN. The page weighs about 39 KB gzipped; the GSAP version needs 84 KB and three extra requests. A [pharmacy](https://8b.com/templates/hale/) needs a different page shape. Booking is the weak spot: each booking button jumps to a call-back form that sends nothing until connected. No code? 8B's builder designs a site from a sentence.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, form, email) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/podiatrist-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 155 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 113+ (it uses color-mix(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 144 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
