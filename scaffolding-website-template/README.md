# Free HTML scaffolding website template with scroll animations and no libraries

Scaffolding website template packed into one free HTML file, written for a scaffolding contractor, with no JavaScript libraries. You get six service tiles, a five stage process from survey to strike, a weekly inspection tag and a survey form. Grey bento tiles and black panels share one signal yellow. AGENTS.md covers GitHub Copilot, Cursor (Grok Build), Codex and Claude Code.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/scaffolding-website-template/)** · **[Use this template](https://github.com/new?template_name=scaffolding-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/scaffolding-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/baylift/)**

<a href="https://8bsite.github.io/scaffolding-website-template/"><img src="previews/desktop.png" alt="Scaffolding website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/scaffolding-website-template/"><img src="previews/phone.png" alt="Scaffolding website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/scaffolding-website-template/"><img src="previews/scroll.gif" alt="Scaffolding website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/scaffolding-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/scaffolding-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/scaffolding-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/scaffolding-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my scaffolding firm: name, yard address, areas covered, years trading, services, how a job runs, recent jobs, inspections, crews, real clients and reviews, hours, how to ask for a survey>. Replace first the brand name, yard details, clients and reviews. Keep the section ids, the data-8b attributes AGENTS.md lists, five stages and three review cards, and set the footer wordmark's --len to the new name's letter count. Ask me for missing facts; never invent accreditations, clients or contacts.
```

If you vibe code the site, this scaffolding website template, driven from Cursor (Grok Build), Codex or Claude Code, works quickest once the agent has what only your firm knows: the yard address, opening hours, years trading, accreditations and genuine clients. In the demo all of these are made up, down to its twelve client names and three reviews. Rename the first tile, the menu and the footer wordmark in one pass. A firm that only roofs may prefer [a site built around roofing jobs](https://8b.com/templates/pitchline-roofing/).

No agent? Click **[Use this template](https://github.com/new?template_name=scaffolding-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: white quote button and black menu button at the top right; menu opens a full-screen black overlay with six links, phone, email and yard hours. A white quote button and a black menu button sit fixed at the top right, slide away on scroll down after the first 160px and come back when you scroll up again; the menu opens as a native popover.
- **Scaffolding that goes up true, tied and tagged.**: two screens: a grid of wordmark tile, headline, intro, a yellow survey button and a tall facade photo, then a yellow screen with a statement, two paragraphs and a second photo. On load the tiles rise in and the photo drifts; on scroll the yellow survey tile floods the second screen while the photo pans up and the second photo opens from a narrow strip.
- **What we put up.**: black panel with six dark service tiles (access scaffolds, temporary roofs, chimneys and roofs, facade retention, fans and gantries, stairs and loading bays) and a yellow rule under them. The six tiles start at different heights and settle onto one line while a yellow rule draws across under them.
- **On site for main contractors, councils, housing associations and homeowners across West Yorkshire**: a line naming kinds of clients above two bands of twelve client names. Two rows of client names run as endless bands in opposite directions and pause under the pointer.
- **From survey to strike.**: heading, paragraph and survey button on the left, a tower of five stage tiles on the right (survey, design, erect, inspect, strike). The section holds for about two screens while five stage tiles rise from below and land on each other, Survey at the bottom, each flashing yellow as it lands.
- **Recent jobs, struck and signed off.**: black panel with one featured job (photo, text, four fact rows) and two smaller job cards. A grid of grey tiles covers the featured photo like sheeting and folds away row by row; the four fact rows lift in and the two job cards rise.
- **Tagged, and inspected every seven days.**: heading, paragraph and a six-item checklist beside a status card that turns from Do not use to Safe to use. The status card turns from its black Do not use face to the yellow Safe to use face as it scrolls up to mid-screen, and the six checklist rows lift in.
- **Our own crews, carded and on the books.**: a large photo of two scaffolders beside a white tile with heading, paragraph and three crew facts. The photo rises into place and the three fact rows lift in one after another.
- **The pavement stays open.**: black panel about pavement protection: heading, paragraph, four dark tiles and a wide walkway photo. The walkway photo opens from an inset card to the full screen width while the picture drifts inside it, and the four tiles lift in.
- **Said on site, and after we left.**: three review cards, each with a portrait, a quote, a name and a role, stacking as you scroll. The three quote cards stick one under another, and each earlier card shrinks and darkens as the next one slides over it.
- **Tell us about the building.**: yellow panel with heading, paragraph and four contact rows (yard, phone, email, hours) beside a survey request form. The four detail rows lift in one after another and the form rises.
- **Footer**: black footer: six links, company address, phone, email, a large wordmark, copyright, legal and social links. The wordmark letters start tilted and off the baseline and straighten as the footer comes into view.

## Design

![#f1f3f5](https://img.shields.io/badge/-%23f1f3f5-f1f3f5?style=flat-square) page ground between tiles, and the fill of process tiles, crew fact rows, review cards and form fields  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) white tiles and cards, and the text on black panels  
![#0b0b0c](https://img.shields.io/badge/-%230b0b0c-0b0b0c?style=flat-square) text, black panels, the menu overlay, dark buttons and the Do not use face  
![#ffef14](https://img.shields.io/badge/-%23ffef14-ffef14?style=flat-square) the only saturated colour: action tile, second screen, contact panel, Safe to use face, button fills, rules and labels on black  
![#5f6267](https://img.shields.io/badge/-%235f6267-5f6267?style=flat-square) grey first halves of headings, quieter text and the labels above form fields on the light tiles  
![#17181a](https://img.shields.io/badge/-%2317181a-17181a?style=flat-square) dark tiles inside the black panels and the lines under menu and footer links  
![#a3a6ab](https://img.shields.io/badge/-%23a3a6ab-a3a6ab?style=flat-square) grey first halves of headings and secondary text on black panels  
![#d6dade](https://img.shields.io/badge/-%23d6dade-d6dade?style=flat-square) hairlines, field borders, client tile borders and the checklist rules

**Stack Sans Headline**: regular weight with tight tracking: headings, statements, client names, the status words and footer links. **Stack Sans Text**: weights 400 to 500: body text, small descriptions and form fields. **Stack Sans Notch**: weight 500 in spaced capitals: button labels, meta labels, field captions and the wordmark (Google Fonts). Grey ground with 8px gutters between tiles, the bay line. The first screen is a column of wordmark tile, heading, intro and a yellow action tile beside a tall photo; a full yellow screen follows. Black panels with dark tiles hold services, jobs and the street. Services run six across, three below 1100px, one below 760px. A tower of five stage tiles builds from the bottom, and a yellow panel holds the form.

## Questions

**Does this scaffolding website template cost anything, and what does it weigh?**  
It is free: a single index.html licensed under MIT, roughly 27 KB gzipped, and it needs no JavaScript libraries. The index.gsap.html version that ships beside it comes to about 70 KB, because it adds GSAP, ScrollTrigger and Lenis. Either file can go live at no cost on [a GitHub Pages website](https://8b.com/templates/github/).

**Where does the survey form send its messages?**  
Nowhere yet. Its fields are name, phone, email, site postcode, a menu of six job types and a message, and name and phone must be filled in. index.html posts to # with no sending code and no thank-you message; only index.gsap.html shows one. Wire up Formspree or Netlify Forms, then write your own confirmation line.

**Can I hand this to an AI coding tool, and does the page include a scaffolding website design prompt?**  
Copy index.html and AGENTS.md into a clean folder, let the agent read AGENTS.md, and only then paste the prompt from this page, edited with your own yard, crews and clients. GitHub Copilot, Cursor (Grok Build), Codex and Claude Code suit it. For Lovable, v0 or Bolt, paste the scaffolding website design prompt below. Compare [a one-page renovation contractor site](https://8b.com/templates/ashlar/).

## Is it the right base?

Choose this when the firm sells a staged, safety minded service to builders, councils and homeowners and wants one yellow signal on grey and black. A trade that makes and fits things, such as [a firm that makes and fits frames and glazing](https://8b.com/templates/lintel/), will do better with a template of its own. The survey form is the weak point: nothing is sent until you hook it to a service. To skip code altogether, 8B's builder will design a different site from a single sentence.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/scaffolding-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 98 KB, no build step. Chrome and Edge 108+, Safari 16+, Firefox 121+ (it uses container queries, container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 84 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
