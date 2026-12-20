# Free HTML tutor website template with scroll animations and no libraries

Tutor website template for a one-to-one tutoring service in a single free HTML file: four tutors, a matching board that narrows twenty-three tutors to one, a sample note home, family quotes, four price cards and a call-back form. Black and white with soft rounded photos; it ships with no JavaScript library, and an AI agent gets its orders from AGENTS.md.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/tutor-website-template/)** · **[Use this template](https://github.com/new?template_name=tutor-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/tutor-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/tandem/)**

<a href="https://8bsite.github.io/tutor-website-template/"><img src="previews/desktop.png" alt="Tutor website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/tutor-website-template/"><img src="previews/phone.png" alt="Tutor website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/tutor-website-template/"><img src="previews/scroll.gif" alt="Tutor website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/tutor-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/tutor-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/tutor-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/tutor-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my tutoring business: subjects and levels, tutors and how many, how I match them, lesson length, prices, where I teach, how families get in touch>. Replace first the tutors, the quotes, the sample note, the prices, the address and the contacts. Keep the section ids and the data-8b attributes the scripts read, and change a price card's level and ages in both its faces. Ask me for missing facts; never invent prices, results, DBS wording, reviews or contacts.
```

When you vibe code a tutoring site, this tutor website template works quickest with Codex, Cursor (Grok Build) or Claude Code if you supply what only your business knows: the tutors and their backgrounds, prices, places left, coverage, DBS wording and contacts. The demo has invented every one, plus the family quotes and the sample note. Setting up [a Codex website project](https://8b.com/templates/for-codex/) takes one file, AGENTS.md. Do not rename the section ids; the scripts also read data-8b-motion, plus data-8b-section and data-8b-items on the markup.

No agent? Click **[Use this template](https://github.com/new?template_name=tutor-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: side card on wide screens, fixed bar on phones: mark, name, one-line tag, six section links, social and contact icons, Book a free call button. On phones the top bar leaves the screen as you move down the page and returns when you move back up, and its menu button opens a native popover panel.
- **One student, one tutor, side by side all year.**: first screen with contact pills, headline, lead, two actions and a row of eight photos; second screen of two portraits, a promise and three facts. On load the first screen drops and rises into place, the two discs of the mark orbit and the photo row scrolls sideways in a loop; then the dark second screen holds for half a screen while the white ground closes in to a rounded card and the two portraits slide together into one stadium shape.
- **Tutors who stay for the whole year**: heading and note, four tutor portraits with name and subject on a caption, one line of background each. On wide screens the right column starts far lower and climbs until both columns stand level, while on phones the portraits arrive alternately from the left and right with a slight tilt.
- **How we find the one tutor**: four numbered steps beside a sticky board where twenty-three tutor discs narrow to one chosen pair. As the four steps scroll past, twenty discs shrink to dots and three darken with initials, then the chosen tutor's disc leaves the grid and joins the student's disc in the slot below, and both names appear.
- **What happens in fifty-five minutes**: heading with a button, a photo and a five-step list of what happens in one lesson. The photo opens from a tighter rounded frame and the five lesson parts rise one after another when the block enters the screen.
- **Confidence is built, not found.**: dark photo card with a two-line statement and two paragraphs. The photo shows a small rounded window pushed in close, which opens to the whole card as it scrolls, while the statement's two lines of heading enter from opposite edges.
- **A note home after every lesson**: heading and text beside a sample lesson note with four rows and a signature. The four rows of the sample note turn down one after another from their top edge, and the signature rises last.
- **What families say after a year**: three family quotes, each with a square portrait, name and place. The three quote cards rise one after another and each portrait opens from a tighter frame when the list enters the screen.
- **Lessons and prices**: four level cards with ages, description, subject badges, price and a Book a call button. Each price card climbs showing a dark back with its level and ages set large, and turns face up as it crosses the screen.
- **Questions parents ask first**: heading with a short text and an Email us button beside five questions as native details. The five questions rise one after another when the list enters the screen.
- **Tell us about your child**: call-back form on a card in a tray, with the mark above it. The form card rises out of its tray while the two discs of the mark above it draw together.
- **Footer**: large email and phone links, two link columns, company line and copyright. The two link columns rise one after another when they enter the screen.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page and card ground, focused fields, text on dark surfaces  
![#0a0a0c](https://img.shields.io/badge/-%230a0a0c-0a0a0c?style=flat-square) text, the identity card, the dark second screen, primary buttons, the chosen tutor's disc  
![#f4f4f5](https://img.shields.io/badge/-%23f4f4f5-f4f4f5?style=flat-square) trays that hold white cards, price cards, badges, pills and icon buttons  
![#52525b](https://img.shields.io/badge/-%2352525b-52525b?style=flat-square) secondary text, notes, captions and field labels on light grounds  
![#e4e4e7](https://img.shields.io/badge/-%23e4e4e7-e4e4e7?style=flat-square) hairlines, borders, dotted rules and the grey tutor discs once they shrink  
![#2a2a2e](https://img.shields.io/badge/-%232a2a2e-2a2a2e?style=flat-square) raised fills on the dark card: icon tiles, hovered menu links, the button's top edge, the student's disc  
![#a1a1aa](https://img.shields.io/badge/-%23a1a1aa-a1a1aa?style=flat-square) secondary text on dark surfaces, the second disc of the mark, tutor discs before they shrink  
![#22c55e](https://img.shields.io/badge/-%2322c55e-22c55e?style=flat-square) the status dot beside the places left, the only saturated colour  
![#fafafa](https://img.shields.io/badge/-%23fafafa-fafafa?style=flat-square) the bands between sections and the ground of form fields

**Matangi**: the only typeface: headings at weight 650 with tight negative tracking, item titles at 600, body text at 500, loaded from Google Fonts (Google Fonts). From 1024px wide, a dark identity card sticks in a 296px column at the left, with a blurred photo strip, six section links and a booking button; the sections beside it share one column, 840px at most, divided by hairlines. On phones the card becomes a fixed bar whose menu opens a full screen panel. Photos, trays, cards and fields share large rounded corners, and grey trays hold white cards.

## Questions

**Where do requests from the call-back form end up?**  
Nowhere yet. The browser confirms only that name and email are filled in; the form then posts to #contact and nothing is sent or shown. Just the GSAP build gives families a thank-you line. Requests arrive once Formspree or Netlify Forms is connected, as AGENTS.md explains; otherwise drop the call-back form altogether and rely on the email link.

**Can I use it for a language or music teacher?**  
Yes, for one-to-one lessons in any subject: change the subject badges, the four price cards and the sample note home. For classes taught to groups, [a group language course page](https://8b.com/templates/saylo/) is the closer starting point.

**Can a tutor get a website like this without touching code?**  
Yes. Once you say in a sentence what your lessons are, [8B's AI website builder](https://8b.com/) answers with a new site whose look has nothing in common with this template. The builder works inside Claude and ChatGPT. Designing and restyling cost nothing, but AI edits in chat, HTML export and SSL hosting belong to Pro, $9 a month billed yearly.

## Is it the right base?

Choose it for a service that pairs each student with one named tutor and sells weekly lessons over a year. If you teach lettering or calligraphy classes and want a craft look, the [hand-painted signs and calligraphy](https://8b.com/templates/pellow/) page suits you better. The call-back form is its one gap, because families' requests go nowhere until you wire in a form service. Prefer no code at all? 8B's builder turns one sentence into a site whose design is its own.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, social, email, phone, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/tutor-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 115 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 94 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
