# Free HTML equestrian website template with scroll animations and no libraries

Equestrian website template for a riding school or livery yard: a free HTML file for an AI agent to rework around your stables, with four training grounds, a five stage method, six school horses, three priced rides, a livery table and an enquiry form. Pale sand and dark olive, one grotesque typeface, no JavaScript libraries, 43 KB gzipped.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/equestrian-website-template/)** · **[Use this template](https://github.com/new?template_name=equestrian-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/equestrian-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/marram/)**

<a href="https://8bsite.github.io/equestrian-website-template/"><img src="previews/desktop.png" alt="Equestrian website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/equestrian-website-template/"><img src="previews/phone.png" alt="Equestrian website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/equestrian-website-template/"><img src="previews/scroll.gif" alt="Equestrian website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/equestrian-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/equestrian-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/equestrian-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/equestrian-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my riding school or livery yard: name, grounds, horses, rides with durations and prices, livery packages, clinics and hire rates, address, hours>. Replace the brand name first and set the wordmark's --len to its letter count, then horses, prices, dates and contacts. Keep the ids, the data-8b-section, data-8b-motion, data-8b-items and data-8b-split attributes and the counts the CSS pairs: four grounds, five steps, seven livery rows. Ask me for missing facts; never invent prices, hours, addresses or contacts.
```

Feeding the real facts to the agent is what makes an equestrian website template for Claude Code quick to adapt: the horses with breeds and ages, ride durations and prices, livery rates, clinic dates, hours and address. When you vibe code the yard's site, ask for the wordmark's --len to be set to match how many letters the new name has, and for the four grounds, five steps and seven livery rows to stay paired with their CSS. The weight limit, wind rule and ages in the demo are invented.

No agent? Click **[Use this template](https://github.com/new?template_name=equestrian-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: top bar: wordmark, six section links, a menu button; on wide screens the bar hides while scrolling down and returns on scroll up. On wide screens the header bar hides above the page while you scroll down and drops back in on the way up.
- **Ride Where the Land Runs Out**: two screens: a beach photo with a ray burst, headline and buttons, then a figure caption and a short panel about the yard. Pinned for about one screen of scroll: the photo closes into a framed plate, a warm ground appears around it and 56 rays turn, tighten and fold into the ticks of a rule; on load the headline lines rise and the photo breathes slowly.
- **Four Grounds, One Seat**: four training grounds: a sticky photo plate that changes with each tile, and four tiles with two-line names and a paragraph. As each of the four tiles passes, the next photo wipes up over the last from the bottom edge, and the tile in the middle of the screen takes ink on its second line.
- **From First Sit to Open Sand**: five stages of a rider's progress beside a sticky photo with dashed rings that widen. As the list passes, the five dashed rings open from the smallest, a dot rides out onto each, the spine grows and each step number fills.
- **Six to Begin With**: six school horses as portrait cards on a track that slides sideways while the band stays on screen. Pinned in place while the row of six horse portraits slides left, covering the extra width of the row beyond the screen edge; each horse changes from greyscale to colour once it crosses the centre line.
- **Rides from the Yard**: three rides as cards with a title link, a line, a photo plate and a meta line with duration, stage and price. Every ride photo widens out of a narrow inset frame while it scrolls into view, and the heading and lead rise a single time.
- **Stabling for Your Own Horse**: table comparing three livery packages across seven rows, with a reading band that moves down the rows. A deep olive band travels down the seven rows and rests on the weekly prices, while a dot appears at the start of each row.
- **Visiting Riders**: photo, four dated clinics for visiting riders, three hire rates and a button. The photo opens from a narrow frame, and each dated row rises with a hairline drawn across above it.
- **The Coast Decides the Lesson**: a framed statement with a heading, one sentence whose words fill with ink, a line for whom it is for and two buttons. Eight registration marks close in from beyond the frame while the words of the sentence turn from sand to ink in reading order.
- **Before Your First Ride**: six questions and answers as native details elements. The heading, lead and each question rise once; a CSS transition flips the plus sign of an opened question to a minus.
- **Visit the Yard**: heading with a ray burst, address, phone, email and hours, and an enquiry form. A 40 ray burst behind the heading turns into place and each ray draws outward; the form and the address do not move.
- **Footer**: dark footer: mark, five links, a large wordmark, copyright and company line.

## Design

![#1c1c17](https://img.shields.io/badge/-%231c1c17-1c1c17?style=flat-square) the darkest ground: the header bar, the herd and livery sections and the footer  
![#26251c](https://img.shields.io/badge/-%2326251c-26251c?style=flat-square) ink for text, rules and form field lines on the light grounds, and the hover fill of buttons  
![#efede7](https://img.shields.io/badge/-%23efede7-efede7?style=flat-square) page ground of the light sections, the panel and caption laid over the opening photo, and the skip link  
![#dad6c8](https://img.shields.io/badge/-%23dad6c8-dad6c8?style=flat-square) sand fill of buttons and photo plates, and the sentence words of the statement before they fill with ink  
![#6b634a](https://img.shields.io/badge/-%236b634a-6b634a?style=flat-square) second voice on the light ground: lead paragraphs, captions, second lines of the grounds tiles and ride texts  
![#2a3220](https://img.shields.io/badge/-%232a3220-2a3220?style=flat-square) deep olive ground of the method and clinics sections and the livery reading band  
![#f34e30](https://img.shields.io/badge/-%23f34e30-f34e30?style=flat-square) the only accent: the arrow in the disc of the primary button  
![#f3f3f1](https://img.shields.io/badge/-%23f3f3f1-f3f3f1?style=flat-square) light text and lines on the dark grounds, the ray burst over the photo and the disc of the primary button  
![#a5b08f](https://img.shields.io/badge/-%23a5b08f-a5b08f?style=flat-square) sage secondary text on the olive method and clinics grounds  
![#a19f93](https://img.shields.io/badge/-%23a19f93-a19f93?style=flat-square) grey secondary text on the near-black herd and livery sections and the footer base line

**Asta Sans**: one typeface for everything, a variable font from weight 300 to 600: headings, lead lines and the ground and horse names at 400 with tight negative tracking, step and ride titles, the bar's wordmark and text links at 500, labels and buttons in small tracked capitals at 600, body text at 400 (Google Fonts). Full-width bands change between pale sand, near black and deep olive grounds under one side gutter of 20px to 48px. The opening is an edge-to-edge photo under a ray burst, then a split panel with a vertical figure caption. Grounds and method pair a sticky photo column with scrolling tiles; the herd is a row of portrait cards, rides are three plates, livery is a ruled table. Buttons are pills and step numbers circles; labels are small tracked capitals.

## Questions

**Can a livery-only yard or a trekking centre use it?**  
Yes. A livery-only yard can delete the rides and clinics and keep the grounds, the herd and the table; a trekking centre can cut the lessons and keep the rides. A business that [teaches on waves instead of horses](https://8b.com/templates/longshore-surf-school/) needs a different page.

**Are any libraries loaded, and how is the page treated by an older browser?**  
No JavaScript library is loaded; the page weighs 43 KB gzipped, where the GSAP build weighs 87 KB. Visitors see the scroll motion on Chrome and Edge 138, Firefox 159 or Safari 26.2 at minimum. Anything older, reduced motion or switched-off JavaScript, shows the finished layout, with the first ground photo only and the herd as a grid.

**Does the enquiry form send anything?**  
No. The enquiry posts back to this very page, so nothing is sent and no thank-you line shows, though the browser stops an empty name or bad email. The data-done and data-error messages show only in the GSAP build. AGENTS.md shows how to hook it to Formspree or Netlify Forms; keep the fields name, email, phone, topic and message.

## Is it the right base?

This template suits a school or yard that teaches in stages, sells rides by the hour and rents stabling by the week. A farm that sells picking days and jam suits a [pick-your-own farm site](https://8b.com/templates/pippin-row/) better, and a livery-only yard can cut the rides and clinics. Booking is the weak spot: until you connect a service, the enquiry form sends nothing. A rider who does not code can describe the yard to the 8B builder instead.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/equestrian-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 175 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.11 from jsDelivr, 155 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
