# Free HTML car rental website template with scroll animations and no libraries

Free HTML, one file, for a premium car hire desk that brings cars to the airport, to hotels and to front doors: this car rental website template has a booking form, four car classes, four handover places, rate cards with a self-drive and driver switch and six traveller notes, on near-black pages with one red accent. AGENTS.md comes along.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/car-rental-website-template/)** · **[Use this template](https://github.com/new?template_name=car-rental-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/car-rental-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/velmont/)**

<a href="https://8bsite.github.io/car-rental-website-template/"><img src="previews/desktop.png" alt="Car rental website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/car-rental-website-template/"><img src="previews/phone.png" alt="Car rental website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/car-rental-website-template/"><img src="previews/scroll.gif" alt="Car rental website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/car-rental-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/car-rental-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/car-rental-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/car-rental-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my rental desk: name, city, year founded, car classes, fleet size, delivery places, rates, age rules, deposit, team, hours, how people book>. Replace first the brand name, the Geneva places, the Swiss francs, the staff and the six traveller notes. Keep the section ids, four fleet classes, four handover cards and three rate cards, and set the footer wordmark's --len to the new name's character count. Ask me for missing facts and never invent prices, terms, reviews or contacts.
```

If you vibe code the site with Claude Code, Cursor (Grok Build) or Codex, a car rental website template works quickest once the agent is told what only your desk knows: fleet size, classes, delivery area, rates in your own currency, the deposit, age rules, hours and contact details. In the demo every one of these is made up, as are the six notes and the four staff. A desk that also hires e-bikes to guests can send them to [a separate bike-hire site](https://8b.com/templates/kurbel/) rather than stretch these four classes.

No agent? Click **[Use this template](https://github.com/new?template_name=car-rental-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed bar: wordmark with a three-line mark, Book a car button and a Menu button; full-screen menu with seven links, opening hours and address. The menu is a popover that slides open and staggers its links, and the bar hides on scroll down past 136 px and returns on scroll up.
- **The long way round, in the right car.**: two screens over one night-road photo: headline, intro and a booking form; then a statement with the founding year and three small photos. The road photo settles on load, then closes to a band around its light trail as the first screen leaves, while the statement's words brighten and three photos open from a line.
- **The fleet, by the kind of trip**: four car classes as giant names lit one at a time, each with a photo card that travels past (demo: grand tourers, open tops, electric, all-terrain). Pinned for about 3.4 screens: each class name lights with an outline while its photo card travels across, on alternating sides.
- **Where we hand you the keys**: four handover places as stacked cards with a photo each (demo: arrivals hall, hotel forecourt, driveway, station). Four cards stack under the bar, and each covered card shrinks to 0.94 while its photo dims.
- **Three drives we would take this week**: three suggested drives that take turns in a held centre while nine photos drift past (demo: Lavaux, Great St Bernard, three passes). Pinned for about 2.8 screens: the three drives wipe in and out in turn while nine photos drift at different speeds.
- **The same car, set up for the month you arrive**: winter and summer set-ups of the same car, side by side; a bright edge sweeps across to reveal summer over winter. Pinned for two screens: a white edge sweeps right to left and reveals the summer set-up over the winter one.
- **Already in the car when it arrives**: one tall photo beside six things included in every rental (demo: insurance, vignettes, second driver, night line, charging, child seats). The photo opens from a thin line, the heading brightens word by word and, over each of the six rows, a thin line is drawn.
- **Rates, with all of that included**: three rate cards (a day, a weekend, a week) with a Self-drive and With a driver switch that changes every price. The three cards start fanned over the middle one and spread into their row as the section arrives.
- **The desk that answers at two in the morning**: sticky text panel with a call button beside four staff portraits at staggered heights (demo: four people, languages in each role). Every portrait of the desk team turns from grey and dim into full colour on reaching the middle of the screen.
- **Notes left in the glovebox**: six traveller notes in a row that runs sideways while the section is held, with a red road line drawing along the foot. The six notes run sideways while the section is held and a red line draws along its foot.
- **Before you book**: six questions as native details elements beside a heading and a mail card (demo: age, borders, late flights, deposit, one-way, hourly). Above each question a thin line is drawn across, and when a question is opened its plus sign becomes a cross.
- **Tell us where the trip begins.**: closing heading with two buttons, a pile of seven photos and four contact details (desk phone, e-mail, garage address, hours). Seven photos start scattered and tilted and gather into one pile as the section comes up.
- **Footer**: footer: mark and wordmark with a one-line note, three link columns (Rent, Service, Follow), a huge wordmark, copyright and small links. The wordmark's letters brighten one by one as it rises into view.

## Design

![#070709](https://img.shields.io/badge/-%23070709-070709?style=flat-square) page ground behind every section, and the text on the white pill buttons  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) text, headings, the main pill button, the active rate switch option and the keyboard focus ring  
![#92929a](https://img.shields.io/badge/-%2392929a-92929a?style=flat-square) secondary text, captions, meta lines, footer column titles and the border of the middle rate card  
![#121216](https://img.shields.io/badge/-%23121216-121216?style=flat-square) card, panel and form fills, the secondary button and the rate switch track  
![#2b2b32](https://img.shields.io/badge/-%232b2b32-2b2b32?style=flat-square) hairlines, card borders, field underlines and the big footer wordmark  
![#e5392e](https://img.shields.io/badge/-%23e5392e-e5392e?style=flat-square) the only accent: the live dot, the rate bullets and the road line under the notes

**Golos Text**: the single typeface on the page, a variable font loaded across weights 400 to 700: regular-weight tight headings, 500 card titles and buttons, 650 uppercase class names, 600 tracked labels and footer wordmark (Google Fonts). Near-black pages with white type, cut by hairlines. The first screen puts a large headline beside a form card, then a statement set with an indented first line. Sections alternate between a left heading and a right-hand list or photo grid, with the fleet as huge uppercase names, handover as stacked cards, drives as a centred column among nine photos, and rates as three cards. Corners are 18px on cards and 12px on photos; buttons are pills.

## Questions

**Does this belong with the free car rental website templates, and would it do for a bike hire desk?**  
Yes. The MIT license covers index.html, the lone file, so it costs nothing even in a rental client's project, and no build step comes first. Pictures of the cars are Unsplash images; Golos Text, the typeface, arrives from Google Fonts. For bikes, [a bike hire layout with pick-up stands](https://8b.com/templates/kickstand/) fits better; the fleet classes here are four big names.

**Does the booking form send anything?**  
No. The form in index.html checks its three required fields, then posts back to the page itself: no message leaves the browser and no thank-you line is shown, though index.gsap.html does show one. AGENTS.md walks through connecting Formspree or Netlify Forms; also update the fixed earliest date on the day field.

**Can a hire desk have a site of this kind with no code editing at all?**  
Yes: [8B's AI website builder](https://8b.com/) does that. One sentence about the fleet gets a new site designed in its own style, not this template's. It works inside Claude and ChatGPT. Restyling is free, as is designing. Pro, at $9 a month billed yearly, is for AI edits in chat, publishing with hosting and SSL, and the full HTML export.

## Is it the right base?

This is the right base for a luxury car rental website that brings the car to the customer and wants a dark, photo-led look. Rates, the booking form and the switch are plain markup, but nothing checks availability or takes a payment. If you also run chargers for your electric cars, [a network of rapid chargers](https://8b.com/templates/plugstop/) shows another dark page with one hot accent. For a hire desk with no wish to touch code, the 8B builder is the way in.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, form, phone, email, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/car-rental-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 124 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 107 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
