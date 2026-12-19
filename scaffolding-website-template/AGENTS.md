# AGENTS.md: scaffolding website template

One-page website for a scaffolding contractor who works for builders, roofers, housing associations and homeowners. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/scaffolding-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/scaffolding-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/scaffolding-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/scaffolding-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `BAYLIFT` is 7.
- The wordmark in the footer is split into letters by the script, and its size comes from style="--len:7", the number of characters. When you rename the brand, change the word, the --len value and the wordmark in the first tile and the menu.
- The process tower and the reviews stack are built for five stages and three cards: the ranges in scene:erect and the nth-of-type rules in scene:stack are computed for those counts, so adding or removing items needs the CSS changed too.
- Each service tile carries inline custom properties (--services-li-sv-bay-translate-from and its variants) for its start offset in scene:level; the six values differ on purpose, and the grid is six columns wide on desktop.
- The status card faces, the tower fill, the yellow rule and the wrap tiles over the featured photo are CSS, not images: recolour them through the --color variables. The wrap tiles come from one tile with data-8b-copies="41", and the grid size (6 by 6, 6 by 7 at 900px and below, 4 by 4 when the frame is narrower than 520px) is set by a media query and a container query on the photo frame.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #f1f3f5 (page ground between tiles, and the fill of process tiles, crew fact rows, review cards and form fields), `--color-2` #ffffff (white tiles and cards, and the text on black panels), `--color-3` #0b0b0c (text, black panels, the menu overlay, dark buttons and the Do not use face), `--color-4` #ffef14 (the only saturated colour: action tile, second screen, contact panel, Safe to use face, button fills, rules and labels on black), `--color-5` #5f6267 (grey first halves of headings, quieter text and the labels above form fields on the light tiles), `--color-6` #17181a (dark tiles inside the black panels and the lines under menu and footer links), `--color-7` #a3a6ab (grey first halves of headings and secondary text on black panels), `--color-8` #d6dade (hairlines, field borders, client tile borders and the checklist rules); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Get a quote button in the top bar: now #contact; owner's target: your online quote page, or keep #contact once the form is connected.
- Book a site survey button on the first screen: now #contact; owner's target: your survey booking page, or keep #contact.
- Book the survey button in the process section: now #contact; owner's target: your survey booking page, or keep #contact.
- Privacy and Terms of hire links in the footer: now #footer (they only scroll to the footer); owner's target: your privacy policy and terms of hire pages.
- Instagram and LinkedIn links in the footer: now the home pages https://www.instagram.com/ and https://www.linkedin.com/; owner's target: your own company profiles.
- The form in `#contact` (fields `name`, `phone`, `email`, `postcode`, `job`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Baylift Scaffolding (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (10, Unsplash: opening 2, projects 3, crew 1, street 1, reviews 3): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and experience: "Twenty-two years of tube, fittings and system scaffold" (opening).
- Location and coverage: West Yorkshire (title, meta description, opening, clients), the yard in Stourton, Leeds and the address "1 Example Road, Stourton, Leeds LS10 0ZZ" (opening, contact, footer); the phone 0113 000 0000 and survey@baylift.example are placeholders.
- Standards and credentials: TG20 compliance sheets, an engineer's design for tall or loaded work, carded crews, "employed by us, not an agency" (opening, process, crew).
- Inspection promises: a handover certificate on day one, an inspection every seven days and after storms or alterations, load class 3 on the tag (process, inspections).
- Service promises: the call back within a working day, a survey within the week, a written quote with a drawing and a free visit (contact); one contact from survey to strike (opening).
- Jobs and figures: Georgian terrace in Leeds city centre (four townhouses, five lifts, fourteen weeks, two alterations), chapel re-roof in Horsforth (eleven weeks), apartments in Holbeck (twelve storeys, thirty-one weeks) (projects).
- Clients: the twelve names such as Harcastle Build, Aire Valley Homes and Kirkstall Restoration are invented and must be replaced with real, agreed clients (clients, projects, reviews).
- Reviews: Dean Whitaker (Harcastle Build), Priya Lund (Aire Valley Homes) and Hannah Booth (Headingley) with quotes about programme, residents and a chimney rebuild; the portraits are stock photos of real people (reviews).
- Hours: Mon to Fri 7:00 to 17:00 and Sat 7:00 to 12:00 (contact), yard open Mon to Fri 7:00 to 17:00 (menu).
- Pavement work: council licences, lamps at the kerb, hoarding, fans, gantries and printed wraps (street).
- Company details: "Baylift Scaffolding Ltd, Registered in England and Wales" (footer); a real company number, insurance and trade body memberships go here if you show them.
- Crew claims: new apprentices every year, rescue kit, radios and a trained first-aider on every gang, one chargehand per job, a Monday toolbox talk and Friday loading (crew).

## Known limits
- Without scroll-driven animation support (older browsers), with reduced motion or with JavaScript off, the page shows the finished layout without the scroll motion: the client names do not run as bands, the wordmark is not split into letters and the walkway photo stays an inset card. The review cards still stick as you scroll, and the top bar still hides on scroll down unless JavaScript is off; without JavaScript the menu opens and closes with its buttons but stays open after a link is clicked.
- The form sends nothing: in index.html it has no sending code, posts to # and shows no thank-you line; the thank-you line works only in index.gsap.html. Connect it to your form service or mail handler, and add a thank-you line yourself.
- The process section is held for about 1.9 screens (1.5 at 900px and below) and the review cards stick at the top of the screen; on very short windows the stage tower and the cards are cramped, so test your own copy at a small height.
- Smooth wheel scrolling runs only with a mouse or trackpad and motion allowed, and the page loads its three fonts from Google Fonts, so first paint shows fallback fonts until they arrive.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Baylift Scaffolding left only in class names.
