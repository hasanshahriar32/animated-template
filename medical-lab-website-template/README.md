# Free HTML medical lab website template with scroll animations and no libraries

Medical lab website template: one free HTML file, no JavaScript libraries, for a private blood testing lab or clinic. Seven priced test panels, six body system cards, a self-sorting sample lab report and a booking form sit in grey and black slabs with a red accent. AGENTS.md covers Claude Code, GitHub Copilot, Cursor (Grok Build) and Codex.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/medical-lab-website-template/)** · **[Use this template](https://github.com/new?template_name=medical-lab-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/medical-lab-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/ferrin/)**

<a href="https://8bsite.github.io/medical-lab-website-template/"><img src="previews/desktop.png" alt="Medical lab website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/medical-lab-website-template/"><img src="previews/phone.png" alt="Medical lab website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/medical-lab-website-template/"><img src="previews/scroll.gif" alt="Medical lab website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/medical-lab-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/medical-lab-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/medical-lab-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/medical-lab-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my lab or clinic: name, address, hours, what we test for, panels with prices and turnaround, who reads results, team names and roles, how people book>. Replace first the brand name, panels, markers, sample report, team and contacts. Keep the section ids, data-8b-section, data-8b-motion and data-8b-box, six system cards and the report's 12 list items, and set each giant title's --len to its letter count. Ask me for missing facts; never invent prices, results, clinicians or medical claims.
```

If you vibe code the site, point Claude Code, Codex or Cursor (Grok Build) at this medical lab website template and supply the facts that only your lab holds: each panel with its price, how fast results come back, opening hours, the clinician who signs the reports and any regulator registration. In the demo all of those are invented, together with its 48 markers, sample report and named team. For Cursor users, the catalog lists every [Grok Build website template](https://8b.com/templates/for-cursor/) on one page.

No agent? Click **[Use this template](https://github.com/new?template_name=medical-lab-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: pill with a lowercase wordmark, five section links, a Book a test button and a menu button on small screens. The pill bar hides on scroll down after 120px and returns on scroll up; the menu is a native popover.
- **One drop. The whole picture.**: two screens: a landscape with the headline, a price card and opening hours, then a red screen with a statement, three facts and a quote. Right after loading, each headline line slides upward and the landscape opens; on scroll the red full stop floods the first screen, the red second screen covers it and its statement fills word by word.
- **Panels**: giant Panels title and seven priced test panels beside a sticky index of 48 markers. The giant title drifts sideways; the latest card past 60% of the screen turns light grey with a red price and lights its markers in red, and the last panel lights all 48.
- **Six systems. One draw reads them all.**: six body systems as cards that stack like file tabs, each with its key markers and a photo. Six cards stack like file tabs, each arriving tilted back and opening its photo from a small window as it docks.
- **Reading**: the medical director's portrait, a statement that fills as you read and four promises. The portrait drifts inside its frame and the statement words fill from grey to full colour as it rises.
- **Your report, sorted by what matters.**: a sample lab report that sorts itself: three flagged results rise to the top with a doctor's note beside it. The sample sheet is held on screen while three flagged rows light up, travel to the top and the seven in-range rows slide beneath them.
- **The clinic, or your kitchen table.**: a wide clinic photo, then two ways to give blood: in the clinic or at home. The wide clinic picture moves gently within its frame.
- **Process**: giant Process title, then four steps from choosing a panel to the doctor's call on one sideways track with a red progress line. The section is held while four steps slide sideways on one track and a red line fills under them.
- **Questions before the needle.**: questions with a Call a nurse button and six native accordions. The heading words fill from grey to full colour.
- **People**: giant People title and four portraits with names and roles. Four narrow pill slits at different heights open into portrait cards and settle level, names last.
- **Book your draw.**: booking heading, clinic address, hours, phone and email, and a booking form. The heading words fill from grey to full colour.
- **Footer**: disclaimer, social, clinician and legal links, the copyright line and a full-width wordmark.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) the white frame around the slabs, the navigation pill, cards, and text on dark and red grounds  
![#f0f0f0](https://img.shields.io/badge/-%23f0f0f0-f0f0f0?style=flat-square) light grey slabs: first screen, report, questions, process step cards, the marker index and the phone menu  
![#1a1a1a](https://img.shields.io/badge/-%231a1a1a-1a1a1a?style=flat-square) text, buttons, the dark slabs for systems, clinic and contact, and the question rows  
![#686868](https://img.shields.io/badge/-%23686868-686868?style=flat-square) secondary text, navigation links and the grey half of two-tone headings on light grounds  
![#c8102e](https://img.shields.io/badge/-%23c8102e-c8102e?style=flat-square) the only saturated colour: the full stop, second screen, flags, step numbers, progress line, button sweep and focus ring  
![#262626](https://img.shields.io/badge/-%23262626-262626?style=flat-square) dark cards: the system cards, the booking form card and two cells of the red second screen  
![#a6a6a6](https://img.shields.io/badge/-%23a6a6a6-a6a6a6?style=flat-square) secondary text on dark grounds: system intros, answers and form labels

**Asta Sans**: the only typeface: medium-weight headings with tight tracking, bold giant section titles, regular 17px body text, 13px medium labels and 16px medium buttons (Google Fonts). A 12px white frame holds rounded slabs with 20px corners in grey, near black and red. Giant bold titles (Panels, Process, People) run the full width on their own row. Panels pair seven cards with a sticky marker index, systems stack like file tabs, the sample report sits on one sheet and the process is a row of four steps. Below 860px most two column grids become one.

## Questions

**Is this laboratory website template free, and how heavy is it?**  
Yes, the MIT license covers it, and the lab page is one index.html of roughly 45 KB gzipped, free of JavaScript libraries. Next to it sits index.gsap.html, a build that reaches roughly 92 KB because it adds GSAP, ScrollTrigger, SplitText and Lenis. A pharmacy can adapt it too; compare [a pharmacy's one-page site](https://8b.com/templates/hale/) first.

**Where do the requests from the blood test booking form go?**  
Nowhere yet. Patients give a name, phone, email, a panel choice, a place choice and a note, but only name and phone are compulsory. The form in index.html posts to # with no script and no thank-you line, while index.gsap.html prints a thank-you line yet still sends nothing. Wire up Formspree or Netlify Forms before launch.

**How can an agent take over the editing, and does the page include a medical lab website design prompt?**  
Make a blank folder, drop index.html and AGENTS.md into it, have the agent open AGENTS.md first, then add the page's prompt and lab facts. Claude Code, GitHub Copilot, Codex and Cursor (Grok Build) all work. For Bolt, v0 or Lovable, use the medical lab website design prompt below. A donor service can compare [a layout built around giving blood](https://8b.com/templates/kindred-blood-service/).

## Is it the right base?

Choose this when a lab or clinic sells priced packages with a clear result and wants a clean clinical look. A practice that fits and services devices, such as [a hearing clinic's one-page site](https://8b.com/templates/earshot/), is better served by its own template. Its weak point is the booking form, which delivers no message until a service is connected, and every medical claim in it is demo text. Anyone who would rather skip code can give 8B's builder one sentence and get a different site.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/medical-lab-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 191 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 162 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
