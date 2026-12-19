# AGENTS.md: classic car website template

One-page website for a classic car restoration workshop, for owners of vintage and collector cars. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/classic-car-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/classic-car-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/classic-car-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/classic-car-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- `style="--len:N"` = characters in that display line, spaces included: `We are` is 6, `Brightwork` is 10.
- The wordmark is two spans with style="--len:6" ("We are") and style="--len:10" (the brand name); the first screen sizes the type from those numbers. If you rename the business, set --len to the new character count.
- The scroll motion reads the lists by position: the stages part computes every step's timing from the number of steps, the marques part from the number of rows, and the build book sheet is a five-column grid built for twelve photos with the lead photo spanning two columns and two rows. Adding or removing items changes the timing, so check the scroll after you do.
- Each marques row sets its own offset in style="--mq-shift:N" (a share of the screen width); keep one value per row. The build book and contact motion use measurements the script writes from data-8b-box elements, so keep those attributes on the stage, sheet, lead photo and the two heading lines.
- The paint strip in the first screen is two stacked photos clipped by CSS, not a drawn effect: the top photo is the glossy car, the one beneath is the rusted one. Replace both with photos of the same framing.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #f1f2f1 (page ground, the light bands and text on the dark grounds), `--color-2` #1b1a18 (text on the light bands, the dark sections, primary buttons and the ink of the display words), `--color-3` #d3201b (the only saturated colour: leading band of the ink effect, step numbers, button hover fills, the marques ground and the red edges of the paint strip), `--color-4` #5e5c58 (intro paragraphs, durations and captions on the light bands), `--color-5` #aaa79f (secondary text, labels and field borders on the dark grounds), `--color-6` #2c2a27 (form fields, hairlines on the dark grounds and the ground behind the held photo frame), `--color-7` #d4d5d3 (hairlines and dividers on the light bands, and the ground behind the build book photos); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book an assessment button in the first screen: now #contact; owner's target: your booking page, or keep #contact once the form is connected.
- Book a free assessment button in the footer: now #contact; owner's target: your booking page, or keep #contact once the form is connected.
- Request an assessment button in the contact form: now submits the form to #, nothing is sent (index.html has no form script; index.gsap.html checks the required fields and shows a thank-you line); owner's target: your form handler URL in the form's action, or a form service.
- Telephone link in the contact details: now a tel: link to a placeholder number; owner's target: the workshop's real number, in both the tel: link and the visible text.
- Email link in the contact details: now a mailto: link to a placeholder address; owner's target: the workshop's real address, in both the mailto: link and the visible text.
- The form in `#contact` (fields `name`, `email`, `phone`, `car`, `path`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Brightwork (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (37, Unsplash: opening 2, stages 4, restorations 9, paths 3, bench 4, buildbook 12, handover 2, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Business: "Brightwork Restoration Ltd" and "Brightwork Restoration", Ludlow, Shropshire (title, meta description, opening, footer, copyright).
- Scope: British and European classics built between 1948 and 1979, eleven people, six bays, one car on each bench (title, meta description, opening).
- Founded and membership: "since 1994", "former tannery", "Members of the Guild of Motoring Restorers" (footer).
- Durations: two to four, four to eight, and twelve to twenty months (paths, faq).
- Finished cars: Jaguar E-Type 1963 Series 1 coupé, 2,300 hours; Alfa Romeo Giulia Super 1967; Porsche 356 Speedster 1958 with a shell from a Cotswold barn and an engine traced to a collector in Bremen (restorations).
- Staff: Imran Qureshi (twenty-six years on the English wheel), Owen Pryce (paint chips kept since 2009), Maggie Hale, Dan Ellery (bench). The portraits are stock photos of real people (bench).
- Build book: "around 2,400 photographs", invoices, paint codes and part numbers handed over with the keys (buildbook).
- Shakedown: at least five hundred miles on Shropshire lanes, the A49 at night (handover).
- Customer quote: "Richard Moss, Series 1 roadster, collected in May" and the quote itself (handover).
- Marques and years: Jaguar, Aston Martin, Austin-Healey 1948 to 1975; Alfa Romeo, Lancia, Fiat 1954 to 1979; Porsche, Mercedes-Benz, BMW 1950 to 1977; MG, Triumph, Lotus, Jensen 1949 to 1979 (marques).
- Terms: a free assessment of about an hour, stage-by-stage quotes held unless the brief changes, photographs at the end of each stage, owner visits on weekdays by appointment, collection on an enclosed trailer anywhere in mainland Britain and from the Channel ports (faq, contact).
- Address, hours and contact: the placeholder address "1 Example Street, Ludlow SY8 0ZZ", weekdays 8:00 to 17:30 and Saturdays by appointment, 01584 000 000 and bench@brightwork.example (contact).
- Form replies: "We will call you within two working days" (the thank-you line in index.gsap.html, also stored as data-sent in index.html).

## Known limits
- The contact form sends nothing. In index.html it posts to # and reloads the page, with no thank-you line; index.gsap.html checks the required fields and shows the thank-you line. Connect a form handler in both.
- The scroll motion plays in browsers with scroll-driven animations (Chrome and Edge 138, Safari 26.2, Firefox 159 or later). Older browsers, reduced motion and switched-off JavaScript show the finished layout without it, with the stages as four plain screens. In those cases the bar never gets its pale ground, so its dark wordmark and links are hard to read over the dark sections.
- Without JavaScript the bar does not hide on scroll and the smooth wheel scrolling is off. The phone menu is a popover and still opens, but it stays open after you tap a link.
- The outlined display words, such as the Preserve and Repair words and the unfilled names during the scroll, are thin lines; check their contrast on your own colours.
- The two pinned parts, stages and the build book, are one screen tall, so on short phones in landscape the text and lists in a stage can crowd the photo.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Brightwork left only in class names.
