# Free HTML garden center website template with scroll animations and no libraries

Our garden center website template gives a garden centre or plant nursery one free HTML page. It carries eight departments, the fourteen weeks a plant spends growing, four seasonal benches, a plant clinic, six workshops, a café and three delivery tiers. Deep glasshouse green, lime highlighter marks, no JavaScript libraries, 31 KB gzipped, easy for an AI agent to reshape.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/garden-center-website-template/)** · **[Use this template](https://github.com/new?template_name=garden-center-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/garden-center-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/larchmoor/)**

<a href="https://8bsite.github.io/garden-center-website-template/"><img src="previews/desktop.png" alt="Garden center website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/garden-center-website-template/"><img src="previews/phone.png" alt="Garden center website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/garden-center-website-template/"><img src="previews/scroll.gif" alt="Garden center website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/garden-center-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/garden-center-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/garden-center-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/garden-center-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my garden center or nursery: name, what we grow, departments, seasonal plants and events, clinic or class times and prices, café menu, delivery tiers, reviews, opening hours, address, phone>. Replace the name, copy, photos, prices and dates first. Keep the four seasons, the eight department panes, the data-8b-items lists and the data-8b-box elements. Connect both forms. Ask me for missing facts and never invent prices, dates, reviews, hours or contacts.
```

In Cursor (Grok Build), in Codex or in Claude Code, a garden center website template works quickest when the agent asks the shop about what only the shop knows: departments, hours, clinic times, workshop dates, café menu, delivery prices and reviews, none of it invented. When you vibe code it, tell the agent to leave the four seasons and eight panes alone, since the scroll motion depends on them. For React the package also has a Next.js 16 version using Tailwind CSS v4, explained in [Next.js website design with AI agents](https://8b.com/templates/nextjs/).

No agent? Click **[Use this template](https://github.com/new?template_name=garden-center-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: announcement bar, logo mark with the Larchmoor word, six links, a Plan a visit button and a full-screen menu on small screens. The script hides the header when you scroll down and shows it on scroll up, and the announcement bar slides away once the page is past it.
- **Plant Today. Bloom All Year.**: two screens: a hero headline with a photo that swells to full screen and flying plant labels, then a green glass lattice of eight department panes. On load the headline lines, lead and photo slide in while the photo pans and the labels swing in loops; on scroll the held photo opens to full screen and its labels fly out, then the green sheet rises and the eight panes are planted two at a time.
- **Grown Here, Not Trucked In.**: a plant's fourteen weeks in four photo frames that grow taller on a soil line. On large screens the section is held for under one screen of scroll while a soil line grows and four small squares open into taller photo frames, each with its caption; phones skip the hold.
- **The Year on Our Benches.**: sticky list of the four seasons beside four seasonal benches; the section's ground changes from mint to summer tint, white and frost. As each bench arrives the lime marker moves to the next season name and the section ground changes from mint to summer tint, white and frost.
- **Bring Us a Leaf.**: mint panel with a photo, the Saturday plant clinic and three steps. The photo drifts inside its frame, the marker sweeps in behind the marked heading word and the three steps grow up one after another.
- **Learn It at the Potting Bench.**: deep green panel with a sticky text column and six workshop cards in two columns. On large screens the two card columns travel against each other and lock into their stagger by the middle of the panel; on phones each card slides in sideways, from the left or the right.
- **Lunch at the Potting Shed.**: full-width café band over a photo with a three-line menu and a button. The photo drifts behind the band and the three menu lines grow up one after another.
- **We'll Bring It Home. We'll Plant It Too.**: three delivery tiers; the green of the middle tier starts as one field over the row and contracts onto it. A green field covers the whole row and contracts onto the middle tier, uncovering the two others.
- **Regulars Say It Best.**: sticky heading with three large customer quotes that ink in word by word. As a review rises, its words ink in one at a time out of a pale tint, and then the lime marker sweeps in behind the marked phrase.
- **Join the Growers' Club.**: lime panel with four member perks and an email sign-up form. The four perks grow up one after another; the two rings stay still.
- **Come and Find Us.**: hours card, entrance photo and getting-here card that open out of a slot, then a question form. The entrance photo opens from a narrow slot while the hours card and the getting-here card slide out from behind it; on phones it opens from a band and the cards slide down.
- **Footer**: deep green footer with logo, tagline, social icons, three link columns and the copyright. The four footer columns grow up one after another when the footer reaches the screen.

## Design

![#f2f5f1](https://img.shields.io/badge/-%23f2f5f1-f2f5f1?style=flat-square) the page ground and the navigation bar, a cool near-white  
![#13201b](https://img.shields.io/badge/-%2313201b-13201b?style=flat-square) text, fine rules and field borders on the light grounds, the darkest colour  
![#163c35](https://img.shields.io/badge/-%23163c35-163c35?style=flat-square) deep glasshouse green: announcement bar, full-screen menu, workshops panel, café overlay, chosen delivery tier, footer, dark buttons, logo mark and step numbers  
![#d6f26b](https://img.shields.io/badge/-%23d6f26b-d6f26b?style=flat-square) lime: highlighter marks behind words, primary buttons, the club panel, date badges, prices on dark panels, footer headings and the link sweep on hover  
![#dbece4](https://img.shields.io/badge/-%23dbece4-dbece4?style=flat-square) mint: the clinic panel, the question form, the mint department panes, tick circles and the spring ground of the seasons section  
![#4a5852](https://img.shields.io/badge/-%234a5852-4a5852?style=flat-square) secondary text: leads, captions, meta lines and hours  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) white cards for tiers, hours and directions, badges, form fields, the white pane and text on deep green  
![#e1e8ea](https://img.shields.io/badge/-%23e1e8ea-e1e8ea?style=flat-square) frost: the winter ground of the seasons section and the ground behind the winter photo  
![#eef7cd](https://img.shields.io/badge/-%23eef7cd-eef7cd?style=flat-square) summer tint: the summer ground of the seasons section and the ground behind the summer photo

**National Park**: the only family, loaded as one variable font across weights 400 to 800: headings sit at 800 and are set close with negative tracking, titles and quotes at 700, body at 17px and 400, buttons and labels at 700, and an uppercase letter-spaced wordmark (Google Fonts). Rounded panels with 28px corners in deep green, mint and one lime panel sit on a cool near-white page. Several heads are two columns, a heading beside a lead, with white cards for tiers and hours. The first screen is a rounded photo with three labels, followed by a four by two lattice of eight panes. Seasons and reviews keep a sticky side column, workshops are two staggered columns, and every section heading ends in a full stop.

## Questions

**Can a plant nursery, florist or landscaper use it?**  
Yes for a nursery or plant shop: as a plant nursery website template it needs only new facts. A florist can keep the classes, café and delivery tiers. A landscaper who wants a landscape website template needs project galleries, which this page lacks; [a crew that builds patios and lawns](https://8b.com/templates/loam/) fits better.

**Which libraries come with the page, and how does an old browser show the benches?**  
No JavaScript libraries load. The page is 31 KB gzipped, whereas the GSAP build, which adds GSAP, ScrollTrigger, SplitText and Lenis, is 76 KB. Scroll motion starts at Firefox 159, at Safari 26.2 and at Chrome and Edge 138. Other browsers, reduced motion and no JavaScript show it finished, each pane, photo and caption in place.

**Do the two forms send anything?**  
No. The Growers' Club sign-up and the Ask a grower form post to the page's own address and show no thank-you line, because index.html has no form script; the thank-you text sits in data-done attributes that only the GSAP build shows. To make them work, send them to Formspree or Netlify Forms; AGENTS.md lists the steps, and keep the fields.

## Is it the right base?

This template suits a business that sells plants and a day out: seasons, classes, lunch and delivery in one scroll. A business built around a single evening event with food stalls fits [a street-food market page](https://8b.com/templates/moonbite/) better, and a shop with thousands of products needs a catalogue, because this page has no basket, search or stock list. A grower with no wish to touch code can describe the nursery to the 8B builder instead.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, form, phone, email, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/garden-center-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 130 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.4 from jsDelivr, 99 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
