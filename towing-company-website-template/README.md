# Free HTML towing company website template with scroll animations and no libraries

Towing company website template for a recovery firm that answers day and night, free as one HTML file. The first screen has a call link; below come a four-step call-out, five roadside fixes, twelve towns with arrival times and a three-plan cover table, in hi-vis yellow, olive and black blocks. AGENTS.md ships for Claude Code, Codex or Cursor.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/towing-company-website-template/)** · **[Use this template](https://github.com/new?template_name=towing-company-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/towing-company-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/winch/)**

<a href="https://8bsite.github.io/towing-company-website-template/"><img src="previews/desktop.png" alt="Towing company website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/towing-company-website-template/"><img src="previews/phone.png" alt="Towing company website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/towing-company-website-template/"><img src="previews/scroll.gif" alt="Towing company website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/towing-company-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/towing-company-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/towing-company-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/towing-company-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my towing firm: name, towns with average arrival times, jobs and typical times, call-out prices without cover, plans and prices, crew, fleet offer, dispatch phone, email, yard address, legal name>. Replace demo facts first. Keep every id, the data-8b-section, data-8b-motion, data-8b-part, data-8b-box and data-8b-enter attributes, the five fix rows paired with five photos, and set the wordmark's --len to the new name's character count. Ask me for missing facts; never invent prices, arrival times, regulation lines, reviews or contacts.
```

A site built by vibe coding goes fastest when the agent, whether Claude Code, Codex or Cursor (Grok Build), starts from this towing company website template and gets what only the firm knows: towns and arrival times, call-out prices, plans, crew, yard address and phone. Each of those is a made-up figure in the demo. More [website templates for Grok Build and Cursor](https://8b.com/templates/for-cursor/) are listed on one page.

No agent? Click **[Use this template](https://github.com/new?template_name=towing-company-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed top bar: wordmark with a four-corner mark, five section links, Call 24/7 button; menu button and full-screen overlay on phones and tablets. Moving down the page, the header bar with its Call 24/7 button slips off screen, and moving back up returns it; a few pixels in, it also switches to a dark ground.
- **Stuck? We're on the way.**: two screens: a yellow panel with the headline, a photo with the wordmark and a postcode arrival checker; then a grey statement screen with a small photo. On load the headline lines, photo, caption and links settle in and olive blocks drive across the top edge; then a yellow field over the statement screen lifts away in four steps, scrubbed to the scroll, as the statement lines slide into place.
- **One call, four moves**: four timed steps of a call-out as panels on a horizontal rail, with a yellow progress line (demo: minute 0, 4, 38 and 70). Pinned while the heading and four step panels travel sideways as a yellow line fills, each panel arriving a step higher and each photo opening from a slit.
- **Fixed at the kerb**: five roadside jobs as a list with typical times, read against one held photo that changes per job. One photo frame holds beside the list while the row nearest the reading line turns to full ink and steps right, and its photo wipes up over the last.
- **Can't be fixed? We tow it.**: a photo of a recovery truck beside a white panel: heading, intro and three places a car can be towed to. The photo frame opens from a horizontal slit, the heading rises and the three places a car can go arrive from a staircase of offsets.
- **Twelve towns, one yard**: twelve towns in two columns with postcode areas and average arrival times in minutes. On wide screens the two town columns rise from different depths and level out; on phones each row slides in from alternate sides.
- **The people who turn up**: four crew members as portraits on stepped heights, with a name and a one-line background. Each portrait opens from a slit as it arrives, on a staircase of heights set in CSS.
- **Vans that can't stop**: fleet cover for trades and small firms: a heading block with a quote button and a grid of one large photo, two small photos and two text cells. Pinned: the large van photo starts filling the whole screen behind the heading block and pulls back into its grid cell while the other cells slide in from the right.
- **Heard on the hard shoulder**: six driver quotes on a continuous sliding row on a yellow ground. Six quote cards slide left in a loop that never ends and holds on hover or focus.
- **Cover, three ways**: a comparison table of three cover plans with monthly prices and a yellow column that follows the reading line. A yellow column moves to the cheapest plan that covers the row nearest the reading line and returns to the middle plan after the table.
- **Before you call**: five questions and answers (native details elements) beside a heading. The questions arrive from a staircase into the margin, and the plus icon turns when one opens.
- **Stuck right now?**: a yellow panel to call (phone, hours, yard, email) beside a white form for non-urgent messages. As the section enters, the yellow panel slides in from the left, its heading lines close in and the white form rises to meet it.
- **Footer**: dark footer: wordmark with note, three link columns and a legal line.

## Design

![#f2f45a](https://img.shields.io/badge/-%23f2f45a-f2f45a?style=flat-square) hi-vis yellow: the first-screen panel, the wordmark on dark grounds, the plan highlight column, the contact panel, the quotes ground and labels on dark buttons  
![#1a1a18](https://img.shields.io/badge/-%231a1a18-1a1a18?style=flat-square) ink: text, buttons, the dark frame behind panels and photos, the call-out, fleet and footer grounds, quote cards  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) white panels: the arrival checker, the contact form, the plan table and the crew section ground  
![#f1f1ef](https://img.shields.io/badge/-%23f1f1ef-f1f1ef?style=flat-square) light grey ground of the statement screen, the fixes and the questions  
![#9a9944](https://img.shields.io/badge/-%239a9944-9a9944?style=flat-square) olive blocks: the coverage ground, one call-out step, one fleet cell and the blocks driving across the top edge  
![#e5e5e2](https://img.shields.io/badge/-%23e5e5e2-e5e5e2?style=flat-square) field fills and the ground behind photos while they load  
![#5b5b56](https://img.shields.io/badge/-%235b5b56-5b5b56?style=flat-square) secondary text on light grounds, inactive rows, plan dashes and the call-out line track  
![#a9a9a0](https://img.shields.io/badge/-%23a9a9a0-a9a9a0?style=flat-square) secondary text on the dark grounds: call-out and fleet intros, footer note and base line

**Matangi**: the only typeface: uppercase headings at weight 800 with tight tracking, 11px capital captions at 700, buttons in capitals at 700, sentence-case body text at 500 (Google Fonts). Most sections split 58 to 42: a yellow panel against a photo and a white checker on the first screen, heading against intro in section heads, a list against a photo column for the fixes. Headings, lists and captions step across the left margin like a staircase. A 14px black frame separates panels and photos. The call-out steps cycle white, yellow, olive and grey fills; the fleet text cells reuse yellow and olive.

## Questions

**Is it free, and can a tyre fitter or locksmith use it?**  
Yes to both. The MIT license covers the template, a lone index.html: nothing to build, no CMS, and no script fetched from a CDN. A mobile tyre fitter or locksmith needs only a text pass; a workshop that repairs on its own premises fits [a garage template](https://8b.com/templates/open-hood/) better.

**Do the postcode checker and contact form on this tow truck website template work?**  
Not in index.html: its one script does not read them, so the checker shows no answer and the form sends nothing. The working versions, with three arrival messages and a thank-you line, are in index.gsap.html. Before the firm goes live, send the enquiry form to Formspree or Netlify Forms.

**What do I hand to an agent, and is there a towing company website design prompt?**  
Claude Code, Codex or Cursor should open the folder holding index.html and AGENTS.md and read AGENTS.md before touching the page. Then paste this page's prompt along with the tow firm's real facts. In Lovable, v0 or Bolt, use the towing company website design prompt further down.

## Is it the right base?

Choose it for a firm that sells speed and fixed prices: a recovery crew, a breakdown cover club or a fleet desk. If you take bookings for rides rather than rescues, [a cab firm's template](https://8b.com/templates/landside/) fits better. The weak spot: in index.html the postcode checker and the form do nothing, so connect both. No code at all? 8B builds a new design from a sentence.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, form, email) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/towing-company-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 105 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 95 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
