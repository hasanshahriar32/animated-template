# Free HTML home care website template with scroll animations and no libraries

This home care website template is a single free HTML file for a small agency whose same few carers visit older people at home. Six timed visits, two carers, dated visit notes, a terms table and a call back form sit in white and soft ink with one pale yellow accent. CSS and a small script move it, no libraries.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/home-care-website-template/)** · **[Use this template](https://github.com/new?template_name=home-care-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/home-care-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/linnet/)**

<a href="https://8bsite.github.io/home-care-website-template/"><img src="previews/desktop.png" alt="Home care website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/home-care-website-template/"><img src="previews/phone.png" alt="Home care website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/home-care-website-template/"><img src="previews/scroll.gif" alt="Home care website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/home-care-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/home-care-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/home-care-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/home-care-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my home care agency: area covered, kinds of visit, rates and terms, carer names, funding accepted, hours, regulator registration and contacts>. Replace the demo rates, neighbourhoods, carer names, visit notes and photos first. Keep the section ids and the data-8b-section, data-8b-motion, data-8b-items, data-8b-box, data-8b-copies and data-8b-bar attributes, exactly two portraits, and set the footer wordmark's --len to the new name's length. Ask me for missing facts and never invent prices, ratings, reviews or registration numbers.
```

When you vibe code the site, the agent needs the facts only the agency holds: rates, shortest visit, neighbourhoods, carer names, funding accepted, office hours and regulator details. Give them to this home care website template for Claude Code, and for Codex or Cursor (Grok Build), and the first draft lands fast. The pounds, VAT and Edinburgh streets are demo content. Keep the photo windows and the one yellow accent, and the page is one that [doesn't look AI generated](https://8b.com/templates/not-ai-generated/).

No agent? Click **[Use this template](https://github.com/new?template_name=home-care-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: floating ink pill: wordmark, four section links, Call us button; hides on scroll down; full-screen phone menu with six links and office hours. Scrolling down beyond 160px tucks the header pill away, and any scroll back up brings it back.
- **Help at home, at a gentler pace.**: two screens: a full-screen photo of a carer and an older woman with headline, phone button and three facts, then a hello with a close-up photo and a short intro. The first screen is held while the hello screen slides over it, and its photo insets into a rounded window and darkens as the cup photo rises and grows and the two hello lines slide in from opposite sides.
- **A day at home, visit by visit.**: six timed visit cards in a row held on screen while the ground turns from grey to pale yellow to night ink (demo: 08:00 to 21:00). Pinned for about one to two screens of scrolling, the six visit cards travel sideways while the ground turns from grey to pale yellow to night ink.
- **The same faces. Every visit.**: two regular carers: a crowd of grey tiles thins out until two remain and grow into the portraits (demo: Aileen and Tomasz). Held for about a screen and a fifth, a crowd of grey tiles drops away one by one until two remain, and those two grow into the carers' portraits and take their colour.
- **The first week, step by step.**: four numbered steps in a stepped list under a heading and a photo (demo: a phone call, a visit at home, meet your carers, the first visit). The photo eases from enlarged to rest, and the four steps rise in one after another once the list arrives.
- **A note after every visit. For the family, too.**: five dated visit notes read one at a time beside a sticky family quote with a portrait (demo: notes written by carers after each visit). Each visit note climbs from 30 percent to full opacity on reaching the screen's midpoint, while its marker line grows and darkens; on wide screens the family block stays held beside the list.
- **Carers who stay. Because we look after them, too.**: photo of a carer with an older woman, three pledges about how carers are treated, a quote and a Work with us button. The photo eases from enlarged to rest and the three pledges rise in one after another.
- **The small print, in large print.**: terms as a six-row table that grows from small print to large print (demo: rate, shortest visit, contract, travel, first visit, lateness). The terms table grows from about a third of its size (half on phones) to full size and from grey to ink as it comes up the screen.
- **Never far from your door.**: dark section with six huge neighbourhood names that drift past from alternate sides, each with a carer count. Each name drifts sideways on its own timeline, odd rows one way and even rows the other, and rests on the middle of the screen.
- **The practical answers.**: six questions and answers in native details elements beside a heading with a phone link. The six panels rise in one after another, and a plus turns to a minus when a panel opens.
- **Make room for a cup of tea.**: closing photo that widens to fill the screen with a call to action, then contact details and a call back form. The closing photo grows from an inset rounded frame to the full screen while the photo settles and the call to action rises.
- **Footer**: grey footer with a large faded wordmark, link columns, office details and the copyright line. The wordmark rises out of its blurred lower edge as the page ends.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page ground, cards on the grey sections, button text, and text on photos and the dark section  
![#232323](https://img.shields.io/badge/-%23232323-232323?style=flat-square) text, the floating header pill, primary buttons, time badges, and the night ground of the neighbourhoods section  
![#f3f3f2](https://img.shields.io/badge/-%23f3f3f2-f3f3f2?style=flat-square) quiet section grounds (visits, first week, carers, footer), question panels and the call back form  
![#686868](https://img.shields.io/badge/-%23686868-686868?style=flat-square) second half of each heading, secondary text, labels and notes on light grounds  
![#fbf3a4](https://img.shields.io/badge/-%23fbf3a4-fbf3a4?style=flat-square) the one accent: the first screen's italic word and full stop, button hover fills, the midday ground behind the visit cards  
![#e1e1de](https://img.shields.io/badge/-%23e1e1de-e1e1de?style=flat-square) hairlines in the terms table, most of the anonymous tiles, photo placeholders and the note markers before and after their turn  
![#cbcbc7](https://img.shields.io/badge/-%23cbcbc7-cbcbc7?style=flat-square) rules between the first-week steps and the pledges, and the darker anonymous tiles  
![#a9a9a5](https://img.shields.io/badge/-%23a9a9a5-a9a9a5?style=flat-square) quiet text on the dark neighbourhoods section

**Radio Canada Big**: the one voice for headings and body: medium weight with tight tracking for headings, regular body text, and an italic for the first screen's accent word. **Bricolage Grotesque**: small condensed uppercase capitals at regular weight: header links, captions, time badges, field labels and meta lines (Google Fonts). One 1240px column on a white page, with sections alternating between white and a quiet grey ground and a dark neighbourhoods section. Most photos sit in rounded windows with 28px corners, and small labels are condensed capitals. Most sections share one heading pattern: a loud first phrase and a quieter second. The first-week steps are indented a little more each, and the neighbourhood names are huge, with every even row right aligned. A faded lower-case wordmark ends the footer.

## Questions

**Is this one of the free home care website templates, and can other visiting trades use it?**  
Yes. Its one index.html is MIT licensed and free for client work. The scroll motion runs without JavaScript libraries at 26 KB gzipped, against about 70 KB once GSAP and its libraries are added. Nurses or a visiting [foot-care practice](https://8b.com/templates/footnote/) can swap in their own visit cards. Fonts come from Google Fonts, photos from Unsplash.

**Where do messages from the call back form go?**  
Nowhere yet. The form in index.html has no action and no sending code, so pressing submit reloads the page. The GSAP page, index.gsap.html, displays a thank-you line after submit, but it posts nothing to anyone. Wire up Formspree, Netlify Forms or your own endpoint. A clinic that books slots may prefer the [physiotherapy clinic page with a booking request form](https://8b.com/templates/zero-to-ninety/).

**Could the agency get a similar site without any coding?**  
Yes. Write a sentence about your agency for [8B's AI website builder](https://8b.com/) and its new design will not be this template; it picks a look itself. Pro, a yearly bill of $9 a month, brings hosting with SSL for publishing, chat AI edits and the full HTML export, while designing and restyling stay free. It works inside Claude and ChatGPT.

## Is it the right base?

This suits a small agency that wants a calm, plain-spoken page and can name its carers. Someone running a house for guests rather than visits would start from a [meditation and retreat house](https://8b.com/templates/tarn/) page instead. The weak spot is trust: no regulator number, inspection rating or insurance statement is in the file, so add only what your own documents prove. Booking is a call back form, not a calendar.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/home-care-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 99 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 84 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
