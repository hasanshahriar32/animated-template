# Free HTML fashion show website template with scroll animations and no libraries

Fashion show website template: a free HTML file, just the one, for a fashion week or runway event selling passes to the public. Five shows on a held stage, five venues, three passes, a seven day programme and a contact form sit in a black and white look. The scroll motion is plain CSS, so no library loads.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/fashion-show-website-template/)** · **[Use this template](https://github.com/new?template_name=fashion-show-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/fashion-show-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/kade-week/)**

<a href="https://8bsite.github.io/fashion-show-website-template/"><img src="previews/desktop.png" alt="Fashion show website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/fashion-show-website-template/"><img src="previews/phone.png" alt="Fashion show website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/fashion-show-website-template/"><img src="previews/scroll.gif" alt="Fashion show website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/fashion-show-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/fashion-show-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/fashion-show-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/fashion-show-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my event: name, dates, city, venues with capacities, shows or designers with times, pass types and prices, sale date, ballot or access rules, organiser, address, contacts>. Replace first the invented names, dates, prices and stock photos. Keep the section ids, the data-8b attributes the script reads, and the five shows, six street tiles and four graduate cards unless you also change their scroll ranges. Ask me for any missing fact and never invent prices, dates, venues, designers or contacts.
```

Vibe coding this fashion show website template with Codex, Claude Code or Cursor (Grok Build) goes smoothest once the agent has the real facts: dates, venues and capacities, designers, pass prices, sale date and ballot rules. Have it swap the invented details and the stock photos first. A label that only sells clothes needs [a shop-led page](https://8b.com/templates/outre/) more than a programme.

No agent? Click **[Use this template](https://github.com/new?template_name=fashion-show-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: logo with a turning orb, five anchor links, a Get a pass button and a Menu button on phones. The orb turns in a nine second loop; after about 120px of scroll the bar becomes a white pill docked at the bottom, and a script hides it while you scroll down.
- **Kade Week**: white first sheet with the giant wordmark, strands and a cycling photo slot, then a black wall of nine looks. On load the title words, strands and date rise in and the photo slot opens; on scroll the sheet shrinks into a tilted card and lifts away while the wall's three columns drift into place.
- **Five shows to walk into**: five shows come down a held stage one after another, each with its name, time, place and note. Pinned for about four screens: each look arrives small and far from high to one side, grows to full size at the centre while its name and note slide in, then drops past the viewer, and the last show stays.
- **Four rules the week keeps**: four rules replace each other letter by letter on a held black stage. The manifesto holds the view for two and a half screens or so: the script splits each rule into letters, and the old rule's letters rise away in a wave as the next rule rises in.
- **Five rooms on the water**: five huge venue names that turn from pale to ink as they cross the middle, with a photo and details. Each venue name turns from pale grey to black as it crosses the middle, while its photo opens from a slit and its details fade in.
- **Take a seat, or stand**: three pass cards: day, week and student, each with price, included items and a buy button. Each pass card arrives as a slightly large square-cornered sheet and settles into its rounded shape, one after another.
- **The street is the second runway**: a full-bleed street photo with the heading closes into the centre of a six-photo grid. Pinned for about 1.3 screens: the full-bleed photo closes into the centre tile while six street photos slide in from the edges they sit against.
- **Seven days on the quay**: seven days listed in hairline rows with what happens and where. Each day row slides in from the left as it nears the screen.
- **Four first collections**: four graduate cards that arrive level and step down into a staircase. Four graduate cards start level in one row and step down one after another into a staircase.
- **Before you come**: six questions and answers in native details elements. Each question row slides in from the left; hover draws an underline and opening a question turns its plus.
- **Write to the week**: a white card with a message form and contact details over a wide night photo. The wide night photo pans slowly sideways behind the card while the form stays still.
- **Footer**: closing line and pass button, a programme letter form, link columns, the large wordmark and the legal line. The four footer columns enter from the left in sequence, one behind the other.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page ground, first sheet, pass cards, contact card, text on black grounds  
![#0b0b0c](https://img.shields.io/badge/-%230b0b0c-0b0b0c?style=flat-square) text, buttons, and the black grounds of the wall, rules, street, graduates, contact and footer  
![#f0f0f1](https://img.shields.io/badge/-%23f0f0f1-f0f0f1?style=flat-square) grey grounds of the shows and passes sections, the menu button fill, photo placeholders  
![#66666b](https://img.shields.io/badge/-%2366666b-66666b?style=flat-square) small notes such as the pass lines, and the form and contact labels on light grounds  
![#1a1a1c](https://img.shields.io/badge/-%231a1a1c-1a1a1c?style=flat-square) dark graduate cards, street tiles, footer rule  
![#a4a4a9](https://img.shields.io/badge/-%23a4a4a9-a4a4a9?style=flat-square) secondary text on black grounds, such as the rules heading and the wall paragraph  
![#d4d4d8](https://img.shields.io/badge/-%23d4d4d8-d4d4d8?style=flat-square) hairlines, field borders, and venue names at rest while the scroll motion runs  
![#5b3cff](https://img.shields.io/badge/-%235b3cff-5b3cff?style=flat-square) the violet half of the turning orb mark and the keyboard focus ring on light grounds  
![#ff6a3d](https://img.shields.io/badge/-%23ff6a3d-ff6a3d?style=flat-square) the orange half of the orb mark and the Free entry badge

**Radio Canada Big**: the only family: semibold for the wordmark and headings with tight negative tracking, medium for statements, labels and buttons, regular for body text (Google Fonts). A white sheet carries a giant two-word title across its foot, five strands, a small photo slot that cycles four looks, and the date. A black wall of nine looks follows in three columns, the middle one lower. Sections alternate white, grey and black grounds, with arc-shaped lips below dark sections. Titles are huge and tightly tracked, venue names larger still, the programme runs in hairline rows, buttons are pills and photos have 10px corners, 12px in the graduate cards.

## Questions

**Is this a free fashion show template, and does it load any library?**  
Yes, the MIT license covers this fashion show page, which is one index.html file, and it pulls no script from a CDN: the scroll motion is plain CSS, and one small inline script splits letters, times the card entrances and smooths the wheel. If you want GSAP, ScrollTrigger and Lenis, index.gsap.html, the GSAP build, fetches them from jsDelivr.

**Can people buy passes on it?**  
Not yet. Each pass button jumps to the contact form, which posts to # and sends nothing, and its thank-you message is only in index.gsap.html. Send the buttons to your ticket shop, and let Formspree or Netlify Forms catch the form. A winter light festival in a harbour town is closer to [a festival site with its own night programme](https://8b.com/templates/kaamos/).

**What shows on older browsers, phones and with reduced motion?**  
Firefox 159 or later, Safari 26.2, Edge 138 and Chrome 138 play the scroll animations. In any other browser, with reduced motion, or with scripts off, the finished layout appears: shows, rules and venues sit in normal rows with no held stages. On phones the layout stacks and the wall drops to two columns. The menu opens without JavaScript.

## Is it the right base?

This is the right base when the event is a week of ticketed shows in several buildings and the public buys passes. A business that rents desks and rooms by the month, such as a [shared workspace](https://8b.com/templates/mezzo/), wants another kind of page. Length is the catch: the held stages for the shows, the rules and the street grid stretch the page, and the runway is built for five shows. 8B's builder can design a new site without code.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, form, email, phone, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/fashion-show-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 120 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 89 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
