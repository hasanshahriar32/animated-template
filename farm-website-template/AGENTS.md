# AGENTS.md: farm website template

One-page website for a pick-your-own fruit farm that also sells jam and holds evening events. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/farm-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/farm-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/farm-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/farm-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- Selectors the scripts use:
  - `scene:grown-strips`: `.js` `.grown__list`
- `style="--len:N"` = characters in that display line, spaces included: `Pippin Row` is 10.
- The farm name is set in two places at a size worked out from its length: the h1 in the opening and the handwritten footer mark each carry style="--len:10" (the number of characters of the name, spaces included). Update it when you change the name, or the word will overflow or look small.
- The strawberry strips in the grown section sit in a four-column CSS grid (two columns on phones) and the motion reads the position of each item by its order; keep four items there, or change the column counts in the CSS together with the markup. The script makes the copy of each caption name that the opened frame uses (data-8b-copies), so keep that attribute on the name.
- The seven snapshots are placed by nth-child rules in the CSS and each has its own --snapshots-depth inline; the four evening tickets get their stacking order from nth-child rules. Add or remove items together with those rules. The photo at the top of the opening carries data-8b-copies="6"; the script makes the row copies from it.
- The ticket shapes (notched corners), the stamp and the dots in the logo are CSS, not images: recolour them through the colour variables at the top of the style block.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #f5f2e8 (page ground with a faint paper grain, text on the dark green screens, field fill, the button on dark grounds), `--color-2` #1e3a28 (body text, the dark second screen of the opening, the evening tickets, button hover fill, ticket borders and dashed edges), `--color-3` #a6cba6 (ticket fill for the header, the price ticket and the slot form, the menu and footer ground, the ground behind photos while they load), `--color-4` #4c875a (the wordmark, section headings, hairlines, two of the three logo dots, crop names out of focus), `--color-5` #f3a266 (the one action fill on buttons, the last statement line on the dark screen, focus outline and hover fill on dark grounds), `--color-6` #b8293a (ripeness: the crop name in focus, handwritten status notes, kitchen prices, stage words, one logo dot, focus outline and hover colour); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, map, form, email, phone, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a picking slot button in the first screen: now #visit, the slot form at the foot of the page; owner's target: your booking system URL if slots are booked elsewhere, or keep it on the form.
- Book a late slot, Book a morning, Ask for a seat and Plan a visit links in the evening tickets: now #visit; owner's target: the booking or enquiry page of each event, or keep them on the form.
- Hold my slot button in the form in the find-the-gate section: now a form with action "#"; the browser checks the required fields, then the page reloads with the entries in the address bar and nothing is sent; owner's target: your form service, booking system or email handler.
- Open in maps link in the find-the-gate section: now a Google Maps search for Lynsted, Kent; owner's target: the map link of your farm gate.
- Instagram and Facebook links in the footer: now the home pages instagram.com and facebook.com; owner's target: your own profile URLs.
- The form in `#visit` (fields `day`, `time`, `pickers`, `name`, `email`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Pippin Row (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (32, Unsplash: opening 1, whats-ripe 6, how-picking-works 3, picked-red 4, seen-in-the-rows 7, farm-kitchen 6, evenings 4, find-the-gate 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Size and crops: "twelve acres", "six crops" (meta description, opening, what's ripe).
- Seasons and places: strawberries late May to early August in rows 3 to 7 of the low field, raspberries mid June to late September, cherries most of July in the old orchard, plums mid August to mid September (Victoria and Opal), apples in September and October ("eleven varieties"), pumpkins the last three weeks of October in the barn field (what's ripe).
- Prices per kilo: strawberries £6.80, raspberries £11.50, cherries £9.40, plums £4.20, apples £2.80, pumpkins £2.50 to £9 each (prices).
- Farm kitchen prices: jam £5.50 a jar ("batches of eight jars"), apple juice £4 a bottle, cherry pie £14 whole and £3.50 a slice, plum and almond tart £12, ready-picked punnets £5 for 500 g (farm kitchen).
- Opening hours: "Gate open today, 9am to 6pm" (navigation), Monday to Thursday 9am to 6pm, Friday until 9pm in June and July, weekends 8.30am to 6pm, closed November to April except the honesty shelf (find the gate, footer season line).
- Events and dates: late picking on Fridays in June and July 5pm to 9pm, little pickers' mornings on Tuesdays in the summer holidays 9am to 11am with a story at half past ten, an orchard supper on one Saturday in August from 6.30pm, pumpkin weekends in the last three weekends of October (evenings).
- Booking rules: "Weekend mornings fill up by Thursday", booking needed only for weekend mornings and evening events, school groups on weekday mornings from June to October (how picking works, questions).
- Visitor rules: dogs on leads in the orchards and barn field but not in the strawberry field, card or cash at the hut, firm grass paths for wheelchairs and buggies, toilets and baby change by the car park, closing the low field in heavy rain and saying so on Instagram by 8am (prices, questions).
- Place and directions: Lynsted, Kent, "ten minutes off the M2 at junction 5", the A2 and the red flags, Teynham station "a twenty-minute walk", the address "1 Example Lane, Lynsted, Kent ME9 0ZZ" (find the gate).
- Contact: email and phone in the footer, the social handle "@yourfarm" and the profile links (footer, seen in the rows).
- Farm details: bees from hives along the hedge, a trial row of blueberries, "a shelf of our jam" by the gate, a coffee van at late picking, the honesty shelf with a tin (picked red, seen in the rows, how picking works, evenings).
- Footer: "© 2026 Pippin Row Farm, Lynsted" and "Grown and picked in Kent": put in your legal name and place.

## Known limits
- Scroll-driven motion needs a current browser (Chrome and Edge 138, Safari 26.2, Firefox 159 or later). Older browsers, reduced motion and switched-off JavaScript show the finished layout without it: the opening photo sits above the dark screen, the strawberry strips stay narrow, the evening tickets stay in a plain list, the kitchen cards wrap in a grid and every crop name shows in berry red. With reduced motion the bar still hides on scroll and the hover effects still run.
- The browser checks the slot form's required fields, then the page reloads with the entries in the address bar and nothing is sent; index.html has no script for the form, so its thank-you and error lines (data-done, data-error) show only in index.gsap.html. Connect the form to your own booking or email service.
- Without JavaScript the bar does not hide on scroll and the menu does not close when you tap a link in it; the menu still opens and closes with its buttons, and the questions open natively.
- The deep green headings are about 3.8:1 on the off-white ground, so they are meant for large type only; keep small text in the dark green.
- The held parts add scrolling: the opening photo about 2.2 screens, the strawberry strips 2.8 screens, the kitchen row as long as its overflow (about 1.7 screens at 1440 by 900, more on phones), and the evening tickets stick one under another until the list ends.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Pippin Row left only in class names.
