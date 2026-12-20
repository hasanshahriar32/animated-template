# AGENTS.md: art class website template

One-page website for an evening drawing and calligraphy school for adult learners. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/art-class-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/art-class-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/art-class-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/art-class-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The three highlighted phrases in the method paragraph carry style="--md-at: N", the number of the first word of the phrase counted in words. If you change the words before a phrase, update N so the highlighter wipes in at the right word. The words themselves come from data-8b-split="words".
- The courses scene is written for five courses (--cr-count: 5 and one nth-of-type rule each), the wall scene for three rows (one nth-of-type rule each), and the kit layout places six items on a three-column grid by nth-of-type rules. Add or remove items only together with those rules. The contact bands are nine spans with their own angle (--ct-a) and colour (--ct-c).
- The first screen's photo window is set by the four numbers --op-lx, --op-wx, --op-tx and --op-hx on #opening (phones set their own). The dive reads them, so move the photo slot only by changing them. The kit scene reads positions that the script writes from data-8b-box attributes; keep them on the photo and the items.
- The paper grid, the highlighter, the red pen rings and the ink bands are CSS and SVG, not images: recolour them through the colour variables in :root. The red ring draws itself with a dash length set in the motion CSS, so keep the ring's path as it is or update the dash numbers.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #fbf5ec (cream paper ground of the page, the nav bar and the first screen, and the text colour on ink surfaces), `--color-2` #1f1d1a (ink: text, the grid lines, the dark second screen, the contact card, the footer and the button fill on hover), `--color-3` #f3ec74 (highlighter behind marked words, and the fill of the buttons and the menu button), `--color-4` #b8321e (red pen: most handwritten labels (one first-screen note, course tags, the class times, term labels, tutor specialties, week-ten captions, contact labels), the ringed method label, focus rings and two contact bands), `--color-5` #635d55 (pencil: course meta lines, the note beside the wordmark and the kit notes), `--color-6` #3049b4 (blue, used only for two of the nine ink bands behind the contact heading), `--color-7` #2d8c58 (green, used only for two of the nine ink bands behind the contact heading), `--color-8` #d89b2b (amber, used only for three of the nine ink bands behind the contact heading), `--color-9` #fffdf8 (the white mount that frames each photo, and the step chips laid on the evening photos); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a taster button in the nav, Book a free taster buttons in the phone menu and the first screen: now #contact; owner's target: your booking page for taster evenings, or keep #contact.
- Reserve a place links in each of the five courses: now #contact; owner's target: the booking or enrolment page of that course.
- Book a free taster button on the contact card: now a mailto link to the school's email with the subject "Taster evening"; owner's target: your booking page, or keep the mailto with your own address.
- Phone and email links in the contact details: now tel: and mailto: links with placeholder values; owner's target: the school's real phone number and email address.
- The name Ductus (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (20, Unsplash: opening 1, courses 5, evening 4, wall 6, tutors 3, kit 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Courses and fees: Drawing from Observation 10 weeks, Tuesdays 18:30 to 20:30, £240; Broad-Nib Italic 8 weeks, Wednesdays, £210; Pointed-Pen Copperplate 8 weeks, Thursdays, £225; Brush & Ink 6 weeks, Saturdays 10:00 to 12:30, £180; Line & Wash 6 weeks, Saturdays 14:00 to 16:30, £190 (courses).
- Location: Glasgow, "Merchant City" (footer), a studio address with the street named in the courses intro, and the phone, email and address in the contact list, all placeholders.
- Class size and format: eight to a table, two tables at most, the tutor reaches everyone three times an evening, "no talent test" (opening, method, faq).
- Evening timetable: 18:30 to 20:30, tea at the break, a ten-minute warm-up, eighty minutes of practice, sheets on the wall at 20:15 (evening).
- Term dates and the show: "next term starts 12 January" (opening), four terms from autumn to summer, an end-of-year show in June (path), "every second Monday at 18:30" for the free taster (contact).
- Tutors: Isla Brennan (fifteen years lettering certificates), Hamish Ure (former architecture lecturer, Saturday life room), Lena Vogt (illustrator, twenty years of ink painting); the portraits are stock photos of real people and their alt texts name them (tutors).
- Students and quotes: Morag Lindsay (retired nurse), Euan Kerr (joiner), Priya Nair (GP) with their quotes and courses (wall).
- Kit contents: a straight and an oblique holder, six nibs from 3.8 mm down to fine, walnut ink and black ink, 90 gsm layout pads, guide sheets, brushes, HB to 6B pencils (kit); the kit is kept at the studio between classes (faq).
- Policies: a catch-up evening at the end of term, the exemplar sheet emailed after class, left-oblique nibs in the cupboard, "about one student in eight" left-handed, gift places valid for a year (faq).
- Office hours: Mon to Fri, 12:00 to 18:00 (contact).
- Copyright and wordmark: "© 2026 Ductus School of Drawing & Lettering" (footer) and the same name in the page title and og:title.

## Known limits
- Scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout: courses, wall and kit sit in their plain grids and highlights are fully drawn.
- Without JavaScript the nav does not hide on scroll and the phone menu sheet does not close when a link inside it is tapped; the questions still open because they are native details elements.
- The handwritten notes and labels use a joined script font at 13 to 15 px (the kit names at 22 px), and the red notes on the cream paper are decorative; check their contrast and size if you use them for anything the reader must act on.
- The first screen stays pinned for one screen of scroll while the dark statement screen slides over it, also with reduced motion. With the scroll motion on, the course print stays pinned for about three screens on wide screens (five texts of 76% of the screen height beside a print 70% high), so on short phones in landscape the stage and text can feel tight.
- The page has no booking form. Every booking button goes to the contact card, whose button opens an email, so connect your own booking tool before launch.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Ductus left only in class names.
