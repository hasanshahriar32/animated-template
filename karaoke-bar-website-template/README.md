# Free HTML karaoke bar website template with scroll animations and no libraries

Karaoke bar website template: one free HTML page meant for a venue with private rooms, a main stage and a drinks menu. It has a full-width wordmark, four priced rooms, a ranked songbook, party packages and a booking form, in white, black and one red. No JavaScript library is loaded, and AGENTS.md guides an AI agent's edits.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/karaoke-bar-website-template/)** · **[Use this template](https://github.com/new?template_name=karaoke-bar-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/karaoke-bar-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/key-change/)**

<a href="https://8bsite.github.io/karaoke-bar-website-template/"><img src="previews/desktop.png" alt="Karaoke bar website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/karaoke-bar-website-template/"><img src="previews/phone.png" alt="Karaoke bar website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/karaoke-bar-website-template/"><img src="previews/scroll.gif" alt="Karaoke bar website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/karaoke-bar-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/karaoke-bar-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/karaoke-bar-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/karaoke-bar-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my karaoke venue: name, address, opening hours, rooms with sizes and hourly prices, weekly programme, drinks and food with prices, party packages, song count, how guests book>. Replace first the name in the first screen and the footer, setting --len to its character count, then rooms, programme, songbook, prices and reviews. Keep the data-8b attributes the scripts read. Ask me for missing facts; never invent prices, hours, licences, reviews or contacts.
```

If you want a [vibe coding website workflow](https://8b.com/templates/vibe-coding/) for a venue, this karaoke bar website template, which Claude Code and Cursor (Grok Build) can work from directly, is ready for it: download index.html and AGENTS.md, then hand the agent what only the bar owner knows, such as room sizes, prices, hours, party rates and booking method. The demo says eight private rooms but shows four, so fix that count. Set --len to the new name's length in the first screen and the footer.

No agent? Click **[Use this template](https://github.com/new?template_name=karaoke-bar-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed top bar: wordmark, six section links, Book a room button; hides on scroll down; full-screen phone menu.
- **Key Change**: two screens: full-width wordmark, a fact line, three photos, tonight line, tagline and buttons; then a held lyric screen with a singer photo and a progress rail. On load the wordmark rises and three photos fill like level meters that keep moving; on scroll the white ground dims to black, then a held lyric screen is sung word by word from white to red while a rail fills.
- **Rooms for two to thirty**: four private rooms as wide photo cards with name, size and price per hour (demo: Booth, Velvet, Neon, Ballroom). Each room card arrives tilted and dark, then straightens as its photo goes from grey to colour; section headings take their colour word by word as they cross the screen.
- **How a night climbs**: held staircase of four stages of the night, each with a big word, a time, a line and a photo (demo: Warm-up, Duets, The big ballad, Key change). Pinned for about 2.3 screens of scroll: four steps grow up from the bottom, each word turning red and then black, and each small photo opens like a meter.
- **The main stage**: dark section: a sticky tall photo beside a heading, a paragraph and the week's seven nights with times. The tall photo fills from its bottom edge like a level meter when it arrives, rising, dipping once and then filling.
- **What Leeds is singing**: red section: the year's top eight songs as a ranked list with artist, a Key change badge on four and play counts; a selection bar walks down the list. A white selection bar slides down the ranked rows and lifts the row that last crossed the middle of the screen.
- **A bar that takes requests**: drinks and food menu as a list of six items with prices beside two sticky photos and a note. Both photos rise from their bottom edge once as they arrive.
- **Any song, in your key**: dark held staff of seven lines (Up three to Down three) with a lyric that steps up one line at a time as you scroll. Pinned for about 1.5 screens: the lyric climbs a seven-line staff one line at a time, each label lighting red, and turns red at the top.
- **Parties that end in a duet**: red section: three party packages as white cards at stepped heights, each with a photo, a price per head, three inclusions and a link (demo: Birthdays, Hen and stag, Office parties). Each card photo rises from its bottom edge once as it arrives.
- **Heard through the walls**: five large quotes with name and occasion; each comes into focus as it crosses the reading line. Each review quote grows from grey to black at its full size while it crosses the reading line, then recedes.
- **Before you warm up**: six questions and answers as native details elements beside a heading, on a light grey ground.
- **Book a room**: booking form with three photo columns above it and the address, hours, phone and email beside it. Three photo columns bounce through different levels and settle full as the form arrives.
- **Footer**: dark footer: giant wordmark, newsletter signup, links, address, phone, email, hours, copyright and social links.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page ground, the lightest text on black and red grounds, the header once scrolled while motion runs, the menu overlay, form fields, party cards and the songbook's selection bar  
![#0b0b0b](https://img.shields.io/badge/-%230b0b0b-0b0b0b?style=flat-square) text, the lyric screen, main stage, key and footer grounds, the Menu button, button hover fill and form borders  
![#ec0000](https://img.shields.io/badge/-%23ec0000-ec0000?style=flat-square) the only saturated colour: wordmark, the main button, songbook and party grounds, sung words, party prices and the question plus signs  
![#8a8a8a](https://img.shields.io/badge/-%238a8a8a-8a8a8a?style=flat-square) unsung heading words, secondary text and times on black, staff labels and hairlines between menu items  
![#5a5a5a](https://img.shields.io/badge/-%235a5a5a-5a5a5a?style=flat-square) secondary text on white and light grey, review names, form notes, rules on black and the stage photo's ground  
![#efefef](https://img.shields.io/badge/-%23efefef-efefef?style=flat-square) the questions ground and the empty ground behind photos

**Bricolage Grotesque**: the loud voice at weight 800, condensed to 75% width and set in capitals: wordmark, headings, room, night, song and cocktail names, party names, questions and the lyric. **Radio Canada Big**: text voice at weights 400 to 600: body copy, labels, times, prices, buttons, links, form fields and the review quotes (Google Fonts). A four-column grid carries the section heads: a heading over two or three columns, a lead paragraph in the rest. Grounds alternate white, black and red, so the page reads like a set list. A full-width wordmark opens it and closes it. Rooms are wide photo cards under a dark scrim, the songbook is ruled rows, the menu is a price list beside sticky photos, and every corner is square.

## Questions

**Is this karaoke bar website template free, and does it use GSAP?**  
Free, yes: the MIT license covers it. The main index.html loads no JavaScript libraries and comes to about 25 KB gzipped, while the GSAP version with its four scripts, shipped as index.gsap.html, takes 73 KB. That saves four requests. Fonts and photos still load from Google and Unsplash.

**Does the booking form send anything?**  
No. In index.html the booking form and the footer sign-up have action set to #, so they send nothing and show no thank-you or error line; those come from the scripts of index.gsap.html. Connect Formspree, Netlify Forms or your booking system before launch.

**What do older browsers, reduced motion and phones show?**  
Chrome and Edge 138 run the scroll motion, as does Safari 26.2; Firefox needs 159 or later. On anything older, with reduced motion or JavaScript off, the rooms, songbook and party cards show the finished layout, and the nav bar stays transparent. Questions, hover fills and Menu and Close buttons work; without JavaScript a menu link leaves the overlay open.

## Is it the right base?

Choose this when the business sells rooms, nights and a drinks list, and wants heavy capitals, one red and a booking form. A shop that sells products, such as a [chocolate maker with boxes to order](https://8b.com/templates/merle-cacao/), needs a different layout. The weak spot is the forms: they send nothing until you connect a service, and in index.html they show no thank-you line. If you would rather not touch code, 8B's builder turns one sentence about your bar into a new site.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/karaoke-bar-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 98 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.4 from jsDelivr, 86 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
