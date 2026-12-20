# Free HTML taxi website template with scroll animations and no libraries

Taxi website template for a taxi firm or airport transfer service that quotes fixed fares, free as a single HTML page. A fare table, arrivals meeting points, three cars, drivers, regional trips and a booking form sit in red and white with a checker motif. No JavaScript library is used; an AI agent can adapt the file.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/taxi-website-template/)** · **[Use this template](https://github.com/new?template_name=taxi-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/taxi-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/landside/)**

<a href="https://8bsite.github.io/taxi-website-template/"><img src="previews/desktop.png" alt="Taxi website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/taxi-website-template/"><img src="previews/phone.png" alt="Taxi website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/taxi-website-template/"><img src="previews/scroll.gif" alt="Taxi website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/taxi-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/taxi-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/taxi-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/taxi-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my taxi or transfer firm: city, airports served, fixed fares by pickup area and car, meeting points per terminal, cars and seats, hours, drivers, accounts, booking method>. Replace first the name, the eight fare rows and the surcharge, the meeting points, then phone, text, email and depot address. Keep the ids and data-8b attributes AGENTS.md lists, three cars and four regional trips. Ask me for missing facts and never invent fares, accreditation, reviews or contacts.
```

If you vibe code the site, hand the agent the things only your firm can say: fares, surcharges, waiting rules, terminals, fleet, accreditation. Claude Code, Codex, Cursor and Grok Build can all work from this taxi website template. In the demo you will find each of those invented, and the reviews and driver quotes with them. Keep the three cars and the four regional trips, which the scroll motion is built around. A firm that mostly sells tours will fit [a tour operator layout](https://8b.com/templates/bora/) better.

No agent? Click **[Use this template](https://github.com/new?template_name=taxi-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: red strip with the tagline and phone, brand and five links; a Menu button opens a full-screen red menu on phones.
- **Taxis and Airport Transfers Timed to Your Flight**: headline over a taxi photo with a lead and two buttons, then "Met at Every Stage of the Trip" and four numbered steps. When the page loads the heading rises, the photo opens left to right and the red squares pop in; scrolling then turns a tide of red squares white up the held photo, and the four step markers grow as they pass.
- **Fixed Fares, Quoted Before You Fly**: fixed fare table by pickup area and car type, with three notes and a link to ask for another fare. The heading, lead and eight table rows rise into place and the three red markers grow as they enter the screen.
- **Look for the Red Square**: full-screen arrivals photo with a red name board that grows into the red ground of the meeting points. The arrivals photo is held while a red name board grows until it fills the screen, then the heading and five meeting points rise in over it.
- **Three Cars, One Standard**: three cars pulling in one after another on a held horizontal track, each with its figures. The section holds the screen for about two screens of scroll while three cars slide in from the right along one track and the names and figures of cars two and three step into place.
- **First Flight Out, Last Flight In**: early and late flights: a tarmac photo with three timed promises. The tarmac photo is uncovered behind a staircase edge and the heading, lead and three promises rise into place.
- **Drivers Who Know the Back Way**: grid of nine tiles that starts shuffled and slides into order: four portraits, four quotes and a standard tile. From 900px wide the grid is held for under two screens of scroll while eight tiles slide one by one into the empty cell; below that width the tiles of the two-column grid slide in as it scrolls past.
- **Accounts for Offices, Hotels and Venues**: business accounts: a hotel photo with four points and an Open an account button. The hotel photo is uncovered behind a staircase edge and the heading, lead and four points rise into place.
- **Beyond the Airport**: four day-trip destinations with a held photo frame that changes with each one. The photo frame is held while the list scrolls, and each later photo is uncovered behind a staircase edge as its destination climbs the screen.
- **Said on the Way Home**: six rider reviews in a row that drifts left without end. The six review cards drift left on a 64 second loop, pausing under the pointer, with focus inside and off screen.
- **Before You Book**: six questions and answers (native details). The six questions start offset to the right by one to four grid cells and glide into one straight column as the list scrolls up.
- **Book a Car**: call, text and email lines beside a booking form with nine fields. The heading, lead and three contact lines rise into place as they enter the screen.
- **Footer**: red checker band, brand and tagline, three link columns with depot address, and the copyright. The squares of the checker band grow from their lower-left corners in a wave from left to right as the footer arrives.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page ground, text on the red and dark grounds, form field fill, the second button in the first screen  
![#141414](https://img.shields.io/badge/-%23141414-141414?style=flat-square) text, the hours section ground, the button fill on hover, the ground behind photos while they load  
![#d8260f](https://img.shields.io/badge/-%23d8260f-d8260f?style=flat-square) the only saturated colour: phone strip, primary buttons, square markers, meeting-point ground, the driver standard tile, footer checker band, focus outline and link underlines  
![#f0f0f0](https://img.shields.io/badge/-%23f0f0f0-f0f0f0?style=flat-square) accounts section ground, review cards, the booking form panel, driver quote tiles  
![#666666](https://img.shields.io/badge/-%23666666-666666?style=flat-square) secondary text, table sub-heads, captions and small notes on light grounds  
![#a3a3a3](https://img.shields.io/badge/-%23a3a3a3-a3a3a3?style=flat-square) secondary text on the dark hours section

**Stack Sans Notch**: display face at light weights (340 to 420): section headings, item titles, fare and figure numbers, menu links. **Stack Sans Text**: body copy at 17px regular, the uppercase 13px labels, buttons, the wordmark and the name on the board at weights 400 to 600 (Google Fonts). A red strip with the phone sits above the white navigation bar. Most sections split a narrow heading column from a wider one for content. Red squares mark steps and notes, white notches cut the first photo's edge, and hairlines divide table rows, steps and questions. The ground changes from white to a full red meeting-point screen, a near-black hours section and a grey accounts section. A two-row red checker band opens the footer. Corners are square.

## Questions

**Is it free for a cab website, and does it need libraries?**  
Yes. The MIT license covers one index.html, which has no JavaScript library and pulls in no CDN script. This file is 28 KB gzipped; the GSAP build kept as index.gsap.html is 71 KB. The fonts are Google's and the photos are Unsplash's. For parcels, [a courier layout](https://8b.com/templates/byfour/) suits better.

**Where does the booking form send its details?**  
Nowhere yet. The nine-field form posts to #, and the thank-you line stays hidden in index.html; only index.gsap.html shows it. To receive ride requests, link it to Formspree or Netlify Forms (AGENTS.md has the steps) or to your dispatch system.

**Is there a way to get a taxi site like this without touching code?**  
Yes. [8B's AI website builder](https://8b.com/) turns a one-line description of your cab firm into a different site from this template. Designing a site or restyling it costs nothing. It works inside Claude as well as ChatGPT. Pro, $9 a month billed yearly, pays for a full HTML export and for publishing with hosting and SSL, plus AI edits in chat.

## Is it the right base?

This is the right base for a firm that sells fixed fares by pickup area and wants a calm, strong red look. A company that rents out self-drive cars needs a [hire-car firm](https://8b.com/templates/velmont/) layout instead. The weak spot is dispatch: there is no live booking, tracking or payment, only a form that sends nothing yet. Anyone who would rather not edit code can turn to the 8B builder, covered in the questions below.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/taxi-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 105 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 113+ (it uses color-mix(), container query units, cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 90 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
