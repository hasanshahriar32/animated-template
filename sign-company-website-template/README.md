# Free HTML sign company website template with scroll animations and no libraries

Sign company website template as a single free HTML file for a sign painter, glass gilder or calligrapher: oxblood, cream and ink with gilt accents, and headings that grow a stepped block shade like painted fascia lettering. Motion is CSS plus one inline script, 28 KB gzipped, no JavaScript libraries, and AGENTS.md tells an AI agent how to adapt it.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/sign-company-website-template/)** · **[Use this template](https://github.com/new?template_name=sign-company-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/sign-company-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/pellow/)**

<a href="https://8bsite.github.io/sign-company-website-template/"><img src="previews/desktop.png" alt="Sign company website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/sign-company-website-template/"><img src="previews/phone.png" alt="Sign company website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/sign-company-website-template/"><img src="previews/scroll.gif" alt="Sign company website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/sign-company-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/sign-company-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/sign-company-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/sign-company-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my sign or lettering business: crafts offered, recent jobs, prices, class dates if I teach, studio address, opening hours, phone, email and how people commission work>. Replace first the name, the two wordmark lines, the job captions, calligraphy prices, class dates and shopkeeper quotes, and reset each wordmark line's --len. Keep the ids and the data-8b attributes AGENTS.md lists. Ask me for missing facts and never invent prices, dates, quotes, addresses or contacts.
```

If you vibe code the site, this sign company website template can be driven from Claude Code, or from Codex or Cursor (Grok Build). The agent cannot guess what only the studio knows: jobs, prices, class dates, address, hours, contacts. The demo invents every one of them, the shopkeeper quotes too. Reset each wordmark line's --len to its new character count and leave the ids and data-8b attributes AGENTS.md lists. A framer or other maker of objects starts closer from [a workshop template for framing](https://8b.com/templates/ferrier-and-lowe/).

No agent? Click **[Use this template](https://github.com/new?template_name=sign-company-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed bar: round P mark, four section links in a paper capsule, Commission button, menu button; hides on scroll down; full-screen menu in oxblood. Once you have scrolled down 160px the bar slips away, then comes back with the first scroll upward; the menu opens as a native popover.
- **Hettie Pellow Letters**: two screens: the wordmark Hettie Pellow Letters over a faded window photo, then an oxblood screen with portrait, round greeting and an intro. On load the wordmark lines, tagline and buttons rise and the faded photo settles; on scroll the oxblood second screen rises over the held first one while the wordmark grows a stepped block shade, the photo pales and the portrait card straightens as the round Hello badge spins in.
- **What we do with a brush**: four crafts as a list of names that fill with paint, beside a held frame of four photos. Each craft name is an outline that fills with oxblood paint from the left once it reaches the screen's midline, while the held photo frame opens each photo over the one before.
- **Signs painted lately**: held heading with six photo cards in two lanes rising past it. The heading stays put and grows its block shade while two lanes of three photo cards rise over it, the second lane travelling further, each card straightening from a tilt.
- **Gold, painted backwards**: a gilt glass pane that turns round, with a photo, and five steps of glass gilding. The gilt pane arrives mirrored and turns on its vertical axis to face the reader, a sheen crosses it and the small photo drifts up.
- **Ink on paper**: two stationery photos beside a dotted price list of six items. The two photos open from their left edge in one brush stroke as each reaches 86% of the screen, started by the inline script, and the heading takes the block shade.
- **Faded is not finished**: a ghost sign photo restored by scroll, labelled As found and As left, with three method points. A veil that bleaches the photo is wiped away from right to left behind a thin light edge as you scroll, so the wall reads from As found to As left.
- **What the shopkeepers say**: four shopkeeper quotes on boards that travel sideways while the page scrolls. The section holds a full screen while the four boards travel sideways with the scroll, each shop name sliding back into line as its board crosses the screen.
- **Learn the brush**: Saturday classes: four dated rows with price and seats, a photo and a Book a seat button. The photo opens from the left in one brush stroke when it comes into view; the four dated class rows have no scroll motion.
- **Come round the workshop**: a pile of four studio photos that spreads to the corners, with address, opening days and a Plan a visit button. Four photos start as a tilted pile over the centred text and spread to the corners while the section stays pinned for slightly more than a screen's height of scrolling, and the text scales in.
- **Before the paint goes on**: six questions and answers in native details elements, in two columns on wide screens. Each plus sign turns into a cross when its question opens, a CSS transition, and the heading takes the block shade.
- **Tell me what it says**: commission form with name, email, job select, wording and notes, beside studio, phone, email and opening details. The inline script splits the heading into letters, which start scattered and tilted and drop onto the line as a chalk rule draws across.
- **Footer**: footer with round P mark, six links, address, phone, email, copyright line and a terms link.

## Design

![#f4e8d0](https://img.shields.io/badge/-%23f4e8d0-f4e8d0?style=flat-square) cream: page ground of the crafts, calligraphy, classes, questions and footer sections, and the text on oxblood and ink  
![#8e2216](https://img.shields.io/badge/-%238e2216-8e2216?style=flat-square) oxblood: display type and text on light grounds, the ground of the second screen, gilding, quotes and contact, and primary buttons  
![#1d1411](https://img.shields.io/badge/-%231d1411-1d1411?style=flat-square) ink: the ground of the work, restoration and studio sections, the gilt pane, every photo card and the far end of each block shade  
![#dcae55](https://img.shields.io/badge/-%23dcae55-dcae55?style=flat-square) gilt: the word on the glass pane and two of the shop names on ink, and the shade a light button steps onto over dark grounds  
![#fcf6ea](https://img.shields.io/badge/-%23fcf6ea-fcf6ea?style=flat-square) paper: the nav capsule, form fields, secondary buttons, the round Hello badge and the text on primary buttons

**Besley**: heavy bracketed Clarendon-style serif, weights 700 to 900: the wordmark, section headings, craft and shop names, class dates and the P mark. **Miranda Sans**: humanist sans, weights 400 to 600: body text, lead paragraphs, spaced capital labels, buttons and form fields (Google Fonts). Sections alternate cream, oxblood and ink grounds. The first screen is held while an oxblood second screen slides over it. Crafts pair four names with a frame of four photos; work holds a heading while two lanes of three cards pass; calligraphy runs six dotted-leader price rows beside two overlapping photos; voices holds four quote boards; studio places four photos at the corners round centred text. Below 900px columns stack.

## Questions

**Is it only a sign shop website template, or can other crafts use it?**  
Other crafts can use it. A glass gilder, calligrapher, restorer or craft studio that takes commissions and teaches can swap in new crafts, prices and classes. A stonemason cutting inscriptions fits [a template built around stonework](https://8b.com/templates/bankermark/) better.

**Where does the commission form send its messages?**  
Nowhere yet. The required name and email are checked by the browser, then index.html posts the form back to itself; the thank-you line appears just in index.gsap.html. To use Formspree or Netlify Forms in the form's action, follow the steps in AGENTS.md; or the form can go, leaving only the email link.

**Do I give an agent the template or a sign company website design prompt?**  
Give it the template. Make an empty folder, copy in index.html and AGENTS.md (AGENTS.md has the curl lines), then tell Cursor (Grok Build), GitHub Copilot, Claude Code or Codex to open AGENTS.md first. The ids and data-8b attributes AGENTS.md lists must survive. If you have no template, the design prompt below goes into Lovable, v0 or Bolt.

## Is it the right base?

Choose this when the business sells hand work by commission and wants to look like it: oxblood, gilt and a heavy serif. It also works as a calligraphy website template, because the priced list suits pen work. A shop that ships a product, such as [a custom box printer](https://8b.com/templates/creaseworks/), needs a different page. The weak spot is the long held screens, which sit tight on very narrow phones. Skipping code, 8B's builder can design a new site from one sentence about the shop.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/sign-company-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 115 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 113+ (it uses color-mix(), container query units, cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 86 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
