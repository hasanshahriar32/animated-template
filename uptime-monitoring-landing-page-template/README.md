# Free HTML uptime monitoring landing page template with scroll animations and no libraries

Uptime monitoring landing page template: free HTML, all in one file, for a monitoring and on-call service: an incident replay, a ring of 16 check regions, five monitor types, an on-call rota, a status page and three plans. Black, white and one yellow accent. No JavaScript library, and Claude Code, Codex or Cursor can rework it by following AGENTS.md.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/uptime-monitoring-landing-page-template/)** · **[Use this template](https://github.com/new?template_name=uptime-monitoring-landing-page-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/uptime-monitoring-landing-page-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/quietpage/)**

<a href="https://8bsite.github.io/uptime-monitoring-landing-page-template/"><img src="previews/desktop.png" alt="Uptime monitoring website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/uptime-monitoring-landing-page-template/"><img src="previews/phone.png" alt="Uptime monitoring website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/uptime-monitoring-landing-page-template/"><img src="previews/scroll.gif" alt="Uptime monitoring website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/uptime-monitoring-landing-page-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/uptime-monitoring-landing-page-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/uptime-monitoring-landing-page-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/uptime-monitoring-landing-page-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my service: what it monitors, who for, check intervals, regions, plans with prices, sign-up link, company name, address, support email>. Replace first the brand word, the replay, region list, customers, prices and photos. Keep the section ids, the 16 cities with their --i numbers, five replay steps and five log rows, and set --len and --footer-len to the new name's length. Ask me for missing facts and never invent uptime figures, customers, certifications or contacts.
```

If you vibe code the site, this uptime monitoring website template, which Claude Code, Codex or Cursor can take over, moves quickest once the agent has the details that only your service knows: what gets monitored, check intervals, regions, plan prices, data retention and contacts. In the demo all of those are made up, and so are the customers and photos. Swap the brand word on every line, leave the section ids alone, and if you build in React, have the agent begin from the [Next.js landing page](https://8b.com/templates/nextjs-landing-page/) project in the download.

No agent? Click **[Use this template](https://github.com/new?template_name=uptime-monitoring-landing-page-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: black bar with a logo mark and word, six section links, a Start free button and, on phones, a full-screen menu.
- **Downtime found by you. Not by your users.**: first screen with an incident replay panel, then a white sheet with three words (Down, Paged, Fixed) and a claim. On load the title, lead, facts, buttons and replay panel rise in, the response graph drifts in a loop and a yellow light sweeps the facts line; on scroll the replay steps fill, the red pill and spike turn green and the white sheet widens while Down, Paged and Fixed turn from grey to ink.
- **Checked from 16 cities. Every 30 seconds.**: black card with a ring of 16 city codes, a sweeping hand and the rule for when a page goes out. Pinned: a hand turns once round the ring of 16 cities, lighting each, while Paris and Frankfurt turn red and the centre switches to the alert line before returning to green.
- **Five things that break. Usually at night.**: five monitor cards (websites, APIs, cron jobs, SSL and domains, ports and ping) with a type index that follows the reading. A rail fills as the five cards pass, and the name of the card in view swells from weight 400 to 800 in an index beside it; each result list is revealed left to right once.
- **One person on call. Everyone else asleep.**: photo of a lit window, a weekly on-call rota table and an escalation ladder. The rota bars extend from their left edge one after another and each ladder row is revealed left to right, once.
- **A status page your customers believe.**: a customer status page shown in a frame that zooms out from one red day to ninety days. The sample status page starts magnified on its single red day and scales down to all four components and ninety days as the frame rises.
- **Small teams. No night shift.**: four customer cards that slide sideways as one horizontal track. Pinned: the section holds while the four customer cards slide sideways as one row, for as long as the row is wider than the screen.
- **Alerts go where your team already is.**: twelve alert channels as a grid of dark tiles. The twelve alert tiles rise and settle in a diagonal wave once as the grid arrives.
- **Four minutes to your first check.**: three stacked step cards: paste a URL, choose who wakes up, go to sleep. Each of the three step cards holds under the bar while the next slides over it, and the covered card shrinks to 0.92.
- **Questions small teams ask.**: six questions and answers in native details elements. Each question row is revealed left to right once; the answers open and close without JavaScript.
- **Priced for teams, not enterprises.**: three plans (Free, Team, Business) with a yellow middle plan. The three plans arrive piled on the yellow middle plan with opposing tilts and spread into their columns; the ticks of each feature list extend from the left.
- **Talk to someone who has been paged.**: contact text with an email link and a form with name, email, team size and message. The heading, lead, email and reply note rise in one after another, once.
- **Footer**: logo, one line, three link columns, office address, legal links and a full-width wordmark. The logo word is copied into a full-width yellow wordmark whose letters spread from a tight cluster at the centre as the last screen arrives.

## Design

![#0a0a0b](https://img.shields.io/badge/-%230a0a0b-0a0a0b?style=flat-square) ink: first screen, region card, status, alert and pricing grounds, footer, text on light grounds, the dark button  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) paper: page ground, the white sheet under the first screen, light text on dark grounds, field backgrounds  
![#8c8c8c](https://img.shields.io/badge/-%238c8c8c-8c8c8c?style=flat-square) quiet grey: pending steps, secondary text and labels on dark grounds, field borders, the dimmed start of the three display words  
![#595959](https://img.shields.io/badge/-%23595959-595959?style=flat-square) secondary text on light grounds: leads, FAQ answers, roles, captions  
![#ffe500](https://img.shields.io/badge/-%23ffe500-ffe500?style=flat-square) the one accent: primary buttons, the live step, the Now bar, the Team plan card, the second setup card, the ticks, the footer wordmark  
![#e6e6e6](https://img.shields.io/badge/-%23e6e6e6-e6e6e6?style=flat-square) grey grounds: the on-call and FAQ sections, the third setup card, the story cards  
![#161617](https://img.shields.io/badge/-%23161617-161617?style=flat-square) raised dark panels: replay, monitor cards, alert tiles, plan cards  
![#2c2c2e](https://img.shields.io/badge/-%232c2c2e-2c2c2e?style=flat-square) hairlines and borders on dark grounds, idle region dots, the step rail  
![#22d37a](https://img.shields.io/badge/-%2322d37a-22d37a?style=flat-square) status up: healthy regions, done steps, passing rows, the websites marker, the status page strips and bar  
![#ff5a47](https://img.shields.io/badge/-%23ff5a47-ff5a47?style=flat-square) status down: the failing pill, the outage spike, the two failing regions, the red day  
![#ffaa2b](https://img.shields.io/badge/-%23ffaa2b-ffaa2b?style=flat-square) status warning: the certificate row, the degraded day, the SSL and domains marker  
![#3d6df2](https://img.shields.io/badge/-%233d6df2-3d6df2?style=flat-square) focus rings and the APIs marker  
![#b48cff](https://img.shields.io/badge/-%23b48cff-b48cff?style=flat-square) the cron jobs marker  
![#d0d0d0](https://img.shields.io/badge/-%23d0d0d0-d0d0d0?style=flat-square) hairlines on light grounds, the rota grid, the rail of the monitor index, the empty photo frame  
![#ff7ad9](https://img.shields.io/badge/-%23ff7ad9-ff7ad9?style=flat-square) the ports and ping marker

**Beiruti**: display voice: weight 800 narrow capitals for headings, single words, card names, prices, the logo word and the footer wordmark; its weight axis (400 to 800) is animated on the monitor names. **Mozilla Text**: everything else: 17px regular body, semibold 16px facts and buttons, 12px tracked capital labels, readouts (Google Fonts). Full-width sections alternate black grounds with white or grey ones, inside a 1240px column. Large cards with 56px corners hold whole compositions: the black region ring, the three setup steps, the status page frame. Headings are heavy narrow capitals in two tones, the second half dimmed. The product is shown as readouts, never screenshots: a replay panel, monitor cards with four result rows, a rota table, 90 day strips. Dark panels share one hairline border.

## Questions

**Where do the messages from the team size and message form end up?**  
Nowhere. In index.html the browser requires a name and a valid work email, and then the form posts back to the page address without any thank-you line. index.gsap.html intercepts the post and displays a thank-you, yet sends nothing too. Wire up Formspree or Netlify Forms in either file, and replace the placeholder address.

**How do the replay and the region ring behave for visitors on an old browser or with reduced motion?**  
Monitor cards animate on scroll in Safari 26.2, Firefox 159, and Chrome and Edge 138, or newer. Any other browser, reduced motion or JavaScript off gives a static layout: stories in a grid, setup cards stacked, a still ring, the replay at red, no monitor index or footer wordmark. Hover fills run and the menu is a native popover.

**Can I get a monitoring site like this without touching code?**  
Yes. Give one sentence about your uptime product to [8B's AI website builder](https://8b.com/); its site has a look of its own, not this page's. Designing and restyling are free, while going live needs Pro, billed yearly at $9 a month, with SSL hosting, chat-based AI edits and a full HTML export. The builder runs inside Claude and ChatGPT as well.

## Is it the right base?

This template suits a small-team monitoring, status page or incident product that wants to sound calm and exact. A consumer product with an account and charts sits closer to the [personal finance app](https://8b.com/templates/allot/) page. If you also need a docs area, a blog or a login, you will want several pages. Its soft spot is the contact form: messages go nowhere until you plug in a form service. To skip coding, 8B's builder can design a different site from a sentence.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, email, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/uptime-monitoring-landing-page-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 132 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 116 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
