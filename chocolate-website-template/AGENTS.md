# AGENTS.md: chocolate website template

One-page website for a bean-to-bar chocolate maker or chocolate shop with a counter, boxes and classes. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/chocolate-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/chocolate-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/chocolate-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/chocolate-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Merle Cacao` is 11, `Made in Leith` is 13.
- The giant title in the opening and the line "Made in Leith" in the footer set their size from style="--len:N", the number of characters (the title has 11, the footer line 13). When you change the text, update N on the same element.
- The origins scene reads six items and six deck cards, and the seasons scene reads four panels: these counts are written into the scene CSS (the scroll marks origins-mark-1 to origins-mark-12 and the nth-of-type rules). Keep the two lists of the origins in step and change the scene CSS if you add or remove items.
- The scroll marks (spans with data-8b-motion="mark" and data-8b-enter inside the nav, origins items and rooms rows), data-8b-bar and data-8b-bar-after on the header (the hide on scroll) and the data-8b-items, data-8b-split, data-8b-motion and data-8b-box attributes are read by the CSS and the page script: keep them on the elements that carry them.
- The two-bar mark in the wordmark, the spark on the opening rule, the orange field in the rooms rows and the dim veil in the seasons panels are drawn with CSS: recolour them through --color-1 to --color-7 in :root, where --color-3 is the one hot colour.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #0b0a0a (the near-black page ground, the three cards on the orange screen, and the text on the orange screens and on the hot button plates), `--color-2` #f2efec (main text, the light button plate on orange and the focus outline), `--color-3` #ff4e00 (the one hot colour: the opening's second screen and the visit section, primary buttons, prices, the badge, the plus marks, the rooms field and the footer line), `--color-4` #a59d97 (secondary text: section intros, tasting notes, captions, specs and the legal row), `--color-5` #181514 (raised cards for the letters, classes and questions, the delivery notice bar and photo tile grounds), `--color-6` #2c2826 (hairlines between sections, rows and menu items), `--color-7` #4c4542 (the dimmed farm names that wait for their turn in the origins list); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Order a box button on the first screen: now #seasons; owner's target: your online shop or box order page.
- Book a tasting link on the first screen: now #classes; owner's target: your tasting booking page, or keep #classes.
- How a bar is made button in the opening statement: now #rooms; owner's target: keep #rooms, or a page about your process.
- Reserve the winter, spring, summer and autumn box links in the seasons section: now #visit; owner's target: the order page of each seasonal box.
- Book a seat and Book a place buttons in the classes section: now #visit; owner's target: your class booking page for each class.
- Write to us button in the questions section: now #visit; owner's target: keep #visit or a mailto link to your email.
- Contact form and newsletter form in the visit section and the footer: now a mailto: action with the placeholder email address; it opens the visitor's mail program and does not store anything; owner's target: your form service or backend endpoint, or keep the mailto address with your own email.
- The form in `#visit` (fields `name`, `email`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The form in `#footer` (fields `newsletter`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Merle Cacao (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (43, Unsplash: opening 11, origins 6, seasons 8, rooms 5, counter 1, letters 5, classes 2, journal 3, visit 1, footer 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and company: "We opened Merle in 2016" with one grinder and a borrowed roaster; "Ltd, registered in Scotland" (journal, footer legal row). The brand name appears in the title, meta description, nav, opening, journal and footer.
- Sourcing claims: six named farms and origins with percentages (65 to 74%), "paid for before the harvest at three times the market price", sugar from one estate in Malawi, Maya growers' co-operative (opening, origins).
- Process figures: eleven-kilo roasting batches, seventy-two hours of grinding, six weeks of rest, Easter shells four millimetres thick, a drum "older than the shop" (opening, rooms, journal).
- Box details: four seasonal boxes with names, fillings, counts of 12 or 16 bonbons and months, "Reserve" links, "Boxes over £40 travel free across the UK" (seasons, navigation).
- Counter menu: six items, five drinks from £4.20 to £4.90 and a flight of three at £8.50, milk options, and the hours "Tuesday to Sunday, 10:00 to 17:30" (counter).
- Classes: Tasting flight £24, 45 minutes, Saturdays 11:00 and 15:00; Bonbon workshop £85, 3 hours, Thursday evenings, eight places; what each includes (classes).
- Reviews: five customers named with towns and what they bought; the portraits are stock photos of real people and their alt texts give the invented customer names (letters).
- Staff: Tomas Reid, head chocolatier, and his portrait (journal, letters).
- Articles: two titles with categories and the dates March 2026 and February 2026 (journal).
- Delivery and policies: UK delivery in two working days, June to August posting on Mondays and Tuesdays, twelve months shelf life, bonbons within three weeks, nut and vegan statements, company gifts from twenty boxes and six weeks' notice in December, wholesale in Scotland (questions).
- Location and contact: the placeholder address "1 Example Street, Leith, Edinburgh, EH6 0ZZ" in three lines, the shop hours Tuesday to Sunday, 10:00 to 18:00, the phone +44 131 000 0000 and the email hello@merle-cacao.example (visit, form actions in the visit section and the footer).
- Notes: "Bars wrapped in recycled card", "Four short emails a year" (footer), a coffee roastery next door (counter).

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. In older browsers, with reduced motion or with JavaScript off, the page shows its finished layout without the scroll motion: the letters wrap in a grid, the origins deck shows a fanned stack with its sixth card on top, the rooms rows stay unfilled and the nav row gets no dark backing on scroll. The opening and the seasons panels still stack with CSS sticky.
- Without JavaScript the bar does not hide on scroll and the smooth wheel scrolling does not run; the phone menu is a native popover and still opens, but a tapped link leaves it open (tap Menu again or press Escape), and the questions are native details elements. Only index.gsap.html switches the button label to Close.
- The contact form and the newsletter form use a mailto action: they open the visitor's mail program and do not store or send anything. Connect a form service before launch.
- The held screens have minimum heights: 540 px for the opening's first screen, 600 px for each seasons panel (640 px on phones) and 700 px for the letters row. On a shorter window the lower edge of a held screen stays below the window while it is held, so the count and months under each box card can be hidden.
- The dimmed farm names in the origins list and the faint heading words before they light up are decorative and low in contrast until they reach the reading line.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Merle Cacao left only in class names.
