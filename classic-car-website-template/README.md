# Free HTML classic car website template with scroll animations and no libraries

Classic car website template: one free HTML page that lets an AI agent build a restoration workshop's site, with four numbered stages, three finished cars, three repair paths, a photo book and an assessment form. Pale grey and near black with one signal red, in condensed serif capitals, and no JavaScript libraries: 27 KB gzipped.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/classic-car-website-template/)** · **[Use this template](https://github.com/new?template_name=classic-car-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/classic-car-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/brightwork/)**

<a href="https://8bsite.github.io/classic-car-website-template/"><img src="previews/desktop.png" alt="Classic car website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/classic-car-website-template/"><img src="previews/phone.png" alt="Classic car website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/classic-car-website-template/"><img src="previews/scroll.gif" alt="Classic car website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/classic-car-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/classic-car-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/classic-car-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/classic-car-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my restoration workshop: name, marques and years, stages, finished cars, team, how long each path takes, address, hours, how owners book an assessment>. Replace the brand name first and set the wordmark's --len to its character count, then the cars, durations, staff and contacts. Keep the ids, the data-8b-section, data-8b-motion, data-8b-items and data-8b-box attributes, one --mq-shift per marques row and the twelve-photo build book grid. Ask me for missing facts; never invent prices, hours, addresses, reviews or contacts.
```

A classic car website template for Claude Code goes quickest if you hand the agent the true facts before anything else: the marques, the years, the durations, the staff, the address and the hours. When you vibe code the site, ask it to recalculate the wordmark's --len whenever the name changes, and to leave the data-8b-items lists and the data-8b-box attributes alone. The motion is plain [CSS scroll animation](https://8b.com/templates/css-scroll-animations/) in style blocks, so there is no library to update.

No agent? Click **[Use this template](https://github.com/new?template_name=classic-car-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: top bar: wordmark, five section links, Menu button on phones; hides on scroll down and returns on scroll up. The top bar slips away on the way down and reappears on the way up, and its pale ground arrives with the first scroll.
- **We are Brightwork**: two screens: the wordmark over a held frame of a paint strip, then a dark statement with a link to the stages. On load the photo frame opens and the wordmark rises; on scroll the wordmark drains to outline, the glossy paint comes off in seven red-edged bands to show the rusted grille, and the dark statement fills in.
- **Four stages, in order**: four numbered stages held on one screen, each with a photo, name, text and four-item list (strip and survey, metal, paint, build). Pinned for about three screens of scroll: the four steps stand in one place while each name drains out, the next photo slides up and the next name fills behind a red band.
- **Recently home**: three finished cars on a dark ground: name held in the middle, three photos drifting past (demo: Jaguar E-Type, Alfa Romeo Giulia, Porsche 356 Speedster). Each car's name holds in the middle while its three photos pass at different speeds and gain colour from grey; the name fills from outline to white.
- **Not every car needs a restoration**: three repair paths as big words with text, time and photo (Preserve, Repair, Restore). The heading fills with ink, the paragraphs rise once, and each photo is uncovered by six horizontal bands.
- **Four trades under one roof**: four tradespeople as rows with name, trade, line and portrait on a dark ground (demo: metal, paint, trim, engines). Whichever team row is passing the centre of the screen opens its portrait from a narrow slit to the full frame and fills its name; rows above and below close back.
- **Every car leaves with its book**: a photo wall of twelve pictures that pulls back from one full-screen photo to the whole sheet. Pinned for about a screen and a half of scroll: one photo fills the screen, then the sheet pulls back to show all twelve.
- **Five hundred miles before the keys**: wide road photo, heading about a road test and a customer quote with a second photo. The wide road photo is uncovered by bands once, the heading fills with ink and the paragraph and quote rise.
- **Cars we know by heart**: four rows of marque names with years on a red ground (demo: Jaguar, Alfa Romeo, Porsche, MG groups). The four rows start pushed left and right by different amounts and slide into one aligned block while each fills from outline to white.
- **Questions owners ask**: five questions and answers (native details) beside a sticky heading. The heading fills with ink and each question rises once; the plus mark turns on open with a CSS transition.
- **Bring her in**: heading over a workshop photo, contact details and an assessment request form (phone, address, hours, email are placeholders). The two heading lines start as one line over a thin slit of the photo, then part to their places while the photo opens to full height.
- **Footer**: footer: five links, a short company note, a button, back-to-top link and copyright with the Design: 8B credit.

## Design

![#f1f2f1](https://img.shields.io/badge/-%23f1f2f1-f1f2f1?style=flat-square) page ground, the light bands and text on the dark grounds  
![#1b1a18](https://img.shields.io/badge/-%231b1a18-1b1a18?style=flat-square) text on the light bands, the dark sections, primary buttons and the ink of the display words  
![#d3201b](https://img.shields.io/badge/-%23d3201b-d3201b?style=flat-square) the only saturated colour: leading band of the ink effect, step numbers, button hover fills, the marques ground and the red edges of the paint strip  
![#5e5c58](https://img.shields.io/badge/-%235e5c58-5e5c58?style=flat-square) intro paragraphs, durations and captions on the light bands  
![#aaa79f](https://img.shields.io/badge/-%23aaa79f-aaa79f?style=flat-square) secondary text, labels and field borders on the dark grounds  
![#2c2a27](https://img.shields.io/badge/-%232c2a27-2c2a27?style=flat-square) form fields, hairlines on the dark grounds and the ground behind the held photo frame  
![#d4d5d3](https://img.shields.io/badge/-%23d4d5d3-d4d5d3?style=flat-square) hairlines and dividers on the light bands, and the ground behind the build book photos

**Roboto Serif**: every heading, name, step number and statement in capitals, condensed to 56% width at optical size 144, weight 300 for the largest words and 400 for names. **Stack Sans Text**: body copy and lede at weight 400, and captions, labels, buttons and links in small tracked capitals at weight 500 (Google Fonts). Full-width bands share one side gutter of 16px to 56px and alternate pale grey and near black, with one red panel for the marques. Each heading sits beside a short intro column; lists run as ruled rows with a photo at the end. Four stages stand pinned on one screen, three cars hold their names while photos pass, and a twelve-photo sheet pulls back from one frame. Every heading and name is a condensed capital.

## Questions

**Can a body shop or general garage use it?**  
A body or paint shop can, after swapping the marques, cars and stages for its own services. The page sells long jobs with an assessment first, so a garage that sells servicing and same-day repairs is better served by a [general repair garage](https://8b.com/templates/open-hood/) template.

**Does the workshop page need a script library, and what does an old browser show?**  
No JavaScript libraries are loaded; the page weighs 27 KB gzipped, the GSAP build 72 KB. Scroll animation works from Firefox 159 on, in Edge 138 and Chrome 138, and in Safari 26.2. Visitors with older browsers, reduced motion or no JavaScript get the finished layout: the glossy grille photo up front, the four stages as plain screens.

**Does the assessment form send anything?**  
No. Submitting posts to # and reloads the page, with no thank-you line; the thank-you text sits in a data-sent attribute, but only the GSAP build shows it. AGENTS.md walks through hooking up Formspree or Netlify Forms; the fields name, email, phone, car, path and message should stay in place.

## Is it the right base?

This template suits a workshop that sells a long job in stages, where owners want proof and a schedule. A go kart or track day business needs a different page, such as a [go kart track](https://8b.com/templates/chicane/) site, and a dealer needs stock listings, which this page lacks. Booking is the weakest part: nothing leaves the assessment form until a form service is connected. A workshop owner who does not code can tell the 8B builder about the business and get a site that way instead.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/classic-car-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 103 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 87 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
