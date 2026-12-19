# Free HTML sauna website template with scroll animations and no libraries

Sauna website template in a single free HTML file, made for a bathhouse or lakeside day spa: a three-step round, four rooms with temperatures, three timed passes and a request form. Near-black ground, copper and lake blue, a light serif, and fog rising over the first photo, all in CSS, no libraries. Claude Code or Codex can follow AGENTS.md.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/sauna-website-template/)** · **[Use this template](https://github.com/new?template_name=sauna-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/sauna-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/brume/)**

<a href="https://8bsite.github.io/sauna-website-template/"><img src="previews/desktop.png" alt="Sauna website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/sauna-website-template/"><img src="previews/phone.png" alt="Sauna website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/sauna-website-template/"><img src="previews/scroll.gif" alt="Sauna website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/sauna-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/sauna-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/sauna-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/sauna-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my bathhouse: name, place, water, rooms with temperatures and seats, passes with hours and prices, menu, opening days, rules, contacts>. Replace the name, readings, passes and room facts. Motion is CSS scroll-driven animation plus the inline kit: keep the gate script, section ids, the classes AGENTS.md lists, pass hours between 8 and 22, each temperature value with its line end; set each --len; add no animation library. Never invent prices, hours, health advice or contacts; ask me.
```

A sauna website template aimed at Claude Code, Cursor or Codex gets built quickest by vibe coding once the agent has been handed what only the bathhouse knows, namely room temperatures and seats, pass hours and prices, menu, opening days, rules and address. The demo made up every one of them, the lake and the village included. The agent should swap the name in every letter case, rewrite the five statement lines and reset each --len. Pass hours must stay inside the 08 to 22 axis. Cursor can also open the nextjs folder, a [Next.js template for Cursor](https://8b.com/templates/nextjs-for-ai-agents/) that it reads through its own AGENTS.md.

No agent? Click **[Use this template](https://github.com/new?template_name=sauna-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed bar with a three-bar mark and wordmark, five section links, a Book a day button and a menu button with an overlay. The bar turns solid after 80px of scroll, hides itself once you pass 160px of downward scrolling and reappears with any upward move; on screens narrower than 1024px, the menu button covers the page with a full-screen overlay.
- **Heat, cold, and the quiet after.**: two screens: a lake under fog with the headline, intro, two actions and live-looking readings; then a warm rest room, a three-line heading and three floating photos. On load the lake photo settles from a slight zoom, three fog patches drift sideways in a loop and the headline rises in. On scroll the lake photo holds still while the text leaves, a fog veil climbs over it and a rest-room photo comes up from the dark, then the three small photos rise at different speeds.
- **One round, three temperatures**: three steps of one round (heat, cold, rest) beside a held photo frame that opens into each in turn. A frame of three photos in thirds stays beside the steps: the heat photo widens over the others under a copper tint, wipes away to the cold photo under a blue tint, which wipes away to the rest photo, and the thirds return.
- **Four rooms, coldest to hottest**: four rooms coldest to hottest as rows, each with a temperature, a line that runs out to it, text, facts and a photo. Each row's temperature line draws out to its value as the row arrives, and the section ground shifts from blue-black to brown-black across the four rooms.
- **Water on the stones. A breath of heat rolls off the ceiling and the room goes quiet.**: a five-line statement over a dark photo; a glow rises through it and the lines swell in weight. A copper glow rises through the five lines, and from the bottom line up each swells from weight 300 to 560 and turns copper before settling back.
- **The fifth room has no walls**: a wide photo of the boardwalk into fog beside a heading, a paragraph and four facts. The wide photo slides down 10% of its height inside its frame as it scrolls into view, and the paragraph and four facts fade up in turn.
- **A day at Brume, mist to lanterns**: six hours of the day over a held lake photo that goes from morning mist to night; the hour at the middle of the screen lights up. Pinned: the held morning-mist photo cross-fades to a night cabin as the six hours pass, with a blue dawn tint fading out and a copper dusk tint fading in and out; the hour near the middle of the screen turns copper.
- **The long table by the stove**: a menu of five dishes with prices drawn between hairlines, beside three photos. The five menu rules draw across when they arrive, the intro line fades up and the three photos slide down into their frames.
- **A house built for the weather**: a photo of the bathhouse cut into vertical boards that slide into line, beside two paragraphs and a link. The photo is cut into ten vertical boards, six under 700px wide; alternate boards slide in from opposite directions and meet in line, and the two paragraphs fade up.
- **Choose your hours**: three timed passes on an 08-22 time axis with a marker that sweeps across and lights the pass it is inside. A copper marker sweeps across the 08 to 22 axis as you scroll, and each pass whose hours contain the marker lights its band and name in copper.
- **Before your first round**: six questions in native details elements beside a heading. The six questions fade up one after another when the list arrives, and each plus turns into a minus as its answer opens.
- **Forty minutes from the city**: how to get there and contact details beside a day-request form, closed by a large name that condenses out of mist. The closing name is split into letters that start spread apart and faint, blurred on wide screens with a mouse, and gather into the word as you scroll.
- **Footer**: a Book a day line, four columns (links, address, hours, contact), and a base line with readings, the copyright and a Top link. The rule beside the Book a day line draws across when it arrives.

## Design

![#0b0906](https://img.shields.io/badge/-%230b0906-0b0906?style=flat-square) page ground, the menu overlay, the solid header, text on a filled button when hovered  
![#dcd8d1](https://img.shields.io/badge/-%23dcd8d1-dcd8d1?style=flat-square) body and heading text, button borders and hover fills, focus outlines, fog patches  
![#9a948a](https://img.shields.io/badge/-%239a948a-9a948a?style=flat-square) section rails, field labels, captions, small notes, form field underlines  
![#2b2620](https://img.shields.io/badge/-%232b2620-2b2620?style=flat-square) hairlines between steps, dishes, questions and passes; borders of the form panel and menu button  
![#d0703f](https://img.shields.io/badge/-%23d0703f-d0703f?style=flat-square) copper for heat: hot readings and temperatures, step meta, line ends, the lit hour, open pass bands, the pass marker, the statement glow  
![#8fb2b8](https://img.shields.io/badge/-%238fb2b8-8fb2b8?style=flat-square) lake blue for cold: cold readings and temperatures, the start of the temperature lines, the cold and dawn tints, one fog patch  
![#15120e](https://img.shields.io/badge/-%2315120e-15120e?style=flat-square) the request form panel, photo placeholders and the dropdown option backgrounds  
![#091114](https://img.shields.io/badge/-%23091114-091114?style=flat-square) cold end of the sauna section's ground, a blue-black  
![#1b0d07](https://img.shields.io/badge/-%231b0d07-1b0d07?style=flat-square) hot end of the sauna section's ground, a brown-black

**Source Serif 4**: the only typeface, variable weights 300 to 600: light headings, regular body text, and medium uppercase tracked labels, buttons and rails (Google Fonts). A narrow rail on the left carries a vertical uppercase label for most sections and stays in view while the section scrolls; content sits to its right. Headings are stacked in two or three lines with the second indented. Full-bleed scenes alternate with ruled lists: four sauna rows, five dishes, three passes and six questions, divided by hairlines. Corners are square throughout, and the photos are dark and warm.

## Questions

**How do I turn the request form into real bookings?**  
Out of the box nothing is sent. The form asks for a date, a name and an email, then displays a thank-you line and empties itself. AGENTS.md has the steps for connecting Formspree or Netlify Forms; or send the Book buttons to the system holding your calendar. Reword the thank-you line too: it promises emailed confirmation within hours.

**Could a bathhouse owner have a sauna site of this kind and never open the code?**  
Yes, through [8B's AI website builder](https://8b.com/). Type one sentence about the sauna and its engine designs an entirely different site, never a copy of this one. Designing and restyling are free. Pro costs $9 a month billed yearly and covers hosted publishing with SSL, AI edits in chat and the full HTML export. It runs inside Claude and ChatGPT too.

**What in index.html stops working if I edit it?**  
Leave alone the section ids, the gate script, every class named in AGENTS.md, and the attributes data-8b-section and data-8b-motion. Pass data-from and data-to stay between 8 and 22. A room's temperature value sets its line at rest, and its inline line end, 100 minus the value in percent, sets it while the motion runs: change both.

## Is it the right base?

As a sauna website template it fits one venue with water nearby, a few rooms of different character and entry sold by the hour. A coach selling a course or a studio with a teacher fits the [studio and course](https://8b.com/templates/senti/) template better. This light build carries no animation library; the GSAP version weighs 75 KB gzipped to this one's 27 KB, and adds four more requests. Booking is the thin part: the form is a request, with no calendar of free slots.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/sauna-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 110 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 91 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
