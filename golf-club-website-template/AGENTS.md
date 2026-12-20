# AGENTS.md: golf club website template

One-page website for a members' golf club or links course that welcomes visitors. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.11 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/golf-club-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/golf-club-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/golf-club-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/golf-club-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Sandlow` is 7.
- The name "Sandlow" in the h1 and its outline copy carries style="--len:7", the number of characters; update both if the name changes length. The outline copy is a span with data-copy-of="opening-name" and must match the h1 text; in index.html no script copies it, so edit both by hand.
- The wind keyframes in the style block scene:wind are written for exactly four winds in the order west, south-west, east, north (bearings 270, 225, 90, 0), with two hidden marker spans (.wind-mark-1 to .wind-mark-8, each with data-8b-enter) per wind that switch the dimming. Keep four winds, or rewrite the keyframes and the marker pairs together.
- The script data-8b-part="8b" reads attributes: data-8b-split (line splitting), data-8b-motion (rise, unroll, rule, mark), data-8b-copies (the outline heading in land and the seven photo copies in contact), data-8b-box (measured sizes that the sticky name, the land surge and the scroll animations use), data-8b-enter (where a marker switches) and data-8b-bar (hide on scroll); the CSS reads data-8b-items for the stagger order. Keep them on the elements that carry them.
- The three clubhouse cards are placed by nth-child rules (column spans and photo ratios), the three hours rows span four columns each, and the four land notes and four contact columns sit in grids sized for those counts. The membership rows alternate stripes by nth-child and each carry an empty .mb-band span that the membership animation scales.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (page ground, the twilight card, outline type and text over photos, the footer text), `--color-2` #0d3a22 (the deep green: club name, buttons, display type, rules, fees, the mark and the footer ground), `--color-3` #e9f0e6 (the lighter stripe: the questions ground, odd membership rows and the wind panel ground), `--color-4` #d7e4d2 (the darker stripe: even membership rows), `--color-5` #56645b (secondary text: table heads, struck prices, field labels and captions), `--color-6` #2c5a33 (the field behind photos while they load, and the button fill on hover), `--color-7` #121a15 (body text and the statements); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, phone, email): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a tee time button in the top bar: now #visitors (the tee time request form); owner's target: your online tee sheet or booking system, or keep #visitors once the form is connected.
- Book twilight link on the twilight card in the first screen: now #visitors; owner's target: your tee sheet page for twilight rounds, or keep #visitors.
- Walk the eighteen holes and Become a member links in the first screen: now #course and #membership; owner's target: keep as they are, or point to a course guide PDF and a membership application page.
- Book a lesson button in the academy section: now #contact; owner's target: your lesson booking page or the pro shop's booking system.
- Ask about joining button in the membership section: now #contact; owner's target: your membership enquiry or application page.
- Request a tee time form in the visitors section: now action "#" with method post: it sends nothing and the page has no script that handles it; owner's target: your form endpoint or booking provider; add a script for the thank-you line in data-done if you want it shown.
- Phone and email links in the contact section: now tel: links for the office and the pro shop and a mailto: link, all with placeholder values; owner's target: the club's real phone numbers and office email.
- The form in `#visitors` (fields `name`, `email`, `date`, `players`, `time`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Sandlow Golf Club (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (11, Unsplash: opening 2, visitors 1, course 1, clubhouse 3, wind 1, academy 1, land 1, fixtures 1, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and history: "since 1897", first nine holes laid out by fishermen and a schoolmaster (opening, footer, meta description).
- Place: Sandlow Bay, Northumberland, "Sandlow Halt" station, the A1 and the Bay turning, the lifeboat station (nav, contact, fixtures, page description).
- Course data: par 71, 6,660 yards from the back tees and 6,120 from the yellow, the names, pars and yards of all 18 holes, front nine 35 and 3,224, back nine 36 and 3,436 (course).
- Course claims: no trees, no sprinklers, sheep grazing November to March, greens cut at five millimetres and fed twice a year with seaweed, skylark nesting areas between the 13th and 16th (course, land, wind).
- Wind and results: hole by hole advice for four winds, "the prevailing wind, two days in three" and a club championship won over par twice in a northerly (wind).
- Visitor green fees: £95 and £120 in summer, £55 and £70 in winter, £65 twilight, £20 junior, with tee times from 9:30 and after 2 pm at weekends (visitors, opening card).
- Membership: five categories with yearly fees of £1,480, £1,050, £690, £520 and £95, no joining fee, no waiting list, three rounds with a member, the county union levy (membership).
- Lessons: head professional Iona Carrick, eleven years at the club, a 300-yard practice ground, lesson prices £48, £110, £150 and £6, ages 8 to 16 (academy).
- Clubhouse: sixty seats, three cask ales, four rooms upstairs from £95 a night, opening hours for clubhouse, kitchen and pro shop (clubhouse, contact).
- Competitions: five named events with 2027 dates and fees: 17 April, 22 May, 5 to 11 July, 7 August and 18 September (fixtures).
- Rules and hire: dress code, handicap limit of 36, club sets at £30, four buggies at £35, dog rules, the refund or move policy when frost or a gale closes the course (faq).
- Contacts and address: placeholder phones 01632 000 000 and 01632 000 001, office@sandlow.example, "1 Example Road, Sandlow Bay, Northumberland NE66 0AA", office hours Monday to Saturday 8:00 to 17:00 (contact).
- Promises in the form's status line: "The pro shop will confirm your tee time by email within a day" (visitors, shown only in the GSAP page).

## Known limits
- The tee time form sends nothing in index.html, and no script shows the thank-you line there; only index.gsap.html handles the form and shows the status text. Connect a real endpoint before using either.
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout without the scroll motion: the scorecards sit level beside the photo, all four winds show at full strength and the photos are in place.
- Without JavaScript the top bar never hides on scroll and long statements are not split into lines. The phone menu is a native popover, but it is not closed by tapping a link without the script, and in index.html its button keeps the Menu label while open (only index.gsap.html switches it to Close).
- The outline copy of the heading in the land section is a thin white stroke over a photo and is hard to read on a bright picture; check it after changing the photo.
- The held stages (the scorecards and the wind panel) need a screen tall enough to show the tables or the panel; on very short windows they may crop.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Sandlow Golf Club left only in class names.
