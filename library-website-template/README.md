# Free HTML library website template with scroll animations and no libraries

Library website template for a city library with branches, a shelf of lendable objects, bookable rooms, events and a contact form, delivered as one free HTML file. It uses light grey, near-black ink and one red signal, and animates with CSS scroll effects, with no JavaScript libraries. Claude Code, Codex and Cursor (Grok Build) can use the bundled AGENTS.md.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/library-website-template/)** · **[Use this template](https://github.com/new?template_name=library-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/library-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/alder-city/)**

<a href="https://8bsite.github.io/library-website-template/"><img src="previews/desktop.png" alt="Library website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/library-website-template/"><img src="previews/phone.png" alt="Library website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/library-website-template/"><img src="previews/scroll.gif" alt="Library website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/library-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/library-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/library-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/library-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my library: name, city, branches with addresses and hours, what we lend besides books, rooms and booking rules, events this week, how people join, kinds of help, contacts>. Replace first the demo name, the nine-branch table, the objects, the events and the staff picks. Keep the section ids, the data-8b-section, data-8b-motion, data-8b-items and data-8b-box attributes and each giant word's --len. Ask me for missing facts and never invent hours, loan rules, event dates, policies or contacts.
```

If you vibe code your site with this library website template, Claude Code, Codex or Cursor (Grok Build) will find it easy to work in: the page is plain HTML and CSS plus one inline script, with no framework and nothing fetched from a CDN, roughly 32 KB gzipped. Hand the agent the facts only your library holds: branch addresses, opening hours, loan periods, room rules, event dates and card terms. Add a [prompt for website design](https://8b.com/templates/prompts/) if you want a redesign.

No agent? Click **[Use this template](https://github.com/new?template_name=library-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: wordmark and a status line on the left, three links and a Menu button; a full-screen menu with nine links. The navigation bar slips out of sight once you scroll down 480px and comes back as you scroll up; after a short scroll its links slide away, leaving the wordmark and the Menu button on light tiles.
- **We keep books, quiet rooms and expert help free for anyone who walks in.**: two screens: heading, intro and a featured event, then a giant wordmark that crosses over into a photo and a statement. On load the title rises and the text and photo settle in; as you scroll, the first screen is held and recedes while the giant wordmark swells and slides left, and then a second screen climbs across the first and opens its photo from a band.
- **Rooms for every kind of quiet, and one for noise.**: five rooms as a staggered photo collage with a name and a one-line fact each. Each room photo starts small, tilted and pulled towards the middle of the collage, then glides out to its own place as it scrolls in.
- **Borrow more than books.**: twelve lendable objects as tiles in three staggered columns, with a sticky text column. The outer columns of tiles rise and the middle column sinks until each settles into its staggered place, while the text column stays put.
- **This week: three good reasons to come in after work.**: three events as large rows: a title, a description, two photos and a big date with facts. Each event photo develops once as it arrives, going from a grey, slightly enlarged state to full colour, while the heading's grey bar draws.
- **A card is free for anyone who lives, works or studies in the city.**: dark photo ground with a giant word and three numbered steps to a library card. On desktop and tablet the section is held for about two screens while the three cards fly up one by one onto a tilted stack, then lay out into a row; on phones each card is dealt in as it arrives.
- **Four kinds of help from people who love a hard question.**: dark section with a giant word and four kinds of help beside a sticky photo that changes. As each kind of help reaches the middle of the screen its dotted rule fills red, and the sticky frame beside the list wipes up to the picture for that item.
- **Nine branches, one card. Return anything anywhere.**: table of nine branches with a note on each and weekday, Saturday and Sunday hours. Only the heading's grey bar draws; the table stays still.
- **Six books chosen by the people who shelve them.**: six staff book picks on a shelf that slides sideways while the section is held. The section is held while the six cards travel sideways, each arriving from the right edge lifted or lowered and tilted, and settling level as it comes fully into view.
- **Questions we hear at the desk every day.**: seven questions as native details elements, with a reading band that follows the middle of the screen. The question nearest the middle of the screen is in full ink with a red rule beside it, and the others fade to 30% opacity.
- **Come in, or ask us from home.**: address, hours, phone and email beside a question form for a librarian. The atrium photo develops once as it arrives and the heading's bar draws.
- **Footer**: dark footer with a short note, links, social links, a newsletter field, legal links and a giant closing line. The giant closing line slides in from the right and comes into focus as it scrolls into view.

## Design

![#e1e1e1](https://img.shields.io/badge/-%23e1e1e1-e1e1e1?style=flat-square) page ground, the second screen of the opening, the branch and rooms sections  
![#191919](https://img.shields.io/badge/-%23191919-191919?style=flat-square) text on light grounds, dark grounds (menu, membership, help list, footer), the second button style  
![#eeeeee](https://img.shields.io/badge/-%23eeeeee-eeeeee?style=flat-square) raised tiles, the first button style, the events and staff picks grounds, light text on dark grounds  
![#dd312e](https://img.shields.io/badge/-%23dd312e-dd312e?style=flat-square) the one signal colour: dots, button arrows, focus rings, filling rules, the large event dates, the footer link arrows  
![#5e5e5e](https://img.shields.io/badge/-%235e5e5e-5e5e5e?style=flat-square) secondary text and labels on light grounds, the form field rule, the reading mark on dark grounds  
![#a3a3a3](https://img.shields.io/badge/-%23a3a3a3-a3a3a3?style=flat-square) secondary text on dark grounds: menu note, help intro, footer text, the dotted rule  
![#b8261f](https://img.shields.io/badge/-%23b8261f-b8261f?style=flat-square) small red text on light grounds: the third address line, card kinds, staff names, the form status line  
![#9c9c9c](https://img.shields.io/badge/-%239c9c9c-9c9c9c?style=flat-square) the grey bar under key phrases, hairlines between event rows, table rows and questions

**Reddit Sans**: the only typeface, weights 300 to 600 loaded: regular weight with tight tracking for headings and body, medium weight in 12px uppercase tracked labels, buttons and badges, and the giant uppercase words (Google Fonts). A 12 column grid (four columns below 760px) with a 20px column gap and a side gutter of 20 to 44px holds every section. Photos hang at different heights: a five-room collage, three columns of object tiles that start staggered, event rows with one big and one small photo. Hairline-ruled rows carry the branch table and the questions. Raised tiles and buttons have 5px corners, photos 2px, and the page has one shadow, under the three card steps.

## Questions

**Can a school, university or archive library use it?**  
Yes. The rooms, the lending shelf, the events and the branch table suit a campus library, an archive or a community centre; swap the demo city details. A museum with halls and ticketed shows may prefer [a collections-led layout](https://8b.com/templates/wrenfield/). It is one MIT-licensed HTML file.

**Does it load GSAP or any script from a CDN?**  
No. index.html weighs about 32 KB gzipped, with one inline script and no library. Only the GSAP version, index.gsap.html, pulls three libraries from jsDelivr, about 75 KB gzipped together. Scrolling the rooms, shelf and cards animates from Safari 26.2, Firefox 159, Chrome 138 or Edge 138 on; older browsers and reduced motion get the library's finished layout.

**Where do the contact and newsletter forms send messages?**  
Nowhere. Neither form in index.html has a handler: after the browser checks the required fields the page simply reloads without any confirmation line, and only index.gsap.html displays a thank-you or error message. To connect Formspree or your helpdesk follow the steps in AGENTS.md, or remove both forms and keep the email link.

## Is it the right base?

It suits a library that wants to look calm and exact, with rooms, lending and events to show. A catalogue search, a patron login or hundreds of pages need your library system behind them; the page has none. For an evening school that teaches drawing and lettering, [a course-led layout](https://8b.com/templates/ductus/) fits better. The thin spot is the branch table: on a phone its text shrinks to about 12px. To skip code entirely, describe your library in a sentence and 8B builds the site.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/library-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 129 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 105 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
