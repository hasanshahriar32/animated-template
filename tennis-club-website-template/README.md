# Free HTML tennis club website template with scroll animations and no libraries

This tennis club website template is a single free HTML page for a members' tennis club, with ways to play, ten courts, a club calendar, coaches, five membership prices, a clubhouse and a trial-hit form. The look is near-black with one brick orange, and no JavaScript libraries are used. AGENTS.md lets Claude Code, Codex or Cursor adapt it.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/tennis-club-website-template/)** · **[Use this template](https://github.com/new?template_name=tennis-club-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/tennis-club-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/kiln-lane/)**

<a href="https://8bsite.github.io/tennis-club-website-template/"><img src="previews/desktop.png" alt="Tennis club website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/tennis-club-website-template/"><img src="previews/phone.png" alt="Tennis club website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/tennis-club-website-template/"><img src="previews/scroll.gif" alt="Tennis club website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/tennis-club-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/tennis-club-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/tennis-club-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/tennis-club-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make it the site for <my club: sport, name, city, courts and surfaces, ways to play with times, coaches, membership types with yearly prices, bar hours, how members book, legal name>. Replace first the club name, history, courts, calendar, coaches, quotes and prices. Keep the section ids, the four member cards and the month cards in threes, and set each --len to the new text's character count. Ask me for missing facts; never invent prices, times, members, reviews or contacts.
```

If you vibe code the site, this tennis club website template, handed to Cursor (Grok Build), Claude Code or Codex, still needs facts only the club has: courts, times, coach names, yearly prices, bar hours and how members book. The demo invents all of them. Change the club name where it is set as display type and update each --len number to the new character count. The download also includes a Next.js build that pairs with Tailwind CSS v4; see these [Next.js animated template pages](https://8b.com/templates/animated-nextjs/) too.

No agent? Click **[Use this template](https://github.com/new?template_name=tennis-club-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: club name left, six anchor links and a Book a trial hit button; on phones a menu button opens a full-screen overlay. The bar slides up and away while you scroll down the page, then comes back on scroll up through the page script, while the phone menu is a native popover.
- **Kiln Lane**: two screens: a framed photo panel with the club name set huge and two buttons, then a clay-coloured screen with the club's origin statement, two photos and the court count. On load the framed panel opens and the two words of the name rise while the photo pans and a warm light sweeps across it; on scroll the panel shrinks and rounds, the words part to the edges, and a brick-orange screen opens from a narrow strip as two photos arrive from opposite sides and the statement darkens word by word.
- **Ways to play**: four ways to play, each a full-screen row with its own blurred photo ground, a large name and a time line. Four rows of about one and a quarter screens each: the blurred ground scales, the name block arrives from the right, rests mid-screen and leaves to the left, and the sharp photo tile travels faster than the page.
- **Ten courts and a wall**: a horizontal run of five court cards under the heading, with an outline word running the other way behind them. The section holds while the five cards run sideways, for a scroll distance equal to the track's overflow, and the outline word moves the opposite way.
- **A year on the brick**: six month cards in a three-column grid that closes up from staggered heights. On wide screens the three columns start at different heights and close into one grid as the section crosses the screen; on phones the month cards enter one by one, from the left and then the right in turn.
- **Coaches on court**: three coach portraits with name, role and one line each, the middle one set lower. Each card slides in from alternating sides with a short overshoot as it enters, and each photo drifts inside its frame as it passes.
- **Members talk**: four member quotes on light cards that stack and tilt, under a brick-orange band line. The band line arrives from the right, and the four quote cards stack: as the next one slides up, the card beneath tilts to alternating sides, shrinks and darkens, and the last card stays flat.
- **Membership**: five membership rows with who each is for, what it includes and the yearly price. Each price row slides in from alternating sides and its hairline draws from left to right, once as the row enters.
- **The kiln house**: a large photo and the clubhouse text with bar and kitchen hours, which swap sides as you scroll. The photo and the text start on each other's sides and cross as the section rises, moving side to side on wide screens and up and down on phones.
- **Questions**: five questions and answers as native details elements. Each row slides in and its hairline draws as it enters; the plus turns into a cross when a row opens, by a CSS transition.
- **Come and hit**: a light panel with email, phone, address and opening hours at its corners, an intro and a trial-hit form. The panel opens from a smaller rounded shape to full width as it rises, and the four corner facts move in with a fade; the form itself does not move.
- **Footer**: closing line, two link columns, the club name set across the full width, copyright and place. The club name set across the full width rises into place and its gradient settles as the footer scrolls in.

## Design

![#0b0b0a](https://img.shields.io/badge/-%230b0b0a-0b0b0a?style=flat-square) page ground; text on the orange screens, on the light cards and on the orange button  
![#f5f5f3](https://img.shields.io/badge/-%23f5f5f3-f5f5f3?style=flat-square) text on the dark ground, the fill of the member cards and of the contact panel, focus ring on dark  
![#df6234](https://img.shields.io/badge/-%23df6234-df6234?style=flat-square) the one accent: ground of the second opening screen and the members section, button fill, small labels, one dot, the glow over the first photo  
![#9d9d98](https://img.shields.io/badge/-%239d9d98-9d9d98?style=flat-square) secondary text: the paragraph beside the section headings, card lines, hours labels, footer text  
![#5a5a56](https://img.shields.io/badge/-%235a5a56-5a5a56?style=flat-square) labels, placeholders and small lines on the light cards and the contact panel  
![#1b1a18](https://img.shields.io/badge/-%231b1a18-1b1a18?style=flat-square) dark fill behind photos until they load and under the first photo panel

**Radio Canada Big**: the only typeface (variable, weights 400 to 700): uppercase medium-weight headings with tight tracking, 13px semibold uppercase labels, 17px regular body text, and the club name in bold uppercase (Google Fonts). A full-width dark page; wide sections use a 12-column grid with a 16 to 44px page gutter. Section heads pair a large uppercase heading at left with a short grey paragraph at right. Compositions change per section:a framed photo panel, full-screen rows, a sideways run of cards, a three-column month grid, three portraits with the middle one dropped, ruled price rows, and a light contact panel with corner facts. Photos have 10px corners, panels and the clubhouse photo 20px.

## Questions

**Is it free for a club, and does it load any libraries?**  
Yes. This tennis website template ships as a single index.html with the MIT license, around 26 KB gzipped and no JavaScript libraries; the motion is one tiny inline script beside CSS scroll-driven animations. The GSAP build, index.gsap.html, is about 73 KB with its four libraries. A youth football club can start from [a page built around age-group squads](https://8b.com/templates/kilnfield/).

**Does the contact form send anything?**  
No. The trial-hit form checks its fields natively but index.html gives it no handler: Send posts back to the page itself, nothing reaches you and no thank-you line shows, because only index.gsap.html wires up that line. Connect Netlify Forms or Formspree through the steps in AGENTS.md; or take the form off the page and keep just the email link.

**Can I have a club site like this without touching any code?**  
Yes: with [8B's AI website builder](https://8b.com/) you write one sentence about the club and it designs a different site, never a copy of this template. Free of charge are designing and restyling. Inside Claude and ChatGPT it runs as well. Billed yearly at $9 a month, Pro brings SSL hosting for publishing, the HTML export and chat-based AI edits.

## Is it the right base?

Choose this when the courts are the pitch: surfaces, seasons, coaches and prices carry the page. It is built for clay, a members' ladder and a bar, so a single pay-and-play court needs fewer sections. For a golf club that welcomes visiting players, [a links course layout](https://8b.com/templates/sandlow/) fits better. The weak spot is booking: there is no court calendar, and the form sends nothing until connected. For a club that skips code entirely, 8B's builder designs a different site out of a single sentence.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, email, phone, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/tennis-club-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 99 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 84 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
