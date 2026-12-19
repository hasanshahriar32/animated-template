# Free HTML motion design studio website template with scroll animations and no libraries

Motion design studio website template: a free HTML page for a team selling motion systems, launch films and social content. It has a two-tone opening, a five-project index, a method timeline and three priced engagements, in cool grey with orange light streaks. Scroll motion is plain CSS; Claude Code, Cursor or Codex read AGENTS.md to adapt it.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/motion-design-studio-website-template/)** · **[Use this template](https://github.com/new?template_name=motion-design-studio-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/motion-design-studio-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/inertia/)**

<a href="https://8bsite.github.io/motion-design-studio-website-template/"><img src="previews/desktop.png" alt="Motion design studio website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/motion-design-studio-website-template/"><img src="previews/phone.png" alt="Motion design studio website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/motion-design-studio-website-template/"><img src="previews/scroll.gif" alt="Motion design studio website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/motion-design-studio-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/motion-design-studio-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/motion-design-studio-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/motion-design-studio-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my studio: name, city, team and roles, services, past projects with client, kind and year, engagement types with duration and price, client quotes, how clients book a call, company number>. Replace the studio name, projects, quotes, prices and team first. Keep the gate script, section ids, the classes AGENTS.md lists and the data-pace values, and set the footer wordmark's --len to the name's length. Motion is CSS: add no library. Never invent clients, prices or contacts; ask me.
```

Vibe coding this motion design studio website template? Give Claude Code, Cursor or Codex the real facts first: studio name, city, people, the five projects with client, kind and year, the three engagements with duration and price, and the quotes. Every one of those in the demo is made up, and its photos are stock images, not anyone's work. The agent should also make the wordmark's --len equal the studio name's letter count, and leave the data-pace values and the classes AGENTS.md lists alone, which also holds in the nextjs folder, an [animated Next.js template](https://8b.com/templates/animated-nextjs/) whose scenes stay CSS.

No agent? Click **[Use this template](https://github.com/new?template_name=motion-design-studio-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: logo, five section links and a Get in touch pill; on phones a Menu button opens a full-screen overlay. Scrolling toward the work makes the top pill slide out of view, and scrolling back makes it return; on phones, tapping Menu opens an overlay that takes the full screen.
- **Inertia is a motion studio of restless makers that gives every brand a pace of its own, from the first frame to the hundredth post.**: one screen: a large two-tone statement with two picture pills, an orange starburst, a note and a Start a project button. On load the statement, note and actions rise, each photo pill shrinks from a stretched shape and the starburst spins in.
- **Practice**: four tall cards in a staggered row: a dark card, two photo cards and a light card. Wide screens begin with the four practice cards as a tilted pile, which is dealt into the row as you scroll, each orange dot streaking in after its card; at 1024 px and below each card slides in from alternating sides.
- **Moving now**: five launches as a speed index: a huge title, client and kind, and a photo that opens from a pill. As a row crosses the screen its title stretches from condensed to extended while its photo opens from a small pill to the full frame, then both fall back as the row leaves.
- **Every brand gets a tempo**: dark band with three lanes, each with an orange runner looping at its own pace. Three orange runners loop on their own timing, Glide slow, Snap fast with a hard stop and Pulse with a heartbeat, and pause while the section is off screen.
- **From first call to final frame**: four project steps with photos that run under a fixed orange playhead as you scroll. The section holds in place and the four steps slide left under a fixed orange playhead, with the step under it turning from grey to colour and its number badge filling orange.
- **What clients say**: one large two-tone client quote with a photo pill, and two short quotes with faces. The main quote and the two small cards slide in with a braking skew as they arrive, and the portraits drift sideways inside their frames as you scroll.
- **One room in Rotterdam**: a wide crew photo that lines up from four shifted columns, and four portraits with names and roles. The crew photo arrives cut into four columns out of register and lines up by the middle of the screen, while the four portraits rise at different rates.
- **The lab, after hours**: dark band with six experiments as staggered tiles of long-exposure photos. The six photos drift sideways inside their frames as you scroll.
- **Three ways to start moving**: three engagement plans as hairline rows, each with a pace line and an orange runner. One scroll moves each runner at its plan's pace: Sprint crosses early and waits, Season takes the whole scroll through the plans and Always on laps three times.
- **Before you call**: heading and five questions as native details. A question's plus sign turns into a minus with a CSS transition when it opens.
- **Set something in motion**: large title with an orange streak band, email, address, phone and a brief form. The orange streak band grows from the heading's dot while the title words skid in from the right one after another.
- **Footer**: name and line, links, social links, the full-width wordmark and the legal line.

## Design

![#f4f4f5](https://img.shields.io/badge/-%23f4f4f5-f4f4f5?style=flat-square) page ground, and the nav bar once you scroll (at 90%)  
![#e3e3e5](https://img.shields.io/badge/-%23e3e3e5-e3e3e5?style=flat-square) the two light cards (practice and quotes), contact section ground, photo placeholders and the footer wordmark  
![#0c0c0d](https://img.shields.io/badge/-%230c0c0d-0c0c0d?style=flat-square) text, dark cards, the tempo, lab and footer bands, the menu overlay and hairlines  
![#5f5f64](https://img.shields.io/badge/-%235f5f64-5f5f64?style=flat-square) small secondary text, such as card notes, step texts and contact details  
![#ff4d1a](https://img.shields.io/badge/-%23ff4d1a-ff4d1a?style=flat-square) the accent: dots, starburst, runners, method playhead, live step number, link hover and the outlined buttons' dot  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) the white pill button and text on dark surfaces  
![#7b7b80](https://img.shields.io/badge/-%237b7b80-7b7b80?style=flat-square) the quiet half of the opening statement and of the main quote  
![#a3a3a8](https://img.shields.io/badge/-%23a3a3a8-a3a3a8?style=flat-square) small text on black cards, the dark bands and the footer

**Geist**: everything except display titles: medium-weight headings, regular body text, buttons, labels and form fields. **TikTok Sans**: light-weight (300) display type with a width axis: the five project titles and the footer wordmark (Google Fonts). The opening statement is indented on a 12-column grid, with a starburst at its start. Most sections then open with a split head: heading left, short intro right. Cards and tiles are rounded, buttons are pills. The four practice cards form a staggered row with every second one lower, and lab tiles stagger the middle column. Work and engagement are hairline-ruled rows. Dark bands (tempo, lab, footer) alternate with light sections, and a wordmark spans the footer.

## Questions

**Can it work as a video production website template for a creative studio?**  
Yes. Rename the practice cards to your services and the five projects become sizzle reels, brand films or shorts. A creative studio website template needs real work, so swap the stock photos for stills of your films. Without fixed engagements, delete the engage section, its script and the Engage entries in the header and menu.

**Where does the project form send its messages?**  
Nowhere yet. A client enters a name, an email and a message, the page answers with a thank-you note and clears the fields, and nothing leaves the browser. AGENTS.md has the steps for Netlify Forms or Formspree. You may also drop the form for the email link. Reword the note too: it promises a reply within two working days.

**Can a studio get its own site of this kind without touching code?**  
Yes, through [8B's AI website builder](https://8b.com/). Describe your studio in a sentence and the engine drafts a different site, not this template. Nobody pays to design or restyle. Pro runs $9 a month billed yearly and adds hosting with SSL for publishing, a complete HTML export, and AI editing in chat. Claude and ChatGPT host it as well.

## Is it the right base?

It suits a studio that sells fixed engagements, wants a monochrome look with one hot accent and can supply five real projects. A general design studio is closer to [another studio layout](https://8b.com/templates/onda/). This light version delivers the grey-and-orange look and streaking motion with no animation framework or CDN, at about 29 KB of gzipped code against 75 KB for the GSAP edition. Its fragile spot is the method section, a sticky full-screen stage that can crop a step on very short screens.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, email, phone, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/motion-design-studio-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 114 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container queries, container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 93 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
