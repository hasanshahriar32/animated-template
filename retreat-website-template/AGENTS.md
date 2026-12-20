# AGENTS.md: retreat website template

One-page website for a meditation or retreat house, with dated retreats, a daily timetable, teachers, rooms and an enquiry form. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/retreat-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/retreat-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/retreat-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/retreat-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Tarn` is 4, `Still.` is 6.
- The wheel in practice is placed by nth-child rules, one angle for each of exactly eight items, and the scene's start offsets use eight measured boxes (practice-l1 to practice-l8). Add or remove an item only together with those rules.
- The rooms section is built for four rooms: --rooms: 4 sets the section height and the scene styles the second to fourth photos by nth-of-type. The day colours depend on the data-band values dawn, morning, noon, afternoon, evening, dusk and night, in that order.
- The wordmark in the first screen, the word "Still." and the footer wordmark are sized from style="--len:N", the number of characters; update N when you change the text. The two words of "Alone, together" are measured by the page script, which also makes the second half of the photo.
- The hall at the start, the waterline and the field behind the day are made of CSS and the colour variables in :root (--color-1 to --color-8): recolour them there. The retreat cards can be more or fewer; the track length is measured by the page script.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #e0e1e0 (page ground, the opening's second screen, morning and afternoon bands of the timetable, teachers and contact grounds), `--color-2` #111212 (text, the dark grounds of retreats and rooms, the door photo's ground, the night band, filled buttons), `--color-3` #575b5c (secondary text: notes, glosses, roles, field underlines, grey words under the opening), `--color-4` #ffffff (retreat cards, the noon band, the questions and footer grounds, text on dark grounds and photos), `--color-5` #b4b8b9 (hairline rules and borders on light grounds, the evening band, the grid lines of the shared photo), `--color-6` #a0a5a6 (the note about places under the retreats heading, on the dark ground), `--color-7` #c6cdd1 (the dawn band of the timetable and the colour field it starts from), `--color-8` #3c4346 (the dusk band of the timetable and the ground behind retreat and room photos); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a stay button in the nav and the phone menu: now #contact; owner's target: your booking page, or keep #contact.
- Book a retreat button on the first screen: now #contact; owner's target: your booking page, or keep #contact.
- Five Book links (one per retreat card) in Retreats, and the Write to the house button in the closing band: now #enquiry (the enquiry form); owner's target: a booking page for each retreat, or keep #enquiry once the form is connected.
- Instagram link in the footer: now https://www.instagram.com/; owner's target: your Instagram profile.
- Newsletter link in the footer: now a mailto link with the subject Newsletter; owner's target: your newsletter sign-up page.
- Bursaries link in the footer: now #faq; owner's target: a page about bursaries and pay-what-you-can places, or keep #faq.
- The form in `#contact` (fields `name`, `email`, `retreat`, `note`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Tarn (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (19, Unsplash: opening 2, house 3, together 1, retreats 5, teachers 3, rooms 4, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and history: "Sitting together since 2009" (opening), "a shepherd's farm until 1971" (house), Marian Holt's first long retreat in 1987 (teachers).
- Place: Hollin Tarn, Hollin Fell, Coniston, Cumbria, "three hundred metres above the nearest road" (opening, contact, footer, page title and meta description); the address, phone and email are placeholders.
- Retreats, dates and prices: First Sit (2 nights, 6 to 8 Nov, 4 to 6 Dec, 15 to 17 Jan, from £240), Five Days Quiet (22 to 27 Nov, 21 to 26 Feb, from £620), Lake Walks (11 to 14 Mar, 8 to 11 Apr, from £380), The Long Quiet (2 to 12 Jan 2027, from £1,150), Saturday Practice (first Saturday of each month, 10:00 to 16:00, £45) (retreats, title "Retreats, 2026 to 27").
- Pricing policy: "A third of the places each season go at whatever you can pay", prices covering room, meals and teaching (retreats, faq, footer link Bursaries).
- Teachers: Marian Holt, Tomás Reyes and Ines Adeyemi with their roles and histories (a joiner who built half the hall, a psychotherapist); the portraits are stock photos of real people (teachers).
- Daily timetable: eleven times from 05:45 wake bell to 21:00 silence, with a forty-minute first sitting, porridge, an hour of work, lunch at 12:30 and the evening sitting at 19:00 (day).
- Rooms: The Boathouse sleeps two with a shared bathroom, eight Forest Rooms with a basin each, The Loft sleeps six, The Barn Room is the only double with a stove; linen, towels and a hot-water bottle on the bed (rooms).
- House rules and capacity: silence from the evening sitting until after lunch, one bowl at every meal, phones in a box by the door, "Forty cushions" (house, together, faq).
- Food and access: vegetarian food, allergies cooked around, signal only at the gate, a house line that takes messages (faq).
- Contact details and times: phone hours "Weekdays, 10:00 to 16:00", the minibus from Oxenholme at 15:10 on retreat Fridays, the answer promises "usually the same week" and "within two days" (contact, faq).
- Legal line: "a registered charity in England and Wales" (footer); remove or replace it if the owner is not a charity.
- Beliefs: "Nothing here asks you to believe anything" and "No" to being religious, "a skill, not a belief" (opening, faq).

## Known limits
- In browsers without scroll-driven animations (before Chrome and Edge 138, Safari 26.2, Firefox 159), with reduced motion or with JavaScript off, the page shows its finished layout without the scroll motion: the wheel and rooms are static, the retreats wrap in a grid.
- The top bar turns grey only where the scroll motion plays: in older browsers, with reduced motion or with JavaScript off it stays transparent, and its white links and menu button are hard to read over the light sections.
- Without JavaScript the nav no longer hides on scroll and the phone menu stays open after a link is tapped until its button or Escape closes it; the questions, the form's required fields and all links still work.
- The enquiry form has no script in index.html: Send enquiry posts the page back to #enquiry (a static host may answer with an error) and the thank-you line stays hidden. Only index.gsap.html shows the line, and neither sends data. Connect the form to your own service.
- The pinned stages (practice, together, rooms) are one screen tall with their overflow hidden; on short or landscape phone screens the eight wheel labels can be cut off and the room names can run into the captions.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Tarn left only in class names.
