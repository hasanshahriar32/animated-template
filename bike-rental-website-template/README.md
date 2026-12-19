# Free HTML bike rental website template with scroll animations and no libraries

Bike rental website template: a free HTML file built for an e-bike or bike hire business with several pick-up stands, guided rides and prices by the hour, day and week. Near black and pale grey with one acid-lime accent, tight sans type and double rules that draw across the page. The scroll movement is plain CSS, no libraries.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/bike-rental-website-template/)** · **[Use this template](https://github.com/new?template_name=bike-rental-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/bike-rental-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/kickstand/)**

<a href="https://8bsite.github.io/bike-rental-website-template/"><img src="previews/desktop.png" alt="Bike rental website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/bike-rental-website-template/"><img src="previews/phone.png" alt="Bike rental website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/bike-rental-website-template/"><img src="previews/scroll.gif" alt="Bike rental website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/bike-rental-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/bike-rental-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/bike-rental-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/bike-rental-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my hire business: name, town, bikes and prices, stands with addresses and hours, routes, hire terms, deposit, excess, phone, email, legal name>. Keep four bike articles; if the number of stands changes, edit the letters A to E by hand too. Motion is CSS scroll-driven animation plus the inline kit: keep the gate script, the data-8b-motion attributes and the classes AGENTS.md lists; add no animation library. Never invent prices, hours, addresses, reviews or contacts; ask me.
```

Vibe coding runs smoothest when the agent gets what only the shop knows: bike specs and prices, stand addresses and hours, route distances, deposit, excess and hire terms. The demo makes these up, along with the Sheffield places, rider quotes and Saturday dates. Change the bike articles with the bike options and price rows, and the stand rows with the collect-from options; edit the letters A to E by hand. For Claude Code, Cursor or Codex, this bike rental website template needs only those facts.

No agent? Click **[Use this template](https://github.com/new?template_name=bike-rental-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: round starburst logo, eight links in two columns and a menu button that opens a full-screen overlay. Smooth wheel scrolling runs page-wide on a mouse or trackpad; the bar slides out of view as you scroll down and returns as you scroll up.
- **Sheffield climbs seven hills. You just pedal.**: dark first screen: a three-line h1 stepping in like stairs, a lead, four facts, a booking button and a street photo. On load the three heading lines step in like stairs, the street photo levels from a slanted upper edge, and the lead, facts and buttons rise in.
- **Four bikes, one push**: held stage that steps through four bikes: the next photo wipes in from the right while the name tabs and text change. The stage holds for about two and a third screens of scrolling: each next bike's photo wipes in from the right, the text swaps, and a marker slides along a strip of bike names that the script builds.
- **Five stands, one line**: dark band with a night photo and a line of letters A to E over it, then five stand rows. Each stand row rises into place as it enters; the line of letters over the night photo stays still.
- **Four rides from the stands**: four ride panels that slide sideways past a held stage while a lime line fills and a disc rolls along it. The stage holds for as many pixels as the row overflows: the four ride panels slide sideways while a lime line fills and a round marker rolls along it.
- **Three steps to a ride**: dark band with three numbered booking steps joined by a filling lime line. A lime line fills across the three steps (down them on a phone) as they scroll into view, and each step comes up from dim with its number sliding in from the left.
- **In every basket**: photo and a list of six things included with every hire. The photo and the six kit items rise in as they enter.
- **Saturday rides**: dark band: a group-ride photo opens from a slit while the two words of the heading part, then a date list and a join button. The group photo opens from a central slit to full width while the two words of the heading part toward the edges.
- **Prices**: price table of four bikes by hour, half day, day and week, and a monthly pass card. The price table and the monthly pass card rise in once.
- **Riders**: three rider quotes that ride in from alternate sides into one ruled column. Rider quotes, all three, come sliding in from left and right in turn as the list scrolls into view.
- **Questions**: five questions and answers (native details). Each question rises in; opening one turns its plus sign 45 degrees into a cross.
- **Book a bike**: address, phone, e-mail and hours beside a booking form, over a night photo with a scattered stand line. The night photo settles from slightly enlarged and shifted, and eight marks (a dash, a bar, a dot and the letters A to E) fly into line with a spin.
- **Footer**: dark footer with brand, three link columns and two legal lines.

## Design

![#e1e3e2](https://img.shields.io/badge/-%23e1e3e2-e1e3e2?style=flat-square) page ground and navigation bar; text and square marks on the dark bands and in the menu overlay  
![#0d0f0f](https://img.shields.io/badge/-%230d0f0f-0d0f0f?style=flat-square) text, filled buttons and rules; ground of the first screen, stands, rides, footer and menu overlay  
![#d4ff1e](https://img.shields.io/badge/-%23d4ff1e-d4ff1e?style=flat-square) the only accent: last heading line of the first screen, button hover fill, round discs, progress lines, stand codes, the reviews band and the monthly pass card  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) button labels, text on the hire and rides bands, photo captions  
![#555c5e](https://img.shields.io/badge/-%23555c5e-555c5e?style=flat-square) small labels, bike kinds, spec terms, route facts, kit text, table heads, form labels and FAQ answers  
![#27333a](https://img.shields.io/badge/-%2327333a-27333a?style=flat-square) ground of the hire band, the multiply tint over night and band photos, and the placeholder behind photos  
![#a9b1b3](https://img.shields.io/badge/-%23a9b1b3-a9b1b3?style=flat-square) grey text and rules on dark: the four first-screen facts, stand descriptions, ride dates, hire track, footer heads and legal line

**Stack Sans Headline**: the first-screen heading, section headings, bike, stand, route and step names, quotes and FAQ questions; one weight (400) with tight negative tracking. **Stack Sans Text**: body text, small uppercase labels, buttons and price figures; weights 400 and 500 (Google Fonts). The first screen is a 12-column grid: the three-line heading, lead, four facts, a button and a link on the left, a tall street photo on the right. Nine sections then open with a double rule, a small square mark with a lime plus and a short note. Bikes, stands, kit and prices sit in ruled rows and two-column splits, and the routes become one wide row of panels. On phones the splits stack to one column.

## Questions

**Can a bike hire shop get a site without touching code?**  
Not from this file; working with it takes an AI coding agent or a developer. For no code, give [8B's AI website builder](https://8b.com/) a line about your shop and it returns a new site in its own design. Designing is free. On Pro ($9 a month billed yearly) you also get AI edits, HTML export and publishing with hosting.

**Does the booking form send anything?**  
No. Name, email and date are required; once they are filled in, the page shows a thank-you line, disables the button and sends nothing. For real bookings, connect Formspree or Netlify Forms using the AGENTS.md steps, or send the Book buttons to your own booking page, and reword the promise to confirm within the hour. Anyone on Next.js can start from a [Tailwind template](https://8b.com/templates/tailwind/) copy of this page, one React component per section, in the repo's nextjs folder.

**Is GSAP, Lenis or any other library needed for the bike stage?**  
No. A short inline script supports the CSS scroll-driven animations, so riders load the same page at 25 KB gzipped against 70 KB, about a third of the code. Keep the data-8b-motion attributes, the gate script and four bike articles, because the CSS times each bike's wipe by its position. Route panels can be added or removed.

## Is it the right base?

Of all the bike rental website templates, this is the lighter build: identical look and scroll behaviour, minus the animation library and any script pulled from a CDN. In our measurement the one file weighs about 25 KB of code once gzipped; the GSAP version comes to about 70 KB plus three extra requests. A shop renting out tents and boots fits the [tent and boot hire](https://8b.com/templates/kitfell/) template better, and a bike shop website template that sells bikes needs a cart.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/bike-rental-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 111 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 113+ (it uses color-mix(), container query units, cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 91 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
