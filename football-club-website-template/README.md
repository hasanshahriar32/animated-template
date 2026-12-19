# Free HTML football club website template with scroll animations and no libraries

Football club website template for a volunteer-run youth club, free as a single HTML page: age-group squads, a weekend fixtures table, coaches, three fee tiers with a bursary and a free-session booking form. Signal orange, black and cream under poster-size capital headings. The scroll scenes need no JavaScript libraries, only CSS, and AGENTS.md is for Claude Code, Cursor or Codex.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/football-club-website-template/)** · **[Use this template](https://github.com/new?template_name=football-club-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/football-club-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/kilnfield/)**

<a href="https://8bsite.github.io/football-club-website-template/"><img src="previews/desktop.png" alt="Football club website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/football-club-website-template/"><img src="previews/phone.png" alt="Football club website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/football-club-website-template/"><img src="previews/scroll.gif" alt="Football club website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/football-club-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/football-club-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/football-club-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/football-club-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my club: sport, squads with ages and training days, weekly programme, promises, fixtures, coaches with badges, joining steps, fees and bursary, ground, hours, contacts>. Replace the club name first; set each --len value to its line's character count. Motion is CSS scroll-driven animation plus the inline motion kit: keep the gate script, the classes and data-8b attributes AGENTS.md lists and four promise lines; add no animation library. Never invent fees, dates, badges, safeguarding claims, names or contacts; ask me.
```

Hand the agent what only the club knows: its name, town, founding year, each squad's ages and training days, fixtures, coaches with their badges, fees, bursary terms, the ground and opening hours. The demo makes up all of it, quotes and coaches' names too. Swap the club name in any letter case, then the 16 Unsplash photos. Run through Claude Code, Cursor or Codex, this football club website template is done in one pass, which suits vibe coding a club site over a weekend.

No agent? Click **[Use this template](https://github.com/new?template_name=football-club-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: top bar with club mark and name, six links, a Free session button; phone menu overlay of nine links. The bar slides away when you scroll down past 160 px and back on scrolling up, and on a phone the menu opens as an overlay that fills the whole screen.
- **We’re a community football club for 480 boys and girls between five and eighteen. Nobody is cut, nobody spends a season on the bench, and every coach on our touchline is a trained volunteer who stays.**: club line, a long statement as the h1, two links and a wide photo of a team huddle. Smooth wheel scrolling throughout; on load the club line, the statement and the buttons rise into place one after another and the huddle photo opens upward from its bottom edge.
- **Find your squad**: four age-group cards dealt like a deck, each with a photo, days, a sentence and tags. From 1081 px wide the deck pins while four cards gathered in one turned pile are dealt into a row; below that each card is dealt in from alternating sides.
- **Seven days at Kilnfield**: pinned sideways track of seven club days, each with a huge day name behind a photo card. The section pins and seven day cards travel sideways, while huge outlined day names move more slowly behind their photos.
- **Four promises**: four club promises, each a big line that a black field sweeps across, with a sentence. Each of the four promise lines gets a black field that sweeps across it, holds and leaves as the line passes the screen's midpoint, scrubbed by the scroll.
- **This weekend**: this weekend's fixtures table: team, opponent, kick-off, ground. The heading halves slide in and the table opens upward from its bottom edge once.
- **The coaches**: four coaches as rows: first name and surname either side of a portrait, role and a quote. For each coach row the first name and surname start together at the centre and part towards the edges while the portrait opens between them; on phones the names slide in from opposite sides.
- **How to join in**: four numbered steps from booking a session to the first match. From 1081 px wide the steps pin while each number appears at poster size and settles into its column, with the title and text rising after it; below that each number lands from a large scale.
- **From the touchline**: a looping row of six parent and volunteer quote cards. Six quote cards loop sideways without end and pause when off screen, on hover and on keyboard focus.
- **What it costs**: three fee tiers as colour columns with a monthly price and a bursary line. The three tiers start under one black field that narrows to the middle column, uncovering the orange and cream fields while the outer tiers’ text slides in from the sides, scrubbed by the scroll.
- **Parents ask**: six questions and answers in native &lt;details&gt; elements. The heading halves slide in and each question rises into view.
- **Come and play. First session free. See you Saturday.**: three huge drifting rows of text, a free-session form and the ground, phone, email and hours. Three huge rows of text drift sideways in opposite directions as the block crosses the screen.
- **Footer**: three link columns, a large club wordmark and a legal line. Each of the three link columns rises into view as it enters the screen.

## Design

![#141414](https://img.shields.io/badge/-%23141414-141414?style=flat-square) text on the light pages and on orange, the black sections (opening, week, coaches, fees, contact, footer), the dark squad and quote cards, the button marks  
![#ff4d1f](https://img.shields.io/badge/-%23ff4d1f-ff4d1f?style=flat-square) signal orange: the nav mark, the main button, the promises and join sections, one squad card, two quote cards, the first fee column, the first contact row, week day labels, the form status line  
![#ece6d8](https://img.shields.io/badge/-%23ece6d8-ece6d8?style=flat-square) cream: text on the black sections, the questions section, the third squad card, the third fee column, button hover text  
![#f6f3ec](https://img.shields.io/badge/-%23f6f3ec-f6f3ec?style=flat-square) page background, the nav bar, and the fill that sweeps across the dark button on hover  
![#5c5a55](https://img.shields.io/badge/-%235c5a55-5c5a55?style=flat-square) intro paragraphs and table heads on light grounds, and the tone behind photos before they load  
![#a7a194](https://img.shields.io/badge/-%23a7a194-a7a194?style=flat-square) quieter text on the black sections (club line, intros, roles, labels) and the underline of form fields

**Pliant**: display face at heavy weights and wide stretch: the nav name, section headings, promise lines, fee prices, contact rows and the footer wordmark. **Reddit Sans**: body text, labels, table cells, form fields and small captions, from regular to bold (Google Fonts). Poster-size uppercase headings, set wide and heavy in two lines, open the sections after the opening; on all but the week and contact their two halves slide in from opposite sides. Sections alternate full-bleed colour: black for the opening, week, coaches, fees and contact, orange for promises and join, cream for the questions. Buttons are pills with a round arrow mark. Display lines are sized by a --len value so each one fills the width of the screen.

## Questions

**Is there a way to get a club site like this without touching code?**  
Yes. Describe your club to [8B's AI website builder](https://8b.com/) in a line and what comes back is a new site, styled its own way rather than like this template. Designing and restyling stay free. Pro adds SSL hosting, HTML export and AI edits made by chatting, at $9 a month billed yearly.

**Does the booking form send anything?**  
No. The form's action is "#", so the script checks each field of the booking request, puts up a thank-you line and sends nothing anywhere. Before you publish, point its action at Formspree or Netlify Forms, or delete the booking form together with its script. Fans of React can take the Next.js version, where the club colours and fonts from DESIGN.md are [Tailwind v4 design tokens](https://8b.com/templates/tailwind-design-system/) named in the theme file.

**What changes for a parent who uses a phone, an older browser or a reduced-motion setting?**  
Under 1081 px the squad deck and join steps stop pinning. An older browser lacks CSS scroll-driven animations, and that, like reduced motion, gives the finished static layout: no load-in, the week and quotes as plain grids, normal scrolling. The nav bar still slides away and hover fills run. With JavaScript off, the phone menu will not open.

## Is it the right base?

This is the lighter build, with identical looks and scenes but no animation library and no script fetched from a CDN. It is about 26 KB gzipped in one file; the GSAP version weighs 71 KB and makes three more requests. A club that sells adult memberships may prefer the [training club](https://8b.com/templates/arcline/) template. The weak spot is size: one page, and a hand-edited table of eight fixtures for a single weekend. Without code, an AI website builder can also design a site from a sentence.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, email, form, phone, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/football-club-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 111 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 101 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
