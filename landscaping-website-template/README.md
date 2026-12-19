# Free HTML landscaping website template with scroll animations and no libraries

Landscaping website template in one free HTML file for a firm that designs, builds, plants and looks after gardens: lime, forest-green and sage panels, a garden photo opening, a four-step process, three finished gardens, aftercare by season and a site-visit form. Plain CSS drives the scroll, no library loads; Claude Code, Cursor or Codex can follow AGENTS.md.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/landscaping-website-template/)** · **[Use this template](https://github.com/new?template_name=landscaping-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/landscaping-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/loam/)**

<a href="https://8bsite.github.io/landscaping-website-template/"><img src="previews/desktop.png" alt="Landscaping website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/landscaping-website-template/"><img src="previews/phone.png" alt="Landscaping website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/landscaping-website-template/"><img src="previews/scroll.gif" alt="Landscaping website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/landscaping-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/landscaping-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/landscaping-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/landscaping-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my landscaping firm: name, service area, services, price ranges, gardens built with sizes and weeks, aftercare visits per season, materials, hours, phone, email, company number>. Replace first the name, the three gardens, the client quotes and the numbers. Keep the section ids, the classes AGENTS.md lists, the gate script, the data-8b attributes, four bands, beds and seasons, three quotes and the wordmark len; add no animation library. Never invent prices, certifications, reviews, distances or contacts; ask me.
```

When you point Claude Code, Cursor or Codex at this landscaping website template, give the agent what only the firm knows: founding year, service area, price ranges, garden count, sizes and build weeks of the finished gardens, visits per season, hours and company number. The demo makes up all of them, and the three client quotes. Keep lines like no peat and no plastic lawns only if they hold for you. In Replit, the Agent starts from its card among the [Replit website templates](https://8b.com/templates/for-replit/) with the design prompt, or import the repository.

No agent? Click **[Use this template](https://github.com/new?template_name=landscaping-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: wordmark, three links and a Book a site visit button; a Menu button and full-screen overlay on phones. The white bar hides after 24 px of scrolling down, once the page has moved off its top, and returns on scrolling up; this runs with reduced motion too.
- **A garden is never finished. We design it, build it, plant it and stay for the seasons after.**: one screen: a garden photo with a lime panel holding the promise, three never-use lines and the buttons. On load the block lifts in and the three headline lines rise into place; then the photo drifts slowly sideways and back, nine seconds each way, and the sprout in the title sways, both pausing off screen.
- **Soil first. Everything else follows.**: four rule bands (Compost, Rainwater, Habitat, Local), each a panel with a heading, a paragraph and a corner tab. From the second band on, each band starts pulled up over the one before and tilted 1.6 degrees, then settles into the stack as you scroll.
- **How a garden gets made**: a board of four photo beds (Design, Build, Plant, Tend) whose seams slide so each takes the board in turn. Held in place: the board of four photo beds moves its seams through five states as you scroll, so each bed takes the largest share in turn, ending in an even two by two plot (an even stack of four on phones).
- **Room for wildlife**: one large sentence with four inline photo pills, lit word by word as you read. The long sentence is split into words that go from faint to full as you scroll, and each photo pill opens from its centre.
- **Gardens we have made**: three finished gardens as large photo panels with a name tab and a facts tab, stacking over one another. Each of the first two garden panels is held near the top while the next slides over it, shrinking to 93% and darkening, and the photos drift inside their frames.
- **What we build with**: five rows of local materials with a small photo, a line and how far it comes from. Each thumbnail opens from its upper-left corner once, as it comes into view.
- **Aftercare, all year round**: four season panels (Spring, Summer, Autumn, Winter) that travel sideways while the background colour turns with the year. Held while you scroll: the four season panels travel sideways while the background colour turns from lime to forest, terracotta and pale blue-grey.
- **What it is like to have us around**: three client quotes on panels with a small photo, dealt out from one pile. The three quote panels start as one tilted pile, then spread out into a row, or a stacked column on narrow screens, as the section scrolls up.
- **Questions we are asked**: five questions and answers in native details elements. Only the heading rises into place; every question is a native details element and toggles open and shut.
- **Let’s walk your garden**: a site-visit form on a panel with a notched tab holding phone, email, yard address and hours. On wide screens the notch for the contact tab opens in the panel corner and the tab slides in while the title thins from bold to regular weight.
- **Footer**: a near-black panel with the about line, a button, five links, the address and the large wordmark.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page background, the navigation bar, form fields, text on forest and near-black panels  
![#141713](https://img.shields.io/badge/-%23141713-141713?style=flat-square) body text, filled buttons, the fourth principle band, the footer panel, dashed field borders  
![#eef48b](https://img.shields.io/badge/-%23eef48b-eef48b?style=flat-square) lime panels (opening statement, first principle band, contact, first quote, spring), button hover fill, mobile menu overlay, footer wordmark  
![#525a50](https://img.shields.io/badge/-%23525a50-525a50?style=flat-square) captions, fact labels, place names, lead text and answers in the questions section  
![#1f3d2c](https://img.shields.io/badge/-%231f3d2c-1f3d2c?style=flat-square) forest panels (second principle band, wildlife sentence, summer, third quote) and the ground behind photos  
![#e5eae2](https://img.shields.io/badge/-%23e5eae2-e5eae2?style=flat-square) sage panels (third principle band, second quote), the navigation outline and photo thumbnail ground  
![#d57d4f](https://img.shields.io/badge/-%23d57d4f-d57d4f?style=flat-square) terracotta, used only for the autumn panel  
![#dce7ed](https://img.shields.io/badge/-%23dce7ed-dce7ed?style=flat-square) pale blue-grey, used only for the winter panel

**Host Grotesk**: a single typeface throughout: headings in regular weight with tight tracking, medium-weight labels, buttons and card titles, regular body text, and a heavy 750 weight for the nav logo and the footer wordmark (Google Fonts). Rounded panels with notched corners: the section name, the facts of a garden or the contact details sit on tabs cut out of a panel corner with CSS clip-path. Nearly every section begins with a heading, then a lead, in a seven to five column split. Lime, forest, sage and near-black panels alternate, and photos fill their panels edge to edge. Links draw a dashed underline that fills on hover, and filled buttons fill with lime from a corner.

## Questions

**Can it work as a lawn care website template?**  
Yes, with edits. The aftercare section already shows four seasons with a visit count and three tasks each, which suits mowing, feeding and hedge work. The services board has four fixed beds, so rename them to your jobs, and replace the three finished gardens with your own work. React users get the page again as a [Tailwind design template](https://8b.com/templates/tailwind/) with Tailwind CSS v4 set up, in the repository's nextjs folder.

**Where does the site-visit form send its messages?**  
Nowhere yet. Visitors must fill in name, email and postcode; the script then shows a thank-you note and wipes the fields, and no enquiry is sent. AGENTS.md has the steps for wiring Formspree or Netlify Forms, or you can send the Book a site visit buttons to your calendar. Change the line that promises a call within two working days.

**What does it show in older browsers or with reduced motion?**  
The services board rests as an even two by two plot, the seasons stack as four coloured panels, the gardens and quotes sit in place, every word is full, scrolling is native, when motion is reduced or the browser lacks scroll-driven CSS animations. Older browsers lift the opening in on load; the photo and sprout stay still.

## Is it the right base?

Among landscape website templates this one suits a firm that sells a garden as design, build and years of visits, with calm, large type and plenty of photography; a trade that quotes single jobs fits the [renovation](https://8b.com/templates/squarefoot/) template better. This is the light build, free of any animation library or CDN script: the GSAP version weighs 76 KB gzipped against 28 KB here, and makes four more requests. Its weak spot is length: one page, long scrolling, no blog.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, form, phone, email) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/landscaping-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 126 KB, no build step. Chrome and Edge 108+, Safari 16+, Firefox 121+ (it uses container query units, :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 94 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
