# Free HTML chocolate website template with scroll animations and no libraries

Chocolate website template: a single free HTML page that an AI agent can reshape for a bean-to-bar maker, with six single-origin bars, four seasonal boxes, five rooms where a bar is made, a drinking chocolate counter and two classes. Near-black ground, one orange field and a light serif, with no JavaScript libraries: 28 KB gzipped.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/chocolate-website-template/)** · **[Use this template](https://github.com/new?template_name=chocolate-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/chocolate-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/merle-cacao/)**

<a href="https://8bsite.github.io/chocolate-website-template/"><img src="previews/desktop.png" alt="Chocolate website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/chocolate-website-template/"><img src="previews/phone.png" alt="Chocolate website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/chocolate-website-template/"><img src="previews/scroll.gif" alt="Chocolate website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/chocolate-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/chocolate-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/chocolate-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/chocolate-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my chocolate business: name, what I make, origins, seasonal boxes with prices, counter menu, classes, address, hours, how customers order>. Replace the brand name first and set --len on the opening title and the footer line to their character counts, then the farms, boxes, prices and contacts. Keep the ids and the data-8b attributes; six origins and four seasons are fixed in the CSS. Ask me for missing facts; never invent prices, sourcing claims, reviews, hours or contacts.
```

When this chocolate website template is handed to an agent in Codex, Claude Code or Cursor (Grok Build), the job goes most smoothly if the true details come first: farms and percentages, box fillings, prices, the counter menu, class times, address and hours. If you vibe code it, have the agent reset --len on the opening title and the footer line when the name changes, and keep the data-8b attributes. The page also links a [DESIGN.md file example](https://8b.com/templates/design-md/) that records its colours, type and motion.

No agent? Click **[Use this template](https://github.com/new?template_name=chocolate-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed top bar: a one-line delivery notice, wordmark with a two-bar mark, six section links and a Menu button on phones; hides on scroll down. Moving down the farms, boxes and rooms pushes the menu bar off the screen, moving up pulls it back, and after the first scroll its link row gets a dark backing.
- **Merle Cacao**: two screens: a black first screen with an intro line, two actions, the giant brand title and a sliding strip of five photo pairs; then an orange screen with a statement and three cards. On load the title, intro, actions and photo strip come in, then on scroll an orange column rises through the black screen and widens into the second one while the photo pairs split along their seams and the statement inks in word by word.
- **Six farms, six bars**: six farm bars as a list of names on the left and a sticky deck of six photo cards on the right (demo: Tumaco, Sambirano, Piura, Kilombero, Tabasco, Toledo). The farm name at the reading line lights while the others dim, and each time the line passes to the next farm the front photo of a sticky deck is dealt off up and to the left.
- **Four boxes a year**: four seasonal boxes as full-screen panels that slide over each other, each with a name, a photo card, a text, a reserve link and a bonbon count with its months. Four full-screen panels slide over each other: each box card rises from lying flat to upright while its fruit backdrop settles and the panel below shrinks and darkens.
- **Five rooms, one bar**: five numbered rows for the production rooms, each with a name, a text and a photo; an orange field fills the row at the reading line. An orange field fills the row at the reading line, turns its text dark and opens its photo from a slit, then drains as the next row takes over.
- **The counter**: drinking chocolate menu with six drinks and prices beside an intro and a tilted photo. Each word of the drinks heading brightens in turn, and the photo swings in from a tilt until it rests at its final angle.
- **Letters to the loft**: five customer letters on cards that pan sideways while the section holds. The section holds while the five letters pan sideways and the title drifts the other way; on phones the title stays.
- **Sit at the bench**: two class cards with photo, price, time, three bullet points and a booking button (demo: Tasting flight, Bonbon workshop). The heading words light up and each class photo arrives from a turn.
- **From the bench**: three columns: a note from the head chocolatier with a portrait, a large quote and two article cards. Three columns arrive at three speeds, with the articles climbing past the note, and the quote inks in word by word.
- **Good questions**: six questions as native details elements beside a heading and a write to us button. The heading words light up; answers open in place with the browser's own details behaviour and the plus mark turns.
- **Come to the loft**: orange screen: address in three large lines, opening hours, phone and email, a photo and a contact form. The three address lines arrive from alternate sides and close into one block while the photo drifts down inside its frame.
- **Footer**: footer: two link columns, a newsletter form, a photo, a large "Made in Leith" line and a legal row. The photo arrives from a turn and the large Made in Leith line slides in from the right and settles flush at the end of the page.

## Design

![#0b0a0a](https://img.shields.io/badge/-%230b0a0a-0b0a0a?style=flat-square) the near-black page ground, the three cards on the orange screen, and the text on the orange screens and on the hot button plates  
![#f2efec](https://img.shields.io/badge/-%23f2efec-f2efec?style=flat-square) main text, the light button plate on orange and the focus outline  
![#ff4e00](https://img.shields.io/badge/-%23ff4e00-ff4e00?style=flat-square) the one hot colour: the opening's second screen and the visit section, primary buttons, prices, the badge, the plus marks, the rooms field and the footer line  
![#a59d97](https://img.shields.io/badge/-%23a59d97-a59d97?style=flat-square) secondary text: section intros, tasting notes, captions, specs and the legal row  
![#181514](https://img.shields.io/badge/-%23181514-181514?style=flat-square) raised cards for the letters, classes and questions, the delivery notice bar and photo tile grounds  
![#2c2826](https://img.shields.io/badge/-%232c2826-2c2826?style=flat-square) hairlines between sections, rows and menu items  
![#4c4542](https://img.shields.io/badge/-%234c4542-4c4542?style=flat-square) the dimmed farm names that wait for their turn in the origins list

**Kalnia**: the display voice: light at weight 300 for the giant title, section titles, farm names and the address lines, and 400 for the opening statement, box and room names, drinks, prices and the journal quote. **Reddit Sans**: body copy and the letters' quotes at weight 400, and the opening line, article titles, small tracked capital labels and buttons at weight 600 (Google Fonts). A near-black page with two orange screens, the opening's second and the visit section. Several section heads pair a large serif title with a short intro. The origins are a list of names beside a sticky photo deck, the seasons are four full-height panels, the rooms are five ruled rows and the counter is a ruled price list. Letters and classes sit on raised cards. Corners are 24px on deck and strip photos, 14px on cards and 8px on buttons.

## Questions

**Can a coffee roaster or other food maker use it?**  
Yes. Swap the six farms, four boxes and prices for your own range and drop what you do not sell. A [roaster with its own beans and cuppings](https://8b.com/templates/little-drum/) fits well, and so does a bakery or tea merchant that runs tastings. A business with no workshop can delete the classes section.

**Does it pull in any libraries, and how does an older browser show the cocoa farms and rooms?**  
No JavaScript libraries are loaded: the chocolate page weighs 28 KB gzipped, where the GSAP build weighs 76 KB. Scroll motion needs Firefox 159 or later, Chrome and Edge 138, or Safari 26.2. An older browser, reduced motion or scripts switched off gets the finished layout: letters in a grid, unfilled rooms rows, stacked origins photos.

**Does the visit form or the newsletter box actually deliver a message?**  
No. Each form is a mailto action, so it launches the visitor's mail program, keeps nothing on a server and shows no thank-you line. To collect enquiries from customers, AGENTS.md has steps for Formspree or Netlify Forms; or swap the placeholder for your own address.

## Is it the right base?

This is the right base for a maker who sells bars, boxes and a few seats at a bench, and wants a dark, photographic page. A workshop that sells one made-to-measure piece, such as a [hat workshop that fits each piece to the customer](https://8b.com/templates/buruko/), needs a booking flow this page lacks. The weak spot is ordering: the buttons jump to anchors and there is no basket. A chocolate maker who never touches code can describe the shop to the 8B builder instead.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/chocolate-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 112 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 96 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
