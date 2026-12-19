# Free HTML personal finance app landing page template with scroll animations and no libraries

Personal finance app landing page template: this free HTML page suits a budgeting or money app that splits every paycheck into four lanes, with rules spelled out as sentences, a subscription sweep and savings goals. No JavaScript library is used and the file is about 125 KB. The AGENTS.md inside covers Claude Code, Codex and Cursor (Grok Build).

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/personal-finance-app-landing-page-template/)** · **[Use this template](https://github.com/new?template_name=personal-finance-app-landing-page-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/personal-finance-app-landing-page-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/allot/)**

<a href="https://8bsite.github.io/personal-finance-app-landing-page-template/"><img src="previews/desktop.png" alt="Personal finance app website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/personal-finance-app-landing-page-template/"><img src="previews/phone.png" alt="Personal finance app website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/personal-finance-app-landing-page-template/"><img src="previews/scroll.gif" alt="Personal finance app website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/personal-finance-app-landing-page-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/personal-finance-app-landing-page-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/personal-finance-app-landing-page-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/personal-finance-app-landing-page-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my money app: name, what it does, plans and prices, supported banks, privacy promises, company, store links, support address>. Replace first the brand name, the demo figures, the reviews and the store links. Keep the section ids, the data-8b-section, data-8b-motion and data-8b-box attributes, the four lane bands and the charge--idle rows, and set the footer wordmark's --len to the new name's letter count. Ask me for missing facts and never invent prices, bank coverage, security claims, reviews or contacts.
```

When you are vibe coding the site, hand this personal finance app website template, opened in Claude Code, Codex or Cursor (Grok Build), to an agent that has the facts only you hold: plans and prices, supported banks, privacy promises, store links and the support address. It then swaps the brand name and each demo figure, from the $3,240 paycheck to the goal amounts. Teams that want a [React JS landing page](https://8b.com/templates/react-landing-page/) can start from the Next.js version in the package.

No agent? Click **[Use this template](https://github.com/new?template_name=personal-finance-app-landing-page-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed top bar in three tabs: logo, five section links, Get the app link; hides on scroll down; phone menu overlay. The top bar hides on scroll down and comes back on scroll up, a small script that also runs with reduced motion.
- **Every dollar, in its lane.**: first screen with headline, lead, two buttons and two app cards over a photo, then "A paycheck isn't a pile. It's four lanes." with four bars. The photo behind the first screen drifts in a loop and turns and grows on scroll while the headline leaves faster than the cards, then the heading band and four lane bands open from thin lines as they arrive.
- **Write the rules once. Allot keeps them.**: four rules written as sentences with chips for lanes and amounts, beside a heading and a button. Each rule starts faint and its chips slide in from beyond the right edge, tilted, and settle into their dashed blanks as it scrolls up.
- **Two people, one plan, and no more splitting the grocery bill on a napkin.**: large statement about budgeting for two, a photo and three points. The statement's words go from faint to solid while it travels up the screen, and the photo and three points merge in from alternating sides.
- **The subscription sweep**: ledger of nine repeating charges; a scan line strikes the idle ones and the monthly total drops (demo: $118.93 to $46.95). On screens at least 901 px wide and 700 px tall the ledger holds for about 1.1 screens while a mint line scans down, strikes the four idle charges and swaps the monthly total; on smaller screens it runs as the list passes.
- **Lumpy income, steady pay.**: twelve monthly income bars that level out to one average line (demo: $4,000 a month). The average line draws across and the parts of the twelve bars above it drain to dashed outlines while shortfalls fill in mint, month by month, until every bar stands level.
- **People who stopped guessing**: one large quote with a portrait and two smaller quotes. The large quote's words fill in, and the portrait and two smaller reviews merge in from alternating sides.
- **Goals come into focus as you fill them.**: three savings goals as photos that come into focus with the money saved (demo: Lisbon in May, a road bike, three months of rent). Each photo starts as pinpoint dots with a slight zoom, and the dots grow to the saved share while the progress line runs out.
- **What Allot can’t do, on purpose.**: four things the app refuses to do, each a short sentence with an explanation. The heading's words fill in, each rule draws across from the left and each of the four refusals merges in from alternating sides.
- **Five minutes on Sunday.**: a photo cut into seven weekday strips that settle into one picture, beside three steps of the Sunday check-in. The photo is cut into seven weekday strips at uneven heights that settle from the middle outwards into one picture.
- **Questions, answered plainly**: six questions and answers (native details) beside a heading and a link. Each question merges in and a closing rule draws across; the plus turns into a minus when one opens.
- **Start with one paycheck.**: download section with two store buttons and a question form, closed by four coloured bars. Four decorative bars arrive from far left and far right at different speeds and settle into their lanes.
- **Footer**: dark footer: claim, three link columns, a large wordmark, copyright and a short disclaimer.

## Design

![#040706](https://img.shields.io/badge/-%23040706-040706?style=flat-square) near-black ground of the first screen, the steady pay, privacy and footer sections, text on light grounds, lane fills, lane chips and idle flags  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) text on dark grounds, the rules, reviews and questions sections, the sweep ledger and the main buttons on dark grounds  
![#eef1ef](https://img.shields.io/badge/-%23eef1ef-eef1ef?style=flat-square) page background, the second screen of lane bands and the sweep and Sunday sections  
![#0d2520](https://img.shields.io/badge/-%230d2520-0d2520?style=flat-square) deep green ground of the budgeting for two, goals and download sections  
![#6bff9e](https://img.shields.io/badge/-%236bff9e-6bff9e?style=flat-square) the one bright accent: scan line, progress lines, chart line, shortfall fills, button hover band and form field focus outlines, plus the dots on lane chips and idle flags, the logo stroke and three of the four closing bars  
![#565e59](https://img.shields.io/badge/-%23565e59-565e59?style=flat-square) secondary text on light grounds, such as lane descriptions, usage lines and captions  
![#1c7a4a](https://img.shields.io/badge/-%231c7a4a-1c7a4a?style=flat-square) the quieter green: the Free lane fill and the outline of amount chips in the rules

**Golos Text**: display and body: medium-weight headings with tight tracking, regular 17px body text, figures and chips, loaded at weights 400 to 500. **Stack Sans Notch**: weight 600 in spaced capitals for navigation links, buttons, field labels, card captions and month labels (Google Fonts). A dark first screen sets the headline with two buttons at the left and two glass app cards at the right, over a photo. A light screen follows with four full-width lane bands, each with a name, a line, a share bar, a percentage and an amount. Below, sections alternate two-column grids: a sticky heading beside four rule sentences, a ledger, a twelve-bar chart, a goal grid and a download section with a form.

## Questions

**Does it work as a real app page as shipped?**  
Not yet. The demo says the app is no bank, reads accounts read-only, covers over 11,000 US banks and erases data within 30 days; the reviews and prices are invented. Replace each one. The download form stays silent until you wire in Formspree or Netlify Forms, and only index.gsap.html has a thank-you line. A [plainer budgeting app page](https://8b.com/templates/may/) is quieter.

**How do the lanes and ledger look in an old browser, with reduced motion or with JavaScript blocked?**  
Edge and Chrome 138, Firefox 159 or later and Safari 26.2 run the scroll motion. In any other browser, or when reduced motion or blocked scripts apply, the page appears finished: idle charges already struck, level bars, dotted goal photos. Hover fills and the questions keep working; the phone menu opens, but without scripts its links leave it open.

**Can I launch a money app site like this without touching code?**  
Yes. [8B's AI website builder](https://8b.com/) does it: describe your app in a line and its engine designs a finance site in a style unlike this template. Designing or restyling costs nothing, whereas Pro (billed yearly, $9 a month) brings a full HTML export, chat-based AI edits and publishing with hosting plus SSL. It works inside Claude and ChatGPT.

## Is it the right base?

Pick this when your pitch rests on rules, progress and trust: a paycheck sorted, a ledger swept, goals filled. A service that sells appointments, such as a [private medical lab site](https://8b.com/templates/ferrin/), needs different sections, and a product with many features, or a blog, calls for more than a single page. The honest weak spot: the app itself shows up as two CSS cards and a ledger, not screenshots. If you would rather not code, 8B's builder is the other route.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, form, email) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/personal-finance-app-landing-page-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 125 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 100 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
