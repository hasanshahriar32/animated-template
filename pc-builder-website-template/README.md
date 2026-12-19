# Free HTML PC builder website template with scroll animations and no libraries

Free PC builder website template, one HTML file for a bench that specs, builds, tests and ships custom gaming PCs: six builds, seven part rows, three price tiers and a spec call form. Its motion is plain CSS with no JavaScript libraries, so it weighs 31 KB gzipped, and Claude Code or Codex can adapt it by reading AGENTS.md.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/pc-builder-website-template/)** · **[Use this template](https://github.com/new?template_name=pc-builder-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/pc-builder-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/caldera/)**

<a href="https://8bsite.github.io/pc-builder-website-template/"><img src="previews/desktop.png" alt="PC builder website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/pc-builder-website-template/"><img src="previews/phone.png" alt="PC builder website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/pc-builder-website-template/"><img src="previews/scroll.gif" alt="PC builder website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/pc-builder-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/pc-builder-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/pc-builder-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/pc-builder-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my PC workshop: name, city, what I build, price tiers, build times, warranty, deposit, service area, hours, contacts>. Replace first the wordmark, the six builds, the customer texts and every price. Update --len on the opening wordmark and footer line to their new character counts. Keep the section ids, data-8b-section, data-8b-motion and the counts of ring cards, builds, steps and tiers unless you edit the CSS. Ask for missing facts; never invent prices, test readings, reviews or contacts.
```

Planning to vibe code the site? Whichever of Claude Code, Codex or Cursor (Grok Build) you choose, a PC builder website template still needs facts only your workshop knows: tier prices, build times, warranty, address, opening hours, phone number. The demo makes up every one of them, plus the six builds and four customer texts. No npm step is involved and nothing loads from a CDN. Tell the agent not to rename the section ids or touch data-8b-section and data-8b-motion, and to ask you for whatever is missing.

No agent? Click **[Use this template](https://github.com/new?template_name=pc-builder-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: floating bar: wordmark pill, five section links, Spec my rig button; hides on scroll down; phone menu overlay. The navigation bar rises off the top edge as soon as you scroll down the page, then drops back in on any upward scroll, driven by data-8b-bar.
- **Hand-built gaming PCs, tuned to the games you actually play.**: two screens in a dark panel: headline with two buttons, six service pills and location lines, then the wordmark, a closing paragraph and a four row list of what each rig gets. A ring of eight photo cards turns on the dark panel, and scrolling tips it back into a drum that settles in the empty space of the second screen while the first screen fades and the wordmark rises.
- **Rigs that left the bench**: six customer builds as a deck of photo cards, each with a name, a one line story and two spec tags. The stage holds for about three screens while six build cards land one on another, each rising from below as the earlier ones shrink and step up behind it.
- **Every part earns its slot**: seven numbered parts as large rows, each with a note and a photo. Each of the seven rows lights up while passing the screen's midline and its photo opens from a thin slit, while rows above and below dim to 18% opacity.
- **Nothing hidden.**: held screen where two words part to open a window onto a photo, then a copy block about cable craft with a four row list and a photo. The stage stays put for roughly one and a half screens as the two words travel off the edges and the small window opens to fill it.
- **From the first call to your desk**: five steps on a held screen with a tick ruler and a red cursor (demo: spec call to doorstep in about three weeks). Held for about three screens, a tick ruler slides left under a red cursor and each major tick brings the next step title up from below and pushes the last one out.
- **It stays our rig after it ships**: six promise tiles in a bento grid: warranty, photo, builder's number chat, test report, yearly service, return window. The six tiles start scattered, turned and slightly small, then close into the grid once the section reaches the screen's centre line.
- **What they texted us after**: four text message threads from customers, each with a portrait, a reply from the builder and the rig name. Each text bubble grows out of its corner once as it enters the screen, with the builder's reply 0.28 seconds after the message.
- **Three places to start**: three price tiers as cards, the middle one dark (demo: Starter, Main rig, Flagship). The two outer cards start tucked under the middle one, tilted, and fan out into their columns, or down the column on phones.
- **Before you call**: six questions (native details) beside a dark phone card. The phone card pops in from its corner once, and every question row is a native details element that toggles open and shut.
- **Tell us what you play**: message form with three contact details beside two columns of workshop photos. The two photo columns drift past each other in opposite directions while the section travels through the screen, and on phones one row slides sideways.
- **Footer**: dark footer: short about text, three link columns, a large closing line, copyright and back to the top.

## Design

![#eceef1](https://img.shields.io/badge/-%23eceef1-eceef1?style=flat-square) page ground and light sections, form fields, question rows and text thread panels  
![#0a0a0c](https://img.shields.io/badge/-%230a0a0c-0a0a0c?style=flat-square) text over the pale sections, plus the fill of every dark panel, the navigation pill, build cards and the middle price card  
![#d42f0e](https://img.shields.io/badge/-%23d42f0e-d42f0e?style=flat-square) the one hot accent: main buttons, section ticks, the process cursor, price list dots, the return tile and focus outlines  
![#565961](https://img.shields.io/badge/-%23565961-565961?style=flat-square) secondary text, leads and field labels on light grounds  
![#f5f6f8](https://img.shields.io/badge/-%23f5f6f8-f5f6f8?style=flat-square) text on dark panels and on the accent, and the wordmark pill in the navigation  
![#a2a5ad](https://img.shields.io/badge/-%23a2a5ad-a2a5ad?style=flat-square) secondary text on dark grounds: pills, part notes, build card lines and footer text  
![#1a1b20](https://img.shields.io/badge/-%231a1b20-1a1b20?style=flat-square) raised dark surface: ring card faces and navigation link hover  
![#d5d8de](https://img.shields.io/badge/-%23d5d8de-d5d8de?style=flat-square) hairlines, field borders and the hover fill of a question row  
![#5b2cf0](https://img.shields.io/badge/-%235b2cf0-5b2cf0?style=flat-square) violet in the conic light behind the opening and in the warranty tile ring  
![#22c4ff](https://img.shields.io/badge/-%2322c4ff-22c4ff?style=flat-square) cyan, the second cool colour in the same light  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) promise tiles and price cards on the pale sections, and the fill behind the customer text threads and the questions block

**Golos Text**: the main family: wordmark, headings, body, buttons and nav links, weights 400 to 700 with headings at 600 and the wordmark at 700. **Stack Sans Notch**: small uppercase labels, badges, section label rows and form labels, weight 600 at 12px with wide tracking (Google Fonts). Content sits in a 1440 px column, and most sections open with a label row: red tick, name and note over a hairline. The first screen is a dark panel with the headline, pills and a ring of photos. Then light and dark grounds follow: a deck of six builds, seven part rows, a window opening on a photo, five steps, six promise tiles, four text threads, three price cards, questions and a form.

## Questions

**Can a computer store or repair shop use it?**  
Yes, after a text pass. The tiers can become service plans and the five steps a repair flow. A bench that mostly fixes devices may want [the free template for a repair counter](https://8b.com/templates/reflow/) instead. The demo is a custom PC builder in Austin, so prices, builds and customer texts need replacing.

**Where does the spec call form send its messages?**  
Nowhere yet. Inside index.html nothing handles the submit: the browser validates name and email, then posts back to the page's own URL, and a static host may reply with an error while the thank-you line never shows; only index.gsap.html displays one. Hook up Formspree or Netlify Forms, or aim the action at your own handler, and write your own confirmation.

**Is GSAP required for the ring and the builds deck, and what do older browsers see?**  
No GSAP and no library: it runs on [CSS scroll-driven animation](https://8b.com/templates/css-scroll-animations/) and one small inline script, 31 KB gzipped against 74 KB for index.gsap.html and its three libraries. Motion starts in Safari 26.2, in Firefox 159 and in Chrome and Edge 138. An older browser, a reduced motion setting or JavaScript turned off all lead to the finished layout: a still ring, plain lists, a small window.

## Is it the right base?

Use this page when you build to order, price in tiers and sell after a call. It has no shop and no part picker, so a configurator for choosing parts is extra work for you or your agent. If your bench repairs and restores rather than builds, [a template for a restoration workshop](https://8b.com/templates/mainspring/) sits closer. A workshop owner without coding skills can instead describe the business to 8B's builder.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, form, email, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/pc-builder-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 126 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr, 108 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
