# Free HTML electric scooter website template with scroll animations and no libraries

Electric scooter website template: one HTML file at no cost, made for a moped or scooter maker, with a model picker, four full-screen paint fields, a charging explainer, buy or monthly plans, home servicing and a test-ride form. Pale grey and near-black panels with notched corners carry a red accent, and the scroll motion needs only CSS, no library.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/electric-scooter-website-template/)** · **[Use this template](https://github.com/new?template_name=electric-scooter-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/electric-scooter-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/hush/)**

<a href="https://8bsite.github.io/electric-scooter-website-template/"><img src="previews/desktop.png" alt="Electric scooter website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/electric-scooter-website-template/"><img src="previews/phone.png" alt="Electric scooter website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/electric-scooter-website-template/"><img src="previews/scroll.gif" alt="Electric scooter website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/electric-scooter-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/electric-scooter-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/electric-scooter-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/electric-scooter-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my electric vehicle brand: models with range, seats and prices, paint names, charging facts, plan terms, warranty, service price, showroom address, hours and phone>. Keep the section ids, the classes AGENTS.md lists, three models and four paints, and set each --len to its word's character count. Motion is CSS scroll-driven animation plus an inline kit: keep the head's gate script and the data-8b-motion attributes; add no library. Never invent ranges, prices, terms, reviews or contacts; ask me.
```

If you vibe code the site, as with a [vibe coding website template](https://8b.com/templates/vibe-coding/), this electric scooter website template for Claude Code suits an agent given what only the maker knows: model names, ranges, speed, prices, paint names, plan terms, warranty, service price, showroom address and hours. None of them is real in the demo, and neither are the six rider reviews. Swap them first, then the 29 photos. The ids and the classes listed in AGENTS.md must stay. The licence and age rules in the city section are British demo content; the owner supplies local ones.

No agent? Click **[Use this template](https://github.com/new?template_name=electric-scooter-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed top bar: menu button, four section links, wordmark, Test ride, phone and Order buttons; hides on scroll down; full-screen menu overlay. Scrolling down sends the top bar sliding up and away, scrolling up brings it back, and the menu overlay opens over the page.
- **Nothing to hear but the tyres.**: short opening on a black panel with a notch cut from the top: the heading "Nothing to hear but the tyres.", three fact cards, an intro and two buttons. On load, the black field's notched top settles into place while the heading, the intro and then the three fact cards rise in.
- **Three ways to go quiet**: model picker: three cards (name, one line, range, seats or box, price) beside a photo frame that wipes from model to model. Held on screen for two screens of scrolling: the active model card slides out of the photo frame's notch and greys, the notch steps down to the next card and the photo wipes downward.
- **Charge it at your desk, not at a pump.**: charging explainer: photo with a notch and a "3 hours" note, heading, paragraph and three steps (Lift, Plug, Ride). The photo's corner notch widens once on arrival and the heading reveals line by line.
- **Four paints, mixed in Hackney**: four paint colours as full-screen fields, each with a photo, a huge name, a colour description and an Order button, sliding sideways as you scroll. Held on screen for three screens of scrolling, on phones too: the four colour fields slide sideways as a track while each photo and giant name drifts a little faster in the same direction.
- **Made for hands, not only for looks**: mosaic of a text tile and five close-up photos with captions. The heading reveals line by line, and the five close-up photos start pushed out and tilted, then close in around the text tile as you scroll.
- **Parks where a car can't. Leaves before the bus does.**: two rows of street photos sliding in opposite directions under a two-line heading, and a paragraph on licence and parking. Two rows of street photos glide past one another in opposite directions, and the heading's two lines enter from opposite edges.
- **Own it outright, or ride it by the month.**: two plans side by side: Own it (£3,190, four points) and Ride it monthly (£79 a month, four points). The heading reveals line by line and each plan card slides in from its own side with a small overshoot.
- **We come to you. Your Hush never sees a garage.**: home servicing: heading, a workshop photo and three steps (Book a slot, We ride over, Done on the kerb). The section stays pinned for a screen and a half of scrolling: the workshop photo opens one third at a time as the second and third steps slide in and their number discs turn dark.
- **What riders hear instead**: six rider quotes with a portrait, a first name, the model and the district. On wide screens six rider cards start as one fanned stack and slide out to their staggered places as the wall scrolls in.
- **Before you ride**: six questions and answers in native &lt;details&gt; elements with a phone link. The heading reveals line by line; the six questions open and close without JavaScript.
- **Ride one for an hour, free.**: test-ride booking: showroom address, hours, phone and email, a showroom photo in a notched panel and a booking form. The photo panel's notch widens around the form and the photo settles from a close view to full frame.
- **Footer**: footer: four columns (Explore, Own one, Visit, Talk), a huge wordmark and the legal lines with the Design: 8B credit. The four link columns slide up into place once as the footer arrives.

## Design

![#e7e8ea](https://img.shields.io/badge/-%23e7e8ea-e7e8ea?style=flat-square) page background, form field fill and the nav bar once scrolled  
![#121315](https://img.shields.io/badge/-%23121315-121315?style=flat-square) text, the opening's black field, round and pill buttons, the monthly plan card, the menu overlay and the footer  
![#cdd0d4](https://img.shields.io/badge/-%23cdd0d4-cdd0d4?style=flat-square) hairlines in steps and plan lists, form field borders, the FAQ rules, and the greyed model cards and service step numbers before they light up  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) cards and surfaces, the Own it plan card, light buttons, text on dark panels and captions on photos  
![#d23624](https://img.shields.io/badge/-%23d23624-d23624?style=flat-square) the accent: the logo mark, button hover fill, the charging figure, list dots, the footer wordmark's full stop and the Postbox red paint field  
![#4d5158](https://img.shields.io/badge/-%234d5158-4d5158?style=flat-square) secondary text, labels, specs and descriptions on light grounds  
![#a2a7ae](https://img.shields.io/badge/-%23a2a7ae-a2a7ae?style=flat-square) secondary text on dark grounds: the menu footer, the footer columns, the plan card and the middle fact card in the opening  
![#23746c](https://img.shields.io/badge/-%2323746c-23746c?style=flat-square) the Lido green paint field  
![#22477f](https://img.shields.io/badge/-%2322477f-22477f?style=flat-square) the Harbour blue paint field  
![#e2ac2a](https://img.shields.io/badge/-%23e2ac2a-e2ac2a?style=flat-square) the Mustard paint field, whose text switches to the near-black

**Host Grotesk**: the only typeface, loaded at weights 400 to 600: regular, tightly tracked headings and body text, medium-weight buttons, card titles and labels, and a semibold wordmark (Google Fonts). A pale grey ground carries white cards and near-black panels with rounded corners. The opening's black field, the model photo frame, the charging photo and the contact photo each have a notch that a card, note or form sits in. Text blocks follow a 12-column grid. Paint is four full-screen colour fields, reviews a staggered three-column wall, and ownership two large cards, one white and one black. The footer wordmark and each paint name are sized from their character count.

## Questions

**Does the test-ride form send anything?**  
No. Name and valid email are checked in the test-ride form, after which a thank-you line appears and the fields clear. To collect requests, wire up Formspree or Netlify Forms following AGENTS.md, or delete the form and leave a phone link. Rewrite the thank-you line as well, since it promises an email within a working day. Its nextjs folder holds the page as a [Next.js landing page project](https://8b.com/templates/nextjs-landing-page/) with the form as a client component.

**What changes for phone visitors, for reduced motion and in older browsers?**  
On a phone the section links, phone and Order buttons hide behind the menu button and layouts become one column. With reduced motion, or in an older browser without CSS scroll-driven animations, the page is complete but static: nothing holds the screen, the paint fields stack and the model frame shows the first model. The bar still hides on scroll.

**Is there a way to get a scooter site like this without editing code?**  
Not with this file alone: it takes a developer or an AI coding agent. Write one line about your scooter brand and [8B's AI website builder](https://8b.com/) gives you a new site in its own design. It works inside Claude and ChatGPT too. Designing and restyling are free; going live needs hosting on Pro, $9 a month billed yearly.

## Is it the right base?

Pick this base when a maker sells three models and two ways to pay on one scroll. A dealer with many vehicles needs more pages, and a shop that takes payment needs a cart; this file has neither. For a moped seller laid out differently, see the [dealer-style moped](https://8b.com/templates/arco/) template. This build keeps the look and the scroll scenes without an animation library: about 30 KB of code gzipped, while the GSAP version downloads 78 KB over four more requests.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/electric-scooter-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 121 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 108 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
