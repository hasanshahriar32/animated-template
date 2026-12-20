# Free HTML watch repair website template with scroll animations and no libraries

Watch repair website template, a free one-page HTML file for the bench of a workshop that services, repairs and restores watches and accepts them by post. Inside are a bench log, a seven step service, prices, care plans and a ticket form, set in white type on near black with one pale green accent. No JavaScript libraries; AGENTS.md is included.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/watch-repair-website-template/)** · **[Use this template](https://github.com/new?template_name=watch-repair-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/watch-repair-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/mainspring/)**

<a href="https://8bsite.github.io/watch-repair-website-template/"><img src="previews/desktop.png" alt="Watch repair website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/watch-repair-website-template/"><img src="previews/phone.png" alt="Watch repair website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/watch-repair-website-template/"><img src="previews/scroll.gif" alt="Watch repair website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/watch-repair-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/watch-repair-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/watch-repair-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/watch-repair-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make it the site for <my watch workshop: name, city, year founded, services with from prices and times, watchmakers, how people post a watch, care plans, guarantee, hours, address, phone, email>. Replace first the name, prices, bench log, reviews and photos. Keep the section ids, the data-8b-section, data-8b-motion and data-8b-box attributes and the seven steps and service rows. Split the new name across the two wordmark lines and set both --len values. Ask me for missing facts; never invent prices, reviews or contacts.
```

If you vibe code the site, a watch repair website template like this one does well in Claude Code or in Codex, or in Cursor (Grok Build), once the agent is handed what only your bench knows: prices, turnaround times, guarantee terms, postal insurance, hours and team. The demo makes all of them up, reviews and the 3,100 watches included. Split the new name over both wordmark lines and set each --len. Give the agent this page's DESIGN.md, written in the [DESIGN.md file format](https://8b.com/templates/design-md/), so new sections keep the style.

No agent? Click **[Use this template](https://github.com/new?template_name=watch-repair-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed top bar: wordmark, a clock for the workshop's city, an On the bench count and a menu button; hides on scroll down; full-screen menu with ten links. Scrolling down hides the header bar and scrolling back up returns it; the menu is a native popover that covers the whole screen.
- **Main spring**: two screens: a giant split wordmark over a turning movement photo, a head watchmaker card with open slots and a price, an intro and a rating; then a statement beside a round photo window. On load the wordmark, card and texts rise in while the movement photo turns slowly; on scroll the two wordmark halves slide apart, the card rises faster than the page, the photo closes into a round window beside the statement and the statement lights word by word.
- **On the bench this season.**: six finished watches in three staggered columns, each with a photo, an age and a came-in and went-home log. On screens wider than 900 px the three columns drift into a stagger as the section reaches mid screen, and each photo goes from grey and dim to full colour as it crosses the reading line; phones keep one column with the colour change.
- **Bench rules**: five house rules as large two-tone statements beside a sticky heading. Every house rule lights up word by word, turning from grey to white while it passes across the screen.
- **A full service, in seven steps.**: seven numbered service steps, each with a photo and text, that open one after another like a row of drawers. Pinned: the seven steps become narrow strips and the scroll opens them one at a time, each widening as the one before folds back to its number.
- **Services and prices.**: seven services with a from price, a description and a turnaround time, beside a sticky frame of photos. The row at the reading line stays lit while the others dim, and the sticky frame wipes up to that row's photo.
- **Three watchmakers, one bench.**: three watchmakers in staggered portraits, each with a role, a specialty and a quote. Each portrait is uncovered from left to right, then the name, role, specialty and quote rise one after another.
- **Post it to us. Most people do.**: mail-in route: an introduction and four numbered stops on one horizontal track with a growing hairline. Pinned: the track slides sideways through the intro and the four stops while a hairline under it grows to full width.
- **Care plans for one watch or forty.**: three care plans with a three-hand or chronograph price switch, and a call strip. The heading and each plan card's contents rise into place and the small portrait is uncovered; the price switch needs no script.
- **640 reviews. Six of them here.**: six customer quotes in a zig-zag list, read one at a time. Each quote is full size and lit at the middle of the screen and shrinks to 42 percent (76 percent on phones) and dims with distance.
- **Questions asked at the counter.**: seven questions and answers (native details elements) beside a sticky aside with a lit lead and a phone link. The heading rises and the aside's lead lights word by word; each plus mark turns when its question opens.
- **Bring it in, or post it.**: contact details, a photo and a repair ticket form, with the wordmark repeated below. The closing wordmark's two lines come in from the left and from the right and lock together as the mark crosses the screen, and the photo is uncovered.
- **Footer**: footer: wordmark, six section links, two social links, copyright with legal links.

## Design

![#070707](https://img.shields.io/badge/-%23070707-070707?style=flat-square) page ground, the solid bar and menu overlay, and the tint of the veil over the opening photo  
![#f2f2ef](https://img.shields.io/badge/-%23f2f2ef-f2f2ef?style=flat-square) lit text, the primary button fill, the active plan switch option and the fill of the second button on hover  
![#a3a3a3](https://img.shields.io/badge/-%23a3a3a3-a3a3a3?style=flat-square) the quiet half of two-tone text, secondary copy, menu links at rest and the lower wordmark half  
![#000000](https://img.shields.io/badge/-%23000000-000000?style=flat-square) black card and panel surfaces, badges, the opening photo's backing and text on the light button  
![#272727](https://img.shields.io/badge/-%23272727-272727?style=flat-square) hairlines between sections, the two side rails, card, button and field borders  
![#c4efa2](https://img.shields.io/badge/-%23c4efa2-c4efa2?style=flat-square) the one accent: open bench slots, button hover fill, focus rings, selection, the Most chosen tag, step labels and the form's status line  
![#7a7a7a](https://img.shields.io/badge/-%237a7a7a-7a7a7a?style=flat-square) words a statement has not yet lit, service rows that are not at the reading line and the closed ticks of the slot meter  
![#151515](https://img.shields.io/badge/-%23151515-151515?style=flat-square) form fields at rest, photo backgrounds and the hover tone of the price line on the opening card

**Mozilla Text**: the only family, weights 400 to 700: the giant wordmark in bold uppercase, semibold headings and statements, regular 16px body and medium 13px labels (Google Fonts). A 12 column grid in a 1136px column between two fixed hairline rails. Section headings start at the fourth column; the rules and questions pair a sticky aside on the left with a list from the sixth, and the prices pair a sticky photo frame with their rows. Bench cards sit in three staggered columns on black surfaces with 1px borders. Corners are square. At 900px and below the sections stack in one column.

## Questions

**Is this watch repair template free, and can it sell watches?**  
Yes, the MIT license covers it, so it costs nothing: one index.html plus AGENTS.md, no build step and no CMS. The page weighs about 30 KB gzipped with no JavaScript libraries, against about 74 KB for the GSAP build. There is no catalogue or basket; someone selling watches should look at the [jewellery store](https://8b.com/templates/oriel/) page.

**Can a clock repairer, jeweller or other trade use it?**  
Yes. Replace the services, bench log and team: it already lists carriage clocks, pocket watches and visits to longcase clocks. A jeweller who makes pieces rather than repairs them may prefer the [goldsmith's studio](https://8b.com/templates/rifuso/) page.

**Where does the repair ticket form send its messages?**  
Nowhere yet. The repair ticket form wants a name and an email, but index.html has no handler: no ticket leaves the page and the thank-you message stays hidden. Only index.gsap.html displays it. To receive tickets, connect Formspree or Netlify Forms by following the AGENTS.md steps, or take the form out and leave the phone and email links.

## Is it the right base?

It suits a workshop that quotes a fixed price, works by hand and takes work by post. A shop that sells watches needs a catalogue and basket, which this page lacks, and a business that lists lots for sale is closer to the [auction house](https://8b.com/templates/pellbridge/) design. The weak spot is length: the steps and the mail-in route are long pinned stretches, and fewer than seven steps means editing their CSS. No coder at hand? 8B's builder turns a sentence into a new site.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/watch-repair-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 121 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 105 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
