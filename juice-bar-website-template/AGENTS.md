# AGENTS.md: juice bar website template

One-page website for a cold-pressed juice bar that sells a daily board and a weekly delivery case. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/juice-bar-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/juice-bar-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/juice-bar-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/juice-bar-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The splash, the drops and the photo shapes are CSS masks made from inline SVG paths, coloured by --color-3. Recolour the juice through the CSS variables, not by editing the paths.
- The growers photos are cut into strips by the script: each img carries data-8b-copies="5" and the clones read their own --copy and --copies. Keep one img per .g-photo and the attribute on it.
- The board scene reads data-8b-box on .b-wrap, .b-track, each .b-row and each .b-name, and anchors the track to the first and last row, so the number of rows is free but the attributes and the .b-lens, .b-track elements must stay.
- The case crate is a four-column CSS grid of twelve slots whose bottles are staggered by their position (--i in the scene), and the seasons section height and keyframes are written for exactly four panels: change those counts together with their CSS. The pulp items each have their own scroll timeline, so their number is free; keep .p-pour inside .p-body.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (page ground, text on the ink weekly case, the main button on that ground), `--color-2` #0e0e0e (text, the round buttons, the Send and Order buttons, and the ink ground of the weekly case), `--color-3` #f25430 (the juice: splash, drops, pour band, second-screen ground, phone menu sheet, button hover fills, the dot beside each question, bottles in the crate), `--color-4` #8f8f8f (resting grey of the huge capitals, labels on the ink ground, some crate bottles), `--color-5` #666666 (small secondary text: rail labels, inactive menu links, board numbers and ingredients, form labels), `--color-6` #e4e4e4 (hairlines: board rows, questions, the step rules, the season juice lines, the footer rules and the bar's line once you scroll); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, map, email, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Order for pickup button in the first screen: now #visit; owner's target: your online ordering page if you take pickup orders there, or keep it on the visit section and its form.
- Start a case button in the weekly case section: now #visit; owner's target: your subscription or checkout page, or keep it on the visit form.
- Ring ahead link in the board section, the phone links in the visit section and the footer: now a tel: link to the demo number; owner's target: your shop phone as a tel: link.
- Get directions link in the visit section: now a Google Maps search for the city; owner's target: the map URL of your shop.
- Send button of the form in the visit section: now a mailto: form that opens the visitor's email program; owner's target: your form service URL (Formspree, Netlify Forms or your own endpoint).
- The form in `#visit` (fields `name`, `email`, `topic`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name brix (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (15, Unsplash: opening 1, growers 3, press 3, pulp 3, seasons 4, visit 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Daily routine: pressed at "07:00", "nine juices" bottled "by half past nine" and sold the same day, fruit arriving at "half past five", leftovers at "four" going to a community fridge (opening, press, FAQ).
- The nine juices with their names, ingredients and prices (£5.20 to £6.00), and the rail "No. 02, 350 ml, £5.60" (opening, board, seasons).
- Growers: Sette Pini (Lentini, Sicily, "Eleven families", since 2021), Whitekirk Roots (East Lothian, since 2019), Ericht Bank (Blairgowrie, since 2020) and their harvest months (growers).
- Process claims: "No concentrate, no heat, no water added", "Four people, one hydraulic press", "two tonnes", glass bottles, "ginger goes in whole" (press).
- Waste partners and numbers: "about forty kilos" of pulp, a bakery on Great Junction Street that bakes crackers, a community growing space at Pilrig Park, "50p off" for a returned bottle (pulp).
- Weekly case: six bottles £30, twelve bottles £56, deliveries "Mon and Thu by 9", "anywhere in Edinburgh", pause any week, bottles collected (case, FAQ).
- Customer quotes with first names and districts: Ailsa, Tom, Priya, Callum, and the details in their captions (regulars).
- Seasons and date ranges: December to April, March to May, June to September, September to November, and the juice assigned to each (seasons).
- FAQ answers: keeps "three days", not pasteurised, "30p off" for your own bottle, no single-bottle delivery, delivery area "EH1 to EH17", allergen note about celery and almonds on Thursdays (questions).
- Opening hours: Monday to Friday 07:30 to 16:00, Saturday and Sunday 09:00 to 15:00 (visit, footer).
- Address and contacts: "1 Example Street, Edinburgh EH6 0ZZ", the phone 0131 000 0000 and hello@brix.example, the street name "Leith Walk" in the meta description, intro and footer line (title, description, visit, footer).
- Footer: "© 2026 brix juice ltd", put in your legal name.

## Known limits
- The scroll motion needs Chrome and Edge 138, Safari 26.2 or Firefox 159 or later, JavaScript on and reduced motion off. Otherwise the page shows its finished layout: the splash is hidden on the board, the pour band is full, photos are open, the crate is full and the seasons are a grid. The top bar then never gets its white ground and stays clear over the page.
- Without JavaScript the nav bar does not hide on scroll, the growers photos stay whole and the heading ink effect is off; the menu popover opens and closes with its buttons, but tapping a link in it does not close it. The questions and the links still work.
- The form is a mailto form: it opens the visitor's email program and needs a form service before it sends anything.
- The resting grey of the huge capitals is about 3.2:1 on white, enough for large type only; keep small text in the darker greys.
- The seasons stage is held for a long scroll and is sized for tall screens; on a short landscape screen the photos shrink and the panels are tight.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and brix left only in class names.
