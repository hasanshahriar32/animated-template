# Free HTML coworking space website template with scroll animations and no libraries

Coworking space website template for a house of desks, rooms and studios, delivered as one free HTML file: five floors, four plans, member quotes, a month of events and a free-day booking form. White with one orange accent and leaf-cut photos, it loads no JavaScript libraries, weighs 28 KB gzipped, and an AI agent can adapt it.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/coworking-space-website-template/)** · **[Use this template](https://github.com/new?template_name=coworking-space-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/coworking-space-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/mezzo/)**

<a href="https://8bsite.github.io/coworking-space-website-template/"><img src="previews/desktop.png" alt="Coworking space website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/coworking-space-website-template/"><img src="previews/phone.png" alt="Coworking space website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/coworking-space-website-template/"><img src="previews/scroll.gif" alt="Coworking space website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/coworking-space-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/coworking-space-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/coworking-space-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/coworking-space-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my coworking space: name, address, floors and rooms, plans with prices, opening hours, member quotes, events, how people book a day>. Replace first the name, prices, address and photos. Keep every id and the data-8b-section, data-8b-motion, data-8b-part, data-8b-items and data-8b-box attributes; set each --len to the new text's length; change the five floors, four plans and four members only with their CSS rules. Ask for missing facts and never invent prices, hours, names, quotes or contacts.
```

If you vibe code your coworking site, this coworking space website template goes to Codex, Cursor (Grok Build) or Claude Code together with the facts only you hold: day prices, floors, capacity, opening hours, the address, member quotes and events. The agent renames the space throughout, sets each --len to the length of the new text, and spares every id plus the data-8b attributes that AGENTS.md lists. Building in React? A Next.js 16 version on Tailwind CSS v4 also ships in the package, as with every [Tailwind CSS v4 template](https://8b.com/templates/tailwind/) here.

No agent? Click **[Use this template](https://github.com/new?template_name=coworking-space-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed pale bar: menu button, four section links, the lowercase wordmark, Book a day button; hides on scroll down; phone menu as a full-screen popover. Once you pass 112 px going down, the bar tucks away, and any move upward reveals it again; on phones the Menu button opens a popover that fills the screen.
- **mezzo ™**: two screens: the giant wordmark with tagline, buttons and a strip of eight leaf photos, then an ink screen with a statement and four facts. On load the wordmark, tagline and buttons rise and eight photo panels rise in turn, then keep swapping their leaf corners and panning; on scroll the head fades, the strip parts in two and the ink second screen opens from a slim leaf between the halves until it fills the screen.
- **rooms**: six rooms on a track: photo, name, text and two badges each (long table, open desks, quiet floor, phone booths, meeting rooms, studios). The section holds still while the six cards travel sideways in one row and the giant word follows more slowly; each photo turns from the mirrored leaf to its own as its card comes in from the right.
- **The higher you climb, the quieter it gets**: five floors from the roof to the ground, each with a giant name that changes weight, a loudness meter, a note and a photo. As each floor crosses the screen its name swells and settles, the four upper names thicken and return to their own weight while the kitchen stays black, its meter fills to that floor's level and its photo rises into place.
- **One key opens the whole house**: one photo beside a heading and a lead, with ten chips of what every membership includes. The photo opens from a narrow strip, the heading and lead rise, and the ten chips arrive two at a time from opposite sides.
- **Come once, or move in**: four plans as a rising stair of cards: day pass, ten days, resident desk, studio, each with price, text, inclusions and a button. The four plan cards start level and rise one after another to their stair heights as the section scrolls in.
- **Who you’ll be sitting next to**: four member quotes as cards that pile up under a sticky heading, each with a portrait, a quote, a name and a role. Each member card arrives turned five degrees and off to one side, alternating, and straightens as it lands on the pile.
- **What’s on in November**: a month of events as a list with dates, titles, notes and an entry badge, beside a heading, a lead and a photo. The heading and lead rise, the photo opens from a narrow strip and the five events arrive two at a time from opposite sides.
- **Out the door in Ancoats**: one large sentence about the walk out of the door with four small photos inside it, then the address and a directions link. Each of the four photos grows into its gap in the sentence from a sliver on the left as its line crosses the screen.
- **questions**: a thin giant heading and six questions as native details elements. The six questions arrive two at a time from opposite sides, and the plus turns into a minus with a corner change when one opens.
- **Your first day is on us**: dark panel with the free-day offer, address, hours, phone, email and a booking form (name, email, day, what you do). The dark panel arrives as a tall narrow leaf in the middle of the screen and widens to full width while its big corner shrinks.
- **Footer**: pale footer: address, email and phone, the house links, social links, a monthly letter form, a large wordmark and the copyright line. The full-width wordmark rises into place.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page ground, and text on the ink panels  
![#1d1e22](https://img.shields.io/badge/-%231d1e22-1d1e22?style=flat-square) text, the ink second screen, the visit panel, the studio plan card and the wipe that crosses a button when the pointer rests on it  
![#5a6271](https://img.shields.io/badge/-%235a6271-5a6271?style=flat-square) secondary text, captions and the thin giant headings  
![#eef0f6](https://img.shields.io/badge/-%23eef0f6-eef0f6?style=flat-square) the nav bar, plan and member cards, feature chips and the footer band  
![#d3d9e4](https://img.shields.io/badge/-%23d3d9e4-d3d9e4?style=flat-square) hairlines between floors, events and questions, badge outlines and the empty part of the floor meters  
![#ff5c39](https://img.shields.io/badge/-%23ff5c39-ff5c39?style=flat-square) the one accent: main buttons, the filled part of the floor meters and the sweep on the white buttons of the form and the studio plan  
![#a9b1bf](https://img.shields.io/badge/-%23a9b1bf-a9b1bf?style=flat-square) secondary text on the ink grounds: the four facts, the visit lead and detail labels, the studio plan's small print

**Reddit Sans**: the only family, a variable face loaded for weights 200 to 900: the wordmark at 900, two giant headings at 200, section headings at 500, body at 400, uppercase labels at 600, and floor names that move across the whole range (Google Fonts). White page with giant lowercase type: the wordmark and two thin one-word headings, rooms and questions. Photos and panels are cut as leaves, two opposite corners rounded and mirrored on neighbours; buttons, cards and chips carry a smaller leaf. Sections alternate a photo beside text, hairline-ruled lists for floors and events, a four-card stair of plans, a sticky pile of member cards and an ink panel for the visit form. The footer is a pale band.

## Questions

**Can a serviced office, maker space or studio building use this coworking website template?**  
Yes, when the venue has floors or rooms, tiered plans and a community: serviced offices, maker spaces and studio buildings all fit. Replace the six rooms, five floors and four plans with your own. A building that is mostly classes and open studios is better served by [an arts centre page](https://8b.com/templates/common-room/).

**Does it load GSAP or other scripts, and what shows in an older browser?**  
No JavaScript libraries load: index.html is 28 KB gzipped, where the GSAP build is 70 KB with libraries, plus three more requests. Scroll animation is for Chrome or Edge 138 on up, Firefox 159 on up, and Safari 26.2. In other browsers, or with reduced motion or scripts off, floors, plans and members show laid out, rooms as a grid.

**Do the booking form and the events list work as shipped?**  
Not yet. The free-day form and the footer letter form submit to nowhere, and index.html answers with no thank-you line, though index.gsap.html has one. Formspree or Netlify Forms can be connected, as AGENTS.md describes. The month of events is a dated list, not ticketing; a venue that sells tickets needs [an event-led site](https://8b.com/templates/ondo/).

## Is it the right base?

Pick this for a venue organised by floors or rooms, with tiered plans, a member community and an events list: a coworking space, serviced offices or a studio building. A software team selling a service needs a [dark, product-led page with a demo and plans](https://8b.com/templates/quietpage/) instead. Booking is the weak spot: each Book a day button scrolls to the visit form, and that form submits nothing until a service is connected, while no part of the page checks which desks are free.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, map, phone, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/coworking-space-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 101 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 113+ (it uses color-mix(), container query units, cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 86 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
