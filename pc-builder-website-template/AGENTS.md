# AGENTS.md: PC builder website template

One-page website for a custom gaming PC builder who sells hand-built rigs by spec call. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/pc-builder-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/pc-builder-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/pc-builder-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/pc-builder-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Caldera ®` is 9, `Ready to play?` is 14.
- The ring of eight cards in the opening is sized in CSS for exactly eight cards (each is turned by one eighth of a turn) and each card carries its own --i and --lean in a style attribute. Keep eight cards or change the angle in the opening CSS.
- The builds deck is built for six cards (a count in the section CSS and the scroll length), the process ruler for five steps (the pin length and the tick spacing) and the tiers fan for three cards, with the middle one still. Match the counts, or edit those values.
- The wordmark in the opening and the closing line in the footer fit the box through style="--len:N", about the number of characters (9 for the wordmark Caldera with its ® mark, 14 for Ready to play?). Update --len when you change the text.
- The promise tiles read their start offsets from inline custom properties (--promise-article-pm-tile-...). Keep them on a new tile, or it starts at the default offset. The red glow, the arcs and the lit rings are CSS gradients, recoloured through the --color variables in :root.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #eceef1 (page ground and light sections, form fields, question rows and text thread panels), `--color-2` #0a0a0c (text over the pale sections, plus the fill of every dark panel, the navigation pill, build cards and the middle price card), `--color-3` #d42f0e (the one hot accent: main buttons, section ticks, the process cursor, price list dots, the return tile and focus outlines), `--color-4` #565961 (secondary text, leads and field labels on light grounds), `--color-5` #f5f6f8 (text on dark panels and on the accent, and the wordmark pill in the navigation), `--color-6` #a2a5ad (secondary text on dark grounds: pills, part notes, build card lines and footer text), `--color-7` #1a1b20 (raised dark surface: ring card faces and navigation link hover), `--color-8` #d5d8de (hairlines, field borders and the hover fill of a question row), `--color-9` #5b2cf0 (violet in the conic light behind the opening and in the warranty tile ring), `--color-10` #22c4ff (cyan, the second cool colour in the same light), `--color-11` #ffffff (promise tiles and price cards on the pale sections, and the fill behind the customer text threads and the questions block); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Spec my rig buttons in the nav and the first screen, Book a spec call buttons in the phone menu and the questions card, the three tier buttons (Start with Starter, Spec a Main rig, Plan a Flagship): now #contact; owner's target: your booking page for spec calls, or keep #contact once the form is connected.
- See recent builds and Meet the bench buttons in the first screen: now #builds and #bench on the page; owner's target: keep, or point to a gallery or a team page.
- Phone link in the questions card: now a tel: link to a placeholder number; owner's target: your own tel: link.
- Email link in the Direct block of the contact section: now a mailto: link to a placeholder address; owner's target: your own mailto: address.
- The form in `#contact` (fields `name`, `email`, `budget`, `games`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Caldera Rigs (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (39, Unsplash: opening 8, builds 6, bench 7, glass 2, process 5, promise 1, players 4, contact 6): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Prices: starting prices $1,450 (Starter), $2,800 (Main rig) and $4,900 (Flagship), the budget options in the form (tiers, contact).
- Warranty and returns: three years on parts and labour, a free yearly service, a 30 day return for a refund less return shipping (promise, opening).
- Timing: about three weeks from call to doorstep, a day by day schedule, shipping in about two, three or four to five weeks, 48 hours of burn-in (process, tiers, opening).
- Founding and team: building since 2019, six builders, a six-person workshop in East Austin (opening, footer, page title and meta description).
- Address, phone, email, hours: 1 Example Street Austin, TX 78700, +1 (512) 000-0000, bench@caldera.example, weekdays 10:00 to 18:00 CT and Saturday by appointment (contact, faq card).
- Service area: shipping anywhere in the continental US, home setup and pickup within 60 miles of Austin (process, tiers, promise, faq).
- Terms: a 30% deposit once the parts list is approved, a free spec call, a free check-up for upgrades (faq).
- The six builds: names, owners' stories, specs such as 23 dB, 10 L, 128 GB and 4K 240 Hz (builds).
- Test report readings: CPU 71 °C, GPU hotspot 78 °C, idle noise 24 dB (promise).
- Customers named on the page: Marcus Bell in Houston, Diego Alvarez in San Antonio, Sam Okafor in Denver and Jess Moreau in Austin, their messages and rigs (players); the portraits are stock photos of real people.
- Parts and options: Gold rated power supplies, eleven sleeving colours, 2 TB, 4 TB and 32 GB or 64 GB configurations, matched memory kits (bench, glass, tiers).
- Legal name and notice: "Caldera Rigs LLC" and "© 2026" (footer); the Instagram, YouTube and Discord links point to the home pages of those sites.

## Known limits
- The scroll motion needs Chrome and Edge 138, Safari 26.2 or Firefox 159 or later, JavaScript on and no reduced motion setting. In other cases the page shows the finished layout without the scroll motion: the ring is still, the builds and process are plain lists, the glass window stays small.
- The form does not send anything. In index.html no script handles it: the browser checks the required name and email, then posts to the same address, which a static host may answer with an error page, and the thank-you line stays hidden. Only index.gsap.html stops the post and shows the thank-you line. Connect your own form handler.
- The nav hide on scroll, the smooth wheel scrolling and the section reveals need JavaScript. With JavaScript off the bar stays in place and the FAQ and links work; the phone menu opens and its Close button works, but tapping a link in it leaves the menu open over the page.
- Several dark panels use small grey text on near-black grounds (the pills, the part notes, the build card lines); check the contrast after you change the colour variables. The held screens (builds, glass, process) are tall on phones and short screens, so test them at 375 px and in landscape.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Caldera Rigs left only in class names.
