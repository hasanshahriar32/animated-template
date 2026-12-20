# Free HTML book publisher website template with scroll animations and no libraries

Made for independent presses, this book publisher website template is a free HTML file with a spring list of four books, what it publishes, a prize table, stockists, a twelve month path from manuscript to shelf, reader plans and a letter-style contact form. White pages, heavy black type, one orange accent, no JavaScript libraries. AI agents adapt it through AGENTS.md.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/book-publisher-website-template/)** · **[Use this template](https://github.com/new?template_name=book-publisher-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/book-publisher-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/octavo/)**

<a href="https://8bsite.github.io/book-publisher-website-template/"><img src="previews/desktop.png" alt="Book publisher website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/book-publisher-website-template/"><img src="previews/phone.png" alt="Book publisher website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/book-publisher-website-template/"><img src="previews/scroll.gif" alt="Book publisher website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/book-publisher-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/book-publisher-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/book-publisher-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/book-publisher-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my press: name, the books on the list with authors, prices and dates, what we publish, editors, stockists, prizes, submission windows, reader plans, contacts, company number>. Replace first the wordmark, the four books, the prizes, the people and the Sheffield details. Update --len on every wordmark, title and giant word. Keep the section ids and the data-8b-split, data-8b-motion and data-8b-items attributes. Ask for missing facts; never invent prices, dates, prizes or contacts.
```

To vibe code the site, use this book publisher website template with Claude Code, Codex or Cursor (Grok Build) and hand the agent what only the press can know: titles, authors, prices, dates, submission windows, stockists, prizes and the company number. Every one of these is made up in the demo. Update --len on wordmarks, titles and giant words after any rename. A press that also runs a print shop may want [a print studio page](https://8b.com/templates/dotdrum/) as well.

No agent? Click **[Use this template](https://github.com/new?template_name=book-publisher-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed bar: the Octavo® wordmark, four section links and a Menu button on phones; hides on scroll down, returns on scroll up. The bar leaves the screen on the way down a page and returns on the way up; with motion on, it also goes white after a few pixels of travel.
- **Octavo®**: two screens: an intro line and five loose photo leaves behind a giant wordmark, then a pinned manifesto and two short paragraphs. On load the five photo leaves are dealt in and sway in a slow loop while the wordmark rises; on scroll they are dealt away, the wordmark lifts off and the manifesto's words gather from scattered places into the sentence while the screen is pinned for under one screen of scrolling.
- **The spring list**: four books, each in a band with a photo shown through a fixed window and a giant title (demo: four titles from March to June). Each book's band wipes the previous photo from a window fixed mid-screen, as that book's giant title slides in from alternate sides, and its photo eases down out of a slight zoom and tilt.
- **What we publish**: side text plus four statements, each with a label and tags: fiction, essays, translation, poetry. Each statement's words darken from pale grey to ink while crossing the reading line, and afterwards the kind label beside it fills orange.
- **Made to be kept**: a pinned panel where four giant words show a marbled endpaper through them, then four notes on how the books are made. Pinned for about 1.3 screens of scrolling (one on phones): four giant words slide in from alternate sides into a staircase over a marbled photo that settles from a zoom.
- **Shortlists and prizes**: table of seven prizes with book, result and year. Over the prizes section the heading is lifted into view line after line, then the lead sentence fades from pale grey to ink.
- **The editors**: text about the two founders beside two portraits, with a Write to the editors button. The two portraits start tilted and overlapping mid-column and square up side by side as the section enters.
- **On the shelf**: a line about stockists, eight bookshops with their cities and a wide photo of a bookshop. The heading rises, the sentence turns to ink and the wide photo squares into place from a slight tilt.
- **From manuscript to shelf**: a twelve month chart with five overlapping phases drawn as orange bars: read, edit, design and typeset, print and bind, publish. Five orange bars are drawn from their left ends along their months, one after another, as the chart crosses the screen.
- **Questions writers ask**: five questions for writers in native details elements. The heading rises line by line; each question opens without a script and its plus turns into an orange cross.
- **Read the whole list**: three reader plans with a monthly and yearly switch and an orange field behind the most chosen plan. An orange field starts as a thin strip at the first plan and widens along the row to settle behind the Full list.
- **Write to us.**: contact details beside a letter-style form (demo: two email addresses, a telephone number and an office address). The heading's words start scattered across their block and gather into the line in reading order.
- **Footer**: footer: newsletter sign-up, section links, social links, giant wordmark, company line with the credit. The giant wordmark rises out of a line mask as it arrives.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page ground, the field around the knocked-out giant words, the phone menu panel and the bar once it turns white  
![#0e0e0e](https://img.shields.io/badge/-%230e0e0e-0e0e0e?style=flat-square) text, buttons, rules, the active switch option and the underline of form fields  
![#ececec](https://img.shields.io/badge/-%23ececec-ececec?style=flat-square) chips, the switch track, photo placeholders, question icons and kind labels before they are read  
![#5e5e5e](https://img.shields.io/badge/-%235e5e5e-5e5e5e?style=flat-square) secondary text, table and field captions, form placeholders  
![#ff5a1f](https://img.shields.io/badge/-%23ff5a1f-ff5a1f?style=flat-square) the one accent: the field behind the chosen plan, phase bars, read kind labels, an open question's icon, hover fills and text selection  
![#c6c6c6](https://img.shields.io/badge/-%23c6c6c6-c6c6c6?style=flat-square) hairlines in the prize table, shop list and questions, and the pale ink that words start from before they are read

**Asta Sans**: the only typeface, loaded as a variable face for weights 400 to 800: giant wordmark and titles at 800 with tight tracking, headings at 800, item titles at 700, body at 400 and small uppercase labels at 700 (Google Fonts). A twelve column grid on a page that is mostly white space. Several section heads set a heading in columns 1 to 7 and a short paragraph in columns 9 to 12. Each of the four books gets a full screen band with a giant title and a photo window fixed in the middle, which the next band wipes away. A hairline table, ruled plans and a letter-style form take the place of cards.

## Questions

**Is it free, and does it load any libraries?**  
Yes. The press site is a single index.html licensed MIT, needing no build step and pulling no script from a CDN. It weighs 39 KB gzipped, while the GSAP version shipped as index.gsap.html weighs 87 KB. There is also a [free Next.js template](https://8b.com/templates/free-react/) of the same page: a Next.js 16 project that works with Tailwind CSS v4.

**Do the contact and newsletter forms send anything?**  
No. Both forms post to # and send nothing. index.html shows no confirmation line; index.gsap.html shows one, though nothing is sent. Connect Formspree or Netlify Forms before launch. Pre-order links and plan buttons only scroll to the contact section, so aim them at your shop or distributor. Selling books yourself? [a site made for a bookshop](https://8b.com/templates/ninth-wave-books/) is closer.

**What happens on an old browser, under reduced motion, or without JavaScript?**  
Playing the scroll motion takes Safari 26.2, Firefox 159, or Chrome or Edge 138, or any later version. An older browser, reduced motion or missing JavaScript shows every section finished. Plan switch and questions are plain CSS and HTML. The bar stays transparent, not white; with no JavaScript it never hides, and menu links leave the phone panel open.

## Is it the right base?

Choose it for a press with a short list, a submissions path and reader plans. A body that lends books rather than sells them, such as a city library, fits [a site built around rooms and help](https://8b.com/templates/alder-city/) better. The weak spot is the shop: pre-order and plan buttons only jump to the contact form, with no cart, checkout or catalogue, so a press with dozens of titles needs more. No code? Describe the press in one sentence and the 8B builder designs a new site.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, email, phone, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/book-publisher-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 147 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 134 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
