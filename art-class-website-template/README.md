# Free HTML art class website template with scroll animations and no libraries

Art class website template: a single free HTML page for an evening school where adults learn drawing and calligraphy. Five courses with fees, a class evening in four steps, student sheets, tutors and a kit sit on cream paper under a yellow highlighter. It uses no JavaScript libraries, weighs 26 KB gzipped, and comes with AGENTS.md for coding agents.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/art-class-website-template/)** · **[Use this template](https://github.com/new?template_name=art-class-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/art-class-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/ductus/)**

<a href="https://8bsite.github.io/art-class-website-template/"><img src="previews/desktop.png" alt="Art class website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/art-class-website-template/"><img src="previews/phone.png" alt="Art class website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/art-class-website-template/"><img src="previews/scroll.gif" alt="Art class website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/art-class-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/art-class-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/art-class-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/art-class-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my school: what it teaches, courses with weeks, days, times and fees, term dates, tutors, what the kit holds, address, phone, email, hours, how people book a taster>. Replace first the name, courses, fees, tutors, student quotes and contacts. Keep the ids and the data-8b attributes AGENTS.md lists, and update each --md-at when words before a highlight change. Ask me for missing facts; never invent fees, dates, quotes, bios or contacts.
```

Tell the agent what only your school knows: the courses, weeks, days, fees, term dates, tutors, address and office hours. The demo fabricates each of these, and the tutors' portraits are stock photos of real people. When you vibe code the site, this art class website template, used from Claude Code or Cursor (Grok Build), is a good base if you add [design prompts for websites](https://8b.com/templates/prompts/) for any parts you build yourself. Leave alone the ids and data-8b attributes that AGENTS.md lists.

No agent? Click **[Use this template](https://github.com/new?template_name=art-class-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: paper bar: wordmark with a handwritten note, five section links, Book a taster button; hides on scroll down; phone menu as a full-screen sheet. The bar is clear at the very top, turns to solid paper after 40px of scroll, hides on the way down past 180px and returns on the way up.
- **Every stroke has an order**: first screen with a two-line headline, intro, taster button and handwritten notes round a small framed photo that opens to full screen; then a dark statement screen. The headline lines rise on load and the first screen scales almost four times toward its small photo while the photo opens to full screen and darkens, then the dark statement appears.
- **our method**: one large paragraph about the school's teaching idea, with three highlighted phrases and a link to the evening section. Each word of the paragraph darkens from pencil to ink in reading order, and each of the three highlights wipes in when the ink reaches its phrase.
- **Five ways to start**: five courses as a list: course name, weeks, day, time and fee, a short description, a reserve link and a photo. The five course texts pass the reading line beside one pinned print, and each next photo wipes over the last along a slanted edge while the course before it dims.
- **An evening at the table**: four numbered steps of a class evening, each a framed photo with a step chip and one sentence. Each of the four step photos grows into its mount as it arrives while the picture inside eases back.
- **A year at the table**: a year in four large words (Strokes, Letters, Words, Pages), each with a hairline and a term line. Each of the year's four words closes in from alternating sides and swells from light to heavy on its way to the centre of the viewport, and its hairline stretches with it.
- **Week one, week ten**: three students, each with a week-one and a week-ten sheet side by side, a name, course and quote. Each week-ten sheet starts lying over week one, turned a few degrees, and slides into its place as the pair reaches the reading line.
- **Tutors at your elbow**: three tutors in a staggered grid: portrait, name, specialty note and a short bio. The three portraits grow into their mounts on arrival, and the highlight on the heading wipes in.
- **The kit comes with the course**: the kit that comes with every course: a photo with six items around it, each with a name and a note. The six item notes start gathered and turned over the photo and spread to their places while the photo grows to full size.
- **Questions from the door**: six questions and answers as native details elements beside a sticky heading. The highlight on the heading wipes in, and the plus of a question turns to a minus when it opens.
- **Sit at the table**: dark card with coloured ink bands behind a heading, a lead line and a taster button, and a row of four contact details. Nine coloured bands radiate from behind the heading, growing from stubs to full length and fanning a few degrees into place as the card rises.
- **Footer**: ink footer: wordmark with a one-line description, three link lists, copyright with the Design: 8B credit and a handwritten line.

## Design

![#fbf5ec](https://img.shields.io/badge/-%23fbf5ec-fbf5ec?style=flat-square) cream paper ground of the page, the nav bar and the first screen, and the text colour on ink surfaces  
![#1f1d1a](https://img.shields.io/badge/-%231f1d1a-1f1d1a?style=flat-square) ink: text, the grid lines, the dark second screen, the contact card, the footer and the button fill on hover  
![#f3ec74](https://img.shields.io/badge/-%23f3ec74-f3ec74?style=flat-square) highlighter behind marked words, and the fill of the buttons and the menu button  
![#b8321e](https://img.shields.io/badge/-%23b8321e-b8321e?style=flat-square) red pen: most handwritten labels (one first-screen note, course tags, the class times, term labels, tutor specialties, week-ten captions, contact labels), the ringed method label, focus rings and two contact bands  
![#635d55](https://img.shields.io/badge/-%23635d55-635d55?style=flat-square) pencil: course meta lines, the note beside the wordmark and the kit notes  
![#3049b4](https://img.shields.io/badge/-%233049b4-3049b4?style=flat-square) blue, used only for two of the nine ink bands behind the contact heading  
![#2d8c58](https://img.shields.io/badge/-%232d8c58-2d8c58?style=flat-square) green, used only for two of the nine ink bands behind the contact heading  
![#d89b2b](https://img.shields.io/badge/-%23d89b2b-d89b2b?style=flat-square) amber, used only for three of the nine ink bands behind the contact heading  
![#fffdf8](https://img.shields.io/badge/-%23fffdf8-fffdf8?style=flat-square) the white mount that frames each photo, and the step chips laid on the evening photos

**Kalnia**: display serif for headings, course names and student quotes at weights 300 to 400, and for the year's four words, which swell to weight 600. **Miranda Sans**: humanist sans for body text at 17px regular, 14px semibold meta lines, buttons at 15px semibold and navigation links. **Playwrite US Trad**: joined school-copybook script at 15px for margin notes, ringed labels, captions and contact labels (Google Fonts). Cream paper with a faint 56px square grid on the first screen, courses, kit, phone menu and footer. Every content photo sits in a white mount with a hairline edge, like a print. Compositions change by section: a centred method paragraph, courses in two columns, four step photos, four huge year words, paired student sheets, tutor cards at staggered heights, a kit photo with three notes on each side, and a dark contact card.

## Questions

**Does the school pay for it, and does the page pull in any JavaScript libraries?**  
It costs nothing: the MIT license covers it. The page pulls in no JavaScript libraries and no CDN script. Motion comes from CSS and one small inline script, 26 KB gzipped. Its GSAP twin, index.gsap.html, shows the same course pages at 73 KB gzipped with four library files. The Google fonts and Unsplash photos are still fetched from other servers.

**Can I use it for pottery, printmaking or music classes?**  
Yes, for any small school with weekly terms and a few tutors. Rename the courses, rewrite the kit notes and swap the photos. A ceramics school may prefer [a layout built around clay](https://8b.com/templates/fettle/), which suits that craft more closely.

**Does it have a booking form?**  
No. Every Book a taster and Reserve a place link goes to the contact card, whose button opens an email with the subject Taster evening. Nothing is sent or stored, so point the buttons at your own booking tool. A centre with events and open studios may want [a page built around a public programme](https://8b.com/templates/common-room/) instead.

## Is it the right base?

Choose this when a school sells terms of weekly classes and wants to show tutors, the kit and student progress. A lone teacher selling one to one lessons is better served by [a page made for private lessons](https://8b.com/templates/tandem/). The weak spot is booking: nothing is bookable here, every button lands on a contact card that opens an email, and courses, student rows and kit items are built for five, three and six.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, email, phone, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/art-class-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 94 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.4 from jsDelivr, 83 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
