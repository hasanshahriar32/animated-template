# Free HTML windows and doors website template with scroll animations and no libraries

Windows and doors website template: free HTML, a single file, for fitters and a joinery workshop that surveys, makes and fits for homeowners, with five products, a four step process, four kinds of glass, six recent jobs and a survey form. Pale grey with one lime accent, it uses no library, so an AI agent can rework the single file.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/windows-and-doors-website-template/)** · **[Use this template](https://github.com/new?template_name=windows-and-doors-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/windows-and-doors-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/lintel/)**

<a href="https://8bsite.github.io/windows-and-doors-website-template/"><img src="previews/desktop.png" alt="Windows and doors website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/windows-and-doors-website-template/"><img src="previews/phone.png" alt="Windows and doors website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/windows-and-doors-website-template/"><img src="previews/scroll.gif" alt="Windows and doors website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/windows-and-doors-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/windows-and-doors-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/windows-and-doors-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/windows-and-doors-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my window or door business: products and lead times, survey and fitting steps, glass options, guarantee, recent jobs, reviews, workshop address, hours, how people book>. Replace the demo name, the five products, the six jobs, the reviews and every phone, email and company number first. Set each --len to its line's character count. Keep the ids, data-8b-section, data-8b-motion, data-8b-items, data-8b-copies and data-8b-box attributes. Ask me for missing facts; never invent prices, lead times, guarantees, reviews or licences.
```

If you vibe code the site, the windows and doors website template goes fastest when Claude Code, Cursor (Grok Build) or Codex has the facts only the workshop knows: products, lead times, guarantee, glass options, jobs, address and hours. It replaces the demo name, updates the three --len numbers and asks for missing facts instead of inventing them. Building on React? This same page also comes as a Next.js 16 project in the download, a [React website template](https://8b.com/templates/react/) that works with Tailwind CSS v4.

No agent? Click **[Use this template](https://github.com/new?template_name=windows-and-doors-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: dark pill fixed at the bottom of the screen: wordmark, Book a survey button, menu button; the menu opens a full-screen overlay of seven links.
- **Openings made for the light you have**: two screens: a full-screen photo with a giant three word line, headline, intro, buttons and a card of three products, then a statement and three facts on a light ground. On load the photo settles and the words, lead and card lift in; on scroll the photo splits into four panes that slide apart, the outer words drift out and the statement and facts rise.
- **Five ways to open a wall**: five products as giant names scrolling through one fixed window that shows the product photo, each with a line of text, a lead time and a link. Pinned for about 3.4 screens on a desktop: the names pass through a fixed window where each turns light over its product photo, and the photo wipes up to the next.
- **From the first visit to the last bead of silicone**: four coloured bands, one per step, that rise from below and lie down in a stack: Survey, Drawings, Workshop, Fitting. Pinned for about 1.8 screens: the four bands rise from below one after another, each tilted a few degrees, and lie flat in a stack.
- **Four kinds of glass, one frame**: four kinds of glass listed beside a held photo that is seen through ribbed, frosted and tinted layers in turn. One held photo is seen through ribbed, frosted and tinted layers in turn as the four glass entries pass, and clear for the last.
- **Recent openings around Sheffield**: six recent jobs as photo cards in two columns, the right column stepped down, each with place, year and a short spec. Each card travels on its own scroll timeline, the right column about three times as far as the left, and each photo opens from a centre seam.
- **Once the dust sheets are gone**: three customer quotes with a hairline above each, set in a stepped layout. The heading and quotes lift into place and each hairline draws from its left end as they arrive.
- **Made two miles from your door**: dark section over a workshop photo: heading, text, a visit button and four reason cards climbing in stairs. The photo, cut into four column strips, starts out of register and slides into one picture while the four cards climb into their stairs.
- **Wide open**: a project of the month: a photo in a slot between the words Wide and open that grows to fill the screen, then a card rises onto it. Pinned for about 1.6 screens: the photo grows from the slot between the two words to the full screen, the words move to the edges and the card rises onto it.
- **Questions we hear at every survey**: six questions and answers in native details elements beside a heading and a call card. Each question gets a hairline drawn over it while it scrolls in, and a plus becomes a minus when you open the answer.
- **Book a free survey**: booking text with phone, email, workshop address and opening hours beside a survey form, and four photos rising along the bottom. The four photos rise from below one after another into their stepped heights as the end of the page arrives.
- **Footer**: dark footer with the giant wordmark, four columns (Visit, Talk, Explore, Follow) and a legal line.

## Design

![#f2f3f3](https://img.shields.io/badge/-%23f2f3f3-f2f3f3?style=flat-square) page ground, the light ground the opening reveals, form fields, inactive tabs and spec chips  
![#0e0f10](https://img.shields.io/badge/-%230e0f10-0e0f10?style=flat-square) text, the bottom navigation pill, the workshop and footer grounds, the fourth process band, button hover fill  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) cards and the survey form, text on photos and dark grounds  
![#5d6064](https://img.shields.io/badge/-%235d6064-5d6064?style=flat-square) secondary text, labels, answers and the quiet half of the statement  
![#e2ec5c](https://img.shields.io/badge/-%23e2ec5c-e2ec5c?style=flat-square) the one accent: button fills (the form button shows it only on hover), the chosen tab, the second process band, the logo mark, workshop card labels  
![#3a3c3f](https://img.shields.io/badge/-%233a3c3f-3a3c3f?style=flat-square) the third process band, the translucent workshop cards, the footer rule, the tinted glass layer  
![#d7d9da](https://img.shields.io/badge/-%23d7d9da-d7d9da?style=flat-square) hairlines, the empty colour of photo frames, the first process band  
![#a4a7ab](https://img.shields.io/badge/-%23a4a7ab-a4a7ab?style=flat-square) secondary text on dark grounds: menu numbers, footer labels and legal line

**Stack Sans Headline**: display voice at 500 to 700: giant lines and the wordmark at 700, section headings, card titles and quotes at 500, tight negative tracking. **Stack Sans Text**: body copy at 400 and small uppercase tracked labels, buttons and form labels at 500 (Google Fonts). Three faint vertical lines split the opening and workshop photos into four columns, and giant, tightly tracked headings carry every section. The range sets five product names as huge rows. Stepped offsets repeat: the right column of recent jobs sits lower, workshop cards climb in stairs, reviews shift across the columns and the four contact photos stand at different heights. A dark pill fixed at the bottom of the screen holds the logo, the booking button and the menu.

## Questions

**Does the survey form send anything?**  
No. Its action is # and no script handles it, so after the browser checks the required fields it posts to the page's own address and no enquiry reaches you. A thank-you line is shown only by index.gsap.html, which sends no enquiries either. For Formspree or Netlify Forms, follow AGENTS.md. Whole-house builders can compare [a page for home renovation firms](https://8b.com/templates/squarefoot/).

**What do visitors see on an old browser, with motion reduced or JavaScript switched off?**  
Visitors see the finished layout, without scroll motion: the opening photo stays whole, the range is a plain list, the process bands stack, the glass photo stays clear. Scroll motion needs Firefox 159 and later, or Safari 26.2, or Chrome and Edge at 138. Menu, tabs and questions work without JavaScript, though a menu link leaves the overlay open.

**Can I have a window and door site of this kind without touching the HTML?**  
Yes. Designing and restyling are free: tell [8B's AI website builder](https://8b.com/) in a sentence what the glazing firm does and it builds a new site, with its own look rather than this template's. Pro costs $9 a month on yearly billing and brings AI edits in chat, a complete HTML export and SSL hosting. 8B works inside Claude and ChatGPT.

## Is it the right base?

Choose this base when you make or fit to measure and sell through a home survey. A trade that visits the same homes with a different job, such as [chimney and flue work](https://8b.com/templates/updraft/), fits another template better, and a shop selling stock sizes needs a catalogue this page does not have. The weak spot is the survey form: it sends nothing until you connect it. Anyone who would rather leave the HTML alone can ask 8B's builder for a new site from one line.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/windows-and-doors-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 108 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 96 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
