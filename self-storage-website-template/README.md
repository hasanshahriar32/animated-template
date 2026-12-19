# Free HTML self storage website template with scroll animations and no libraries

A free HTML file for a facility renting lockers, rooms and garages by the week, this self storage website template has four priced unit sizes, a building specification, a four step move-in and a reservation form on grey paper posters with one signal yellow. No JavaScript library drives the scrolling, and AGENTS.md walks Claude Code, Cursor or Codex through edits.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/self-storage-website-template/)** · **[Use this template](https://github.com/new?template_name=self-storage-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/self-storage-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/elbowroom/)**

<a href="https://8bsite.github.io/self-storage-website-template/"><img src="previews/desktop.png" alt="Self storage website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/self-storage-website-template/"><img src="previews/phone.png" alt="Self storage website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/self-storage-website-template/"><img src="previews/scroll.gif" alt="Self storage website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/self-storage-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/self-storage-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/self-storage-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/self-storage-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my storage facility: name, town, unit sizes with area and weekly prices, number of units, access and desk hours, security, insurance terms, notice period, extra services, address, phone, email, company number>. Motion is CSS scroll-driven animation plus the inline motion kit: keep the gate script, the data-8b attributes AGENTS.md lists, the four unit faces and the four move-in sheets; add no library. Never invent prices, terms, insurance limits, reviews or contacts; ask me.
```

A self storage website template that Claude Code, Cursor or Codex will edit needs facts only the operator holds: unit sizes, weekly prices, the unit count, desk hours, insurance terms and the address. The demo invents every one, with a Salford address and a company number. When you vibe code the edit, rename the sizes in the unit faces and in the form's select, and update --len on any display text you reword. As the facility fits one scroll, the routine suits other sites built as one long scroll, like a [one page template](https://8b.com/templates/one-page/) for self storage.

No agent? Click **[Use this template](https://github.com/new?template_name=self-storage-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: top bar of small captions: a brand caption, Self_storage, a pill with three links, Open_24/7 and the district. Once you scroll past 90 px the four captions round the pill slide up and fade out one after another, and they return near the top and at the very bottom.
- **Make room. Keep it all.**: two screens: a paper poster with the headline, an oval word, address, actions and three keep/clear/breathe lines, then a second poster with a justified manifesto. On load the intro rises, the light bars flicker on and the poster is pasted in; on scroll the first poster tips back over its bottom edge while the second swings down from its top edge, and the manifesto lines slide in from alternate sides.
- **Three promises, written into the agreement you sign**: pinned sideways track of three promises with giant pale words, a pill-shaped photo and a corridor photo. The section pins and the three promise panels travel sideways, with each giant word sliding in, each note straightening and the pill photo widening.
- **The room you get back**: an empty room photo with a text column on each side. The empty room photo opens from a narrow slit to full width while the two text columns are pushed outward.
- **Four sizes, one key**: four unit sizes as faces of a block that turns and then opens flat into a row (a column on phones). The section holds still for roughly two and a half screens of scrolling while the four unit faces turn round a block, then open out flat into a row.
- **Kept dry, lit and watched**: a building specification label: six rows of conditions and a corridor photo. The heading and each of the six rows tip up into place with a short stagger, and the corridor photo is revealed from the top down.
- **Moving in takes one morning**: four tilted step sheets that start as one pile and are dealt onto the wall. The wall pins while the four step sheets begin in a slanted heap, then get dealt out one at a time into their places.
- **Behind 612 doors**: five door numbers in ovals, each with a photo and a line about what is kept behind it. Each door number's oval draws itself and each photo is revealed from the top down, with a short stagger.
- **Everything besides the room**: a dark panel with a drum of nine extra services that spins and unrolls into a list over a corridor photo. The section pins while the nine services spin past on a drum and unroll into a flat list, and the dark panel closes to a slit as you leave.
- **Questions people ask at the desk**: six questions as native &lt;details&gt; beside a heading with a phone link. The heading, the line under it and each question tip up into place with a stagger.
- **Come and stand in a unit**: a giant halftone COME BY, then address, phone, email and a reservation form. The dots of the giant Come by lettering grow from faint dust into printed letters while the tilted letters settle into one line.
- **Footer**: footer on the grey ground: a large wordmark over address, hours, four links and the company line.

## Design

![#ebebeb](https://img.shields.io/badge/-%23ebebeb-ebebeb?style=flat-square) page ground, a cool light grey  
![#121212](https://img.shields.io/badge/-%23121212-121212?style=flat-square) text, button and form outlines, the dashed nav pill, the dark extras panel and the dots of the Come by lettering  
![#f8f8f7](https://img.shields.io/badge/-%23f8f8f7-f8f8f7?style=flat-square) poster and sheet paper, the nav pill, form fields and text on the dark panel  
![#565656](https://img.shields.io/badge/-%23565656-565656?style=flat-square) secondary text: the hours note, promise numbers and the line under the unit sizes  
![#848484](https://img.shields.io/badge/-%23848484-848484?style=flat-square) the giant pale words behind the three promises  
![#ffd21a](https://img.shields.io/badge/-%23ffd21a-ffd21a?style=flat-square) the only saturated colour: the main button, price highlights, the manifesto's last word, the specification heading band, the location dot and link hovers  
![#c6c6c6](https://img.shields.io/badge/-%23c6c6c6-c6c6c6?style=flat-square) hairlines between the services on the dark extras panel

**Instrument Sans**: body text, captions, buttons and fields at weights 400 to 600, plus sentence case section headings and the uppercase headline, manifesto lines and service words at weight 500. **TikTok Sans**: unit names, step names, promise ghost words, door numbers and the footer wordmark, heavy 900 weight in condensed capitals. **Playpen Sans**: handwritten notes beside the copy, at 19px (Google Fonts). Paper posters pasted onto a light grey ground carry the page: a first poster on a twelve column grid with address captions, a second poster with a ten line justified manifesto, four unit faces, a specification label with six rows, four tilted step sheets and five door numbers. Section headings are sentence case at medium weight, the headline and manifesto medium capitals; unit names, steps and door numbers are heavy condensed capitals. Handwritten notes sit beside the copy.

## Questions

**Does the Hold it for a week form reserve a unit?**  
No. The form checks that a name and a phone or email are filled in, then a thank-you line appears and nothing is sent. To take real requests, plug in Netlify Forms or Formspree through AGENTS.md, or point the Book a unit button to a booking page you already run. There is no availability map or payment.

**What do I change first for my own facility?**  
Start with the four unit names, areas and weekly prices, the number 612 and the opening and desk hours. Then the address, phone, email, company number, insurance and notice terms. The demo invents them all, so ask the owner and never guess. Operators with their own vans can see [a same-day delivery firm's site](https://8b.com/templates/byfour/).

**Is GSAP involved, and how do older browsers and reduced motion change what shows?**  
No library is used. Effects are CSS animations, mostly scroll-driven, plus a small inline script; the code is 28 KB gzipped against 73 KB for the GSAP build. An older browser still plays the opening's load-in, yet the posters, tracks, block and drum stay plain layouts and the nav captions stay put. Reduced motion switches off the load-in as well.

## Is it the right base?

It suits a facility with a short price list and a form, not a live unit map. The reservation form sends nothing, so a site that needs real time availability or card payment needs a booking system behind it. A business that prices by size, such as a [size-based price board](https://8b.com/templates/two-buckets/) for a car wash, lays its sizes out differently. For a site without code, 8B's AI website builder can design a new one instead.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/self-storage-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 115 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container queries, container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 98 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
