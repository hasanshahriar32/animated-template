# Free HTML go-kart website template with scroll animations and no libraries

Go-kart website template as one free HTML page without JavaScript libraries, for a kart circuit or indoor karting centre. It has a guided lap, four karts, a race night, event packages, a results table, three prices and a booking form, near-black with one acid yellow. AGENTS.md ships for Claude Code and Codex, plus Cursor (Grok Build) and GitHub Copilot.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/go-kart-website-template/)** · **[Use this template](https://github.com/new?template_name=go-kart-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/go-kart-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/chicane/)**

<a href="https://8bsite.github.io/go-kart-website-template/"><img src="previews/desktop.png" alt="Go-kart website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/go-kart-website-template/"><img src="previews/phone.png" alt="Go-kart website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/go-kart-website-template/"><img src="previews/scroll.gif" alt="Go-kart website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/go-kart-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/go-kart-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/go-kart-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/go-kart-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my karting venue: name, address, track length, kart classes and specs, session prices, race night format, group events, coaches or academy, results, hours, how to book>. Replace first the brand name, kart cards, prices, results table, quotes and contacts. Keep the section ids, the data-8b attributes AGENTS.md lists and the counts it names, and set both headline --len values to the new lines' character counts. Ask me for missing facts; never invent prices, safety rules, results or contacts.
```

If you vibe code the site with Cursor (Grok Build), Codex or Claude Code, this go-kart website template goes smoothest once the agent is handed the facts only the track owner has: prices, session lengths, kart specs, age and height limits, hours and coaches. The demo fabricates every one of them, along with the eight results and six quotes. In this [website with motion graphics](https://8b.com/templates/animated/), change the four corners, five lights, three price cards and eight table rows together with their scroll rules.

No agent? Click **[Use this template](https://github.com/new?template_name=go-kart-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed dark bar: stadium logo mark and wordmark, six section links, Book button; hides on scroll down; popover menu on phones. Once you scroll down beyond 168px the header bar slides up and away, and it comes back on scroll up; below 960px a native popover holds a full-screen menu of nine links.
- **Arrive and Drive**: full-screen helmet photo with an acid yellow wedge, the headline, intro, rating line and buttons, then a stadium window with a statement (demo: arrive and drive session). The page opens with its hero photo drifting back from a slight zoom, the yellow wedge slides in and the two headline lines rise; on scroll the wedge sweeps across the photo, then the frame closes into a stadium window while the statement words fill from dim to full.
- **Know the corners**: guided lap of four named corners on one held stage: photo, name list with a yellow square marker, and a description for each (demo: Depot Hairpin, Tram Tunnel, The Chicane, Yard Sweep). Scrolling through the four corners takes about two and a half screens while the stage stays fixed: each next photo is wiped in on a diagonal, its text replaces the last and a yellow square steps down the list of corner names.
- **Pick your kart**: four kart cards in two staggered columns, each with a photo, an age badge, a description and a spec line (demo: Cadet 120, Sprint 270, E-Night, Pro 125). Each kart card slides in from the lower left with a skew and its photo is wiped in on a slant over a yellow ground, once, as it scrolls into view.
- **A race night in four sessions**: a yellow stadium ring with a marker lapping it while a four sided cube in the centre turns through the four sessions of a race night (demo: Briefing, Practice, Qualifying, Race). The ring is pinned for about three and a half screens while a square marker laps it once and the cube in the middle turns to each of the four sessions.
- **Book the whole grid**: held night photo with a yellow wedge behind a sticky heading and four scrolling event cards (demo: birthdays, team races, stag and hen heats, league nights). The held night photo pulls back from a zoom while a yellow wedge swings from one diagonal to the other behind the four scrolling cards, and the sticky heading shrinks a little at the end.
- **Coaches and the junior academy**: three coaches on cards at stepped heights, then the junior academy with a photo, a list and a button (demo: head coach, chief mechanic, academy lead). The coach cards launch in with staggered delays and each portrait is revealed by the yellow wedge.
- **How Saturday finished**: results table of eight drivers with position, driver, kart, grid, best lap and gap (demo: Saturday Grand Prix final). Each row starts in its grid place and slides into its finishing place as the table scrolls through, leaning back when it gains places and forward when it loses them.
- **Between heats**: a running row of six driver quotes, then a café statement, two photos and three facilities (demo: Pit Lane café, Viewing deck, Kit room). The row of six quotes slides left in a 48 second loop that pauses under the pointer and off screen; the statement fills word by word and the photos are revealed by the wedge.
- **Sessions and prices**: five square start lights above three price cards (demo: Arrive and Drive, Grand Prix, Endurance). Five square lights come on one after another and go out together, then the three price cards rise into their row.
- **Before you race**: questions and answers as native details elements beside a sticky heading with a statement (demo: age, kit, helmets, arrival, rain, disabled drivers). The words of the statement fill from dim to full while the heading is held, and the six question cards launch in with staggered delays.
- **Find the gate**: address, parking note, opening hours, phone and email beside a booking form on a yellow wedge (placeholders). The yellow wedge cuts in from the right edge and settles at its angle while the booking form slides in from the right and fades up.
- **Footer**: dark footer: logo, one line, three link columns, address and copyright. Nothing moves; the links keep their hover states.

## Design

![#111112](https://img.shields.io/badge/-%23111112-111112?style=flat-square) page ground, the dark text on yellow buttons and the contact panel, and form field fills  
![#e6e4dc](https://img.shields.io/badge/-%23e6e4dc-e6e4dc?style=flat-square) body headings and statements, link labels, results text and the text in cards  
![#f0e226](https://img.shields.io/badge/-%23f0e226-f0e226?style=flat-square) the only accent: the wedges, wordmark, headline, buttons, markers, price amounts, badges, the ring around race night and the contact panel  
![#a9a8a3](https://img.shields.io/badge/-%23a9a8a3-a9a8a3?style=flat-square) default paragraph text, small labels, table grid and gap columns, footer column heads  
![#1a1a1c](https://img.shields.io/badge/-%231a1a1c-1a1a1c?style=flat-square) card fills: karts, race night sessions, event cards, coaches, prices and questions  
![#2e2e30](https://img.shields.io/badge/-%232e2e30-2e2e30?style=flat-square) hairlines: card borders, table rules, the quote row, the nav bar line and the icon button border  
![#070707](https://img.shields.io/badge/-%23070707-070707?style=flat-square) the nav bar tint, the full-screen menu, the opening's side panel and the footer

**Climate Crisis**: regular weight in capitals: the logo wordmark, section headings, statements, the results positions and price amounts. **Radio Canada Big**: weights 400 to 600: body text, and in spaced capitals the nav links, buttons, badges, labels, kart names and form fields (Google Fonts). Near-black ground with bone-coloured text and heavy extended capitals for headings. Most sections open on a two-column head, heading left and a line right. Kart cards sit in two offset columns and coach cards at stepped heights. Square corner brackets mark the opening's side panel and each kart card. Race night sits inside a thick yellow stadium ring with four session panels, results run in a wide table with tabular numbers, and event cards scroll beside a sticky heading.

## Questions

**Is the template free, and what does the file weigh?**  
Yes, free of charge: one index.html under the MIT license, around 30 KB gzipped, with no JavaScript libraries. Also in the repository, the index.gsap.html version comes to about 77 KB because of GSAP, ScrollTrigger, SplitText and Lenis. A park that sells jump slots instead can start from [a page built around jump sessions](https://8b.com/templates/hopla/).

**Does the booking form send anything?**  
No. It has name, email, phone, date, a session menu of six options, a drivers number and a message, and name and email must be filled in. In index.html the form posts to # and never shows a thank-you line; index.gsap.html is the sole version that has one. Choose Formspree or Netlify Forms, then add a confirmation of your own.

**How do I hand the files to an agent, and does a go-kart website design prompt exist?**  
Index.html and AGENTS.md go into an empty project folder together. The agent reads AGENTS.md before touching anything, and this page's prompt gets your kart centre's facts. Lovable, v0 and Bolt users should paste the design prompt below instead. Another timed-slot venue can compare [a VR arcade site with booked slots](https://8b.com/templates/elsewhere/).

## Is it the right base?

Choose this when you sell timed sessions to drivers, groups and junior racers and want heavy capitals, greyscale photos and one yellow. A members' club with courts, coaching and leagues fits [a club site built around coaching and leagues](https://8b.com/templates/kiln-lane/) better. The weak spots are the booking form, silent until a service is wired to it, and two long pinned stretches that get cramped on short screens. Skipping code? Give 8B's builder a sentence about the track and it can design a different site.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/go-kart-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 118 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.4 from jsDelivr, 103 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
