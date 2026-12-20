# Free HTML EV charging website template with scroll animations and no libraries

This EV charging website template gives a charge point operator a free HTML page with four hub types, a four-step charge, three tariffs, a host-a-site pitch, driver quotes and a town finder. Dark bento modules share one orange accent, no JavaScript library is used, and AGENTS.md guides an AI agent through the changes.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/ev-charging-website-template/)** · **[Use this template](https://github.com/new?template_name=ev-charging-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/ev-charging-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/plugstop/)**

<a href="https://8bsite.github.io/ev-charging-website-template/"><img src="previews/desktop.png" alt="EV charging website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/ev-charging-website-template/"><img src="previews/phone.png" alt="EV charging website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/ev-charging-website-template/"><img src="previews/scroll.gif" alt="EV charging website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/ev-charging-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/ev-charging-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/ev-charging-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/ev-charging-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my charging business: name, towns served, hub types with bay counts, power and connectors, tariffs per kWh and fees, host terms, help line, how drivers find a hub>. Replace first the brand name, the tariffs, the five free-now hubs, the town rows, the four driver quotes and the contacts. Keep every id and the data-8b-section, data-8b-motion and data-8b-part attributes. Ask me for missing facts and never invent prices, availability, reviews or contacts.
```

An agent (Claude Code, Codex, or Cursor with Grok Build) finishes this EV charging website template sooner when the operator supplies the facts no one else holds: tariffs, bay counts, power, connectors, towns, host terms and the help line. The demo makes up each tariff, bay count and contact, and the four drivers too. A Next.js version of the page also ships in the package, for teams that want a [React landing page](https://8b.com/templates/react-landing-page/) with Tailwind CSS v4 already configured.

No agent? Click **[Use this template](https://github.com/new?template_name=ev-charging-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: wordmark with a charging underline, section links, a Find a hub button and a Menu button on small screens. The wordmark's underline fills with orange as you read down the page, and the bar hides itself while you scroll down the page and reappears as soon as you scroll back up.
- **Fast charging where you already stop.**: a held first screen with the headline, a hub finder strip, two facts and a new-hub card, then an accent screen with a statement and company line. On load the headline rises and the rest fades in while the photo drifts and the new-hub card's bar charges in loops; held for about one screen of scrolling, the headline's dash then widens until orange floods the screen and the statement's words darken one by one.
- **Four kinds of hub**: four hub types as photo tiles in a bento, plus an accent tile with a bay matrix. On wide screens the five tiles start spread apart and dock into the tight bento as the block crosses the screen, then the bay dots light in a scattered order; on phones the tiles enter one after another, from the left and the right in turn.
- **A charge in four moves**: a charge in four moves with a charge bar that fills as the steps light up. The charge bar fills as the four steps cross the screen, and each step turns from dim to full, its number to orange, when the bar reaches it.
- **A day on the network**: a day on the network: a timetable of six hours beside a matrix of 240 bay dots, a free-now list and a fault note. Scrolling runs a day: each hour takes the orange in turn while the 240-dot matrix lights the share of bays in use at that hour.
- **One price per kWh**: three tariff rows: pay as you go, Plus and Fleet, with price per kWh, monthly fee and how to pay. Each tariff row slides in sideways from its own side and docks flush, under a heading that rises.
- **Host a hub**: a car park photo cut into slats beside a pitch for hosts: three points and a survey button. The car park photo is copied into six vertical slats (four on phones) that start at different heights and slide into one picture by the time it sits halfway up the screen.
- **Drivers on the stop**: four driver quotes switched by photo tabs, with a rating tile. The photo tabs rise in from below, and choosing a tab switches the quote with CSS only.
- **Open in 38 towns across the North, with four more by spring.**: four rows of town names set in giant type and a postcode finder. Four rows of town names become single lines that cross the screen in opposite directions and rest centred through the middle of the pass.
- **Questions**: six questions in native details elements beside a help line note. Each of the six questions rises in from below on arrival, and when one opens the plus in its box turns into a minus.
- **Plug in.**: a giant outline heading that fills with the accent, a message form and four contact modules. The giant heading starts as an orange outline and fills with orange from left to right as it rises, while the form and the four contact modules dock in.
- **Footer**: photo ground with the wordmark, a newsletter field, two link columns and the legal line.

## Design

![#161719](https://img.shields.io/badge/-%23161719-161719?style=flat-square) the page ground, the dark text on every orange surface, the secondary buttons and the Most chosen badge  
![#212225](https://img.shields.io/badge/-%23212225-212225?style=flat-square) module panels: hubs, steps, tariff rows, questions, forms, the nav bar and the footer tiles  
![#2c2c2f](https://img.shields.io/badge/-%232c2c2f-2c2c2f?style=flat-square) raised fields inside modules: inputs, badges, the charge meter track, the hub badges, the FAQ plus boxes and the dark button fill on hover  
![#e3dbd8](https://img.shields.io/badge/-%23e3dbd8-e3dbd8?style=flat-square) main text and headings on the dark grounds, and the opening's dash  
![#fa6e43](https://img.shields.io/badge/-%23fa6e43-fa6e43?style=flat-square) the one accent: accent words, primary buttons, the wordmark, lit dots, the charge bar, the Plus tariff and the flooded opening screen  
![#a19fa8](https://img.shields.io/badge/-%23a19fa8-a19fa8?style=flat-square) secondary text, captions, placeholders and field labels  
![#4a4a52](https://img.shields.io/badge/-%234a4a52-4a4a52?style=flat-square) unlit dots, hairlines, the rules between rows and the resting outline of fields on hover

**National Park**: the display voice at weight 500 with tight tracking: headings, the wordmark, statements, prices, the giant town names and the contact heading. **Mozilla Text**: body copy, labels and controls at weights 400 and 500: paragraphs, buttons, form fields and small captions (Google Fonts). Everything is a dark module docked into a bento grid with a 4px gutter and 8px corners. The opening is a held photo screen with a hub finder strip and a card, then a full orange screen with one statement. Hubs, steps, tariffs and contacts are bento blocks, the town names are four rows of giant type, and the footer wordmark fills a photo tile. The wordmark is split by a long dash.

## Questions

**Is this EV charger website free, and can a fleet or car club use it?**  
Yes. The MIT license makes it free, and nothing needs building. A depot or car club swaps the hub types and tariffs; a maker of two-wheelers can compare [an electric moped page with its own look](https://8b.com/templates/arco/). index.html is 101 KB with no libraries; index.gsap.html is 95 KB and loads three from jsDelivr.

**Where do the town finder, contact and newsletter forms send their messages?**  
Nowhere yet. The three forms in index.html have no handler: a submit passes the browser's required-field check, reloads the page with your entries in the address bar and delivers nothing, and a thank-you line exists only in index.gsap.html. AGENTS.md has the steps for Formspree or Netlify Forms, or you can drop the forms and keep the phone and email links.

**Is there a way to get a charging network site like this without touching code?**  
Yes. [8B's AI website builder](https://8b.com/) Feed it a single sentence and out comes a different site, never this template. Designing and restyling are free. 8B also works from within Claude and ChatGPT, and Pro costs $9 a month billed yearly for AI edits in chat, SSL hosting when publishing, and full HTML export.

## Is it the right base?

It is the right base for a network that sells charging by the kWh across many towns, or a host with several car parks. A single charger on one forecourt needs less than an EV charging station website with a town finder and three tariffs. A garage or [a workshop for older cars](https://8b.com/templates/brightwork/) needs different sections. The weak spot is the forms: in index.html none sends anything. An owner who does not write code can build with 8B's builder instead.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, form, phone, email) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/ev-charging-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 101 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 95 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
