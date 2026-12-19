# AGENTS.md: go-kart website template

One-page website for a kart circuit or karting centre, for drivers, groups and parents of junior racers. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/go-kart-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/go-kart-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/go-kart-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/go-kart-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Arrive and` is 10, `Drive` is 5.
- The two headline lines in the opening carry style="--len:10" and style="--len:5", the number of characters in "Arrive and" and "Drive"; the font size is worked out from them, so update both when you change the words.
- The scroll animations are built for their counts: four corners (the stage height and the marker steps follow the four rules for each corner), four session faces on the cube, five lights and three cards in prices, and eight table rows each with its own style="--lb-grid" start place. Change the items together with their rules in the scene:<id> styles.
- The stadium ring, the wedges, the lights, the corner marker and the logo mark are CSS shapes, not images: recolour them through the --color-3 yellow and the other --color variables in :root. Keep the data-8b-motion, data-8b-items, data-8b-split, data-8b-copies, data-8b-enter, data-8b-box and data-8b-bar attributes, which the motion styles and the page script read.
- The photos are greyscale in CSS (a filter on .m-photo img) over a yellow ground that the wedge reveal sweeps away; colour photos will be shown in grey unless you edit that filter.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #111112 (page ground, the dark text on yellow buttons and the contact panel, and form field fills), `--color-2` #e6e4dc (body headings and statements, link labels, results text and the text in cards), `--color-3` #f0e226 (the only accent: the wedges, wordmark, headline, buttons, markers, price amounts, badges, the ring around race night and the contact panel), `--color-4` #a9a8a3 (default paragraph text, small labels, table grid and gap columns, footer column heads), `--color-5` #1a1a1c (card fills: karts, race night sessions, event cards, coaches, prices and questions), `--color-6` #2e2e30 (hairlines: card borders, table rules, the quote row, the nav bar line and the icon button border), `--color-7` #070707 (the nav bar tint, the full-screen menu, the opening's side panel and the footer); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book button in the nav, Book a session button in the opening, Plan an event button in Book the whole grid, Join the academy button in the academy: now #contact; owner's target: your online booking page, or keep #contact once the form is connected.
- Book a slot, Book a race night and Ask for a date buttons in the three price cards: now #contact; owner's target: the booking page for each session, or one shared booking page.
- Race times link in the opening and See Grand Prix button in the race night section: now #prices; owner's target: your session times or Grand Prix booking page, or keep #prices.
- Request a booking form in the contact section: now action="#" with method post, nothing receives it; in index.gsap.html a script checks name and email and shows a thank-you line; owner's target: your form handler or booking service as the form action, and show the thank-you line from its answer.
- The form in `#contact` (fields `name`, `email`, `phone`, `date`, `session`, `drivers`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Chicane (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (16, Unsplash: opening 1, corners 4, fleet 4, events 1, academy 4, paddock 2): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Prices: Arrive and Drive £29, Grand Prix £59 and Endurance £480 per team (prices); birthday grids from £34 each, stag and hen heats from £62 each, league nights £45 a round (events).
- Circuit numbers: 1.1 km, fourteen corners, forty-two karts, free parking for eighty cars, a rating of "4.9 / 5 from 2,300 drivers this year" (opening, academy, contact).
- Karts and their specs: Cadet 120 (ages 8 to 13, 1.3 m, 120 cc, 30 mph), Sprint 270 (14+, 1.5 m, 270 cc, 45 mph), E-Night (9 kW electric, 40 mph, after 9pm), Pro 125 (licence, 125 cc, 60 mph) (fleet).
- Location and access: Ordsall Tram Depot, the placeholder Example Road, Salford M5 0ZZ, the MediaCityUK tram stop and a ten minute walk (contact, footer); the phone and email are placeholders.
- Opening hours: Monday to Thursday 12:00 to 22:00, Friday 12:00 to 23:00, Saturday 09:00 to 23:00, Sunday 09:00 to 20:00 (contact); floodlit until eleven (opening).
- Race night format: Fridays and Saturdays from 7pm, twelve drivers, briefing 15 minutes, practice 10, qualifying 10, a fifteen lap race, 70 minutes in all (racenight, prices).
- Event terms: 8 to 16 drivers for birthdays from age 8, 16 to 48 for team races, 8 to 20 for heats, league on the first Tuesday of the month with ten rounds and a December trophy (events).
- People: Rosa Adeyemi (a former national kart champion), Mick Tanner, Lena Vogt, and the driver names, kart numbers and lap times in the results table (academy, leaderboard); the portraits are stock photos.
- Academy: Saturday mornings, eight-week blocks for ages 8 to 15, a coach for every four drivers, a race licence test (academy).
- Rules and requirements: ages and heights, closed shoes, under-16s signed in by a parent, ECE or Snell helmet stickers, twenty minutes early, rain and lightning policy, two hand-control karts and a twin-seat kart (faq).
- Driver quotes with first names and sessions (paddock), and the confirmation promise "within two hours" (contact status line).
- Facilities: the Pit Lane café open until ten, a glass viewing deck, a kit room with helmets, suits, gloves and balaclavas (paddock, prices).
- "© 2026 Chicane Karting Ltd" and the "Board resets every Monday at noon" line (footer, leaderboard).

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. In older browsers, with reduced motion or with scripting off, the finished layout shows without it: the corners become plain rows and the race night sessions a grid inside the ring. The nav bar still hides on scroll with reduced motion.
- The booking form sends nothing in index.html: it posts to #, and the thank-you and missing-field lines stay hidden because only index.gsap.html has the script that shows them. Connect it before you publish.
- Without JavaScript the nav no longer hides on scroll; the menu on phones opens and closes with its buttons and the questions and links work, but the full-screen menu stays open after a link is tapped until its close button is pressed.
- Race night and corners hold the page for about three and a half and two and a half screens (tracks of 440svh and 355svh); on short screens or landscape phones the cube text and the corner descriptions get little room.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Chicane left only in class names.
