# AGENTS.md: cleaning service website template

One-page website for a home cleaning service that sends the same crew every visit, for households that book by room and follow the clean in an app. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/cleaning-service-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/cleaning-service-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/cleaning-service-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/cleaning-service-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The five room colours are --color-5 to --color-9 and each room is tied to them by a data-room value (kitchen, bathroom, bedrooms, living, laundry) in the opening dots and cards, the visit rows, the step, crew and form chips; the contact cloths and the promise checks take the colours by order. The opening scene sends each dot to the badge of its room through the badges' data-8b-box values (opening-badge-kitchen and so on), which the 8b script measures. If you change the rooms, change the names, the data-room values, the badge boxes and the colours together.
- The opening grid, the visit card, the visit steps, the contact cloths and the promise check list are built for five items (CSS grid columns and nth-child rules); the details stack is built for four cards and the crew section for three notes. Add or remove items only with the matching CSS.
- The visit steps carry data-done and data-now values (room names) that the visit scene reads to set each room's status; keep them in step with the room rows when you edit the steps. The hidden spans with data-8b-motion="mark" and data-8b-enter in the header, the visit steps and the app cards (the app ones with an --app-at value) are the scroll marks the scenes read: keep them.
- The eight stickers in the opening sit at fixed slots (data-n 1 to 8) whose positions, tilts, bob offsets and scroll targets are set in the CSS per data-n; swap the images, keep the slots.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (page ground, the nav bar, white app cards, the form card, input fills and the rims of sticker photos), `--color-2` #151515 (all text, primary buttons, the chosen day in the app, the visit rail and check strokes), `--color-3` #f1f2f4 (quiet fills: large cards, the cleaning-kit and booking bands, secondary buttons, rails and empty frames), `--color-4` #5c5d63 (secondary text: lead paragraphs, card notes, captions, review places and footer headings), `--color-5` #ff6a2b (the kitchen: its card ground, chip, dot and orange cloth; also one square of the logo mark), `--color-6` #3b95ff (the bathroom: its card ground, chip and dot; also the client's own chat bubble and the blue cloth), `--color-7` #b996ff (the bedrooms: their card ground, chip, dot and the lilac cloth), `--color-8` #46cf73 (the living room, plus the live dot and the chosen tip), `--color-9` #ffc93d (the laundry; also the default hover burst on buttons, the chosen time slot, the app summary bar and the stars); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a clean buttons in the nav, the phone menu and the first screen: now #contact; owner's target: your online booking page, or keep #contact once the form is connected.
- Log in button in the nav: now #app, the app section of the same page; owner's target: your client login or app page.
- Choose weekly, Choose fortnightly, Choose monthly and Book once buttons in the plans section: now #contact; owner's target: your booking page with the plan chosen, or keep #contact.
- Request my clean button in the booking form: now a form with action "#" and method post that sends nothing; owner's target: your form handler, booking service or email form endpoint.
- send us your postcode link in the FAQ answer about areas: now #contact; owner's target: a postcode checker or your contact page.
- Work with us link in the footer: now #contact; owner's target: your jobs page, or remove the link.
- The form in `#contact` (fields `name`, `email`, `postcode`, `size`, `rooms`, `notes`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Homefolk (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (22, Unsplash: opening 13, app 3, visit 2, crew 3, promise 1, kit 1, details 4): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Prices: room prices "from $45" kitchen, "from $40" bathroom, "from $30 a room" bedrooms, "from $35" living room, "from $25" laundry (opening); plans $118 weekly, $128 every two weeks, $142 monthly, $165 once (plans, and $128 in the app card).
- Plan basis: prices are for a two-bedroom home with one bathroom, all five rooms, about three hours; no contracts, pause or change up to 24 hours before a visit, no fee (plans, FAQ, app).
- Crew: Rosa (crew lead, kitchens), Dev (bathrooms) and June (bedrooms) with their quotes, shown as "Rosa and Dev, your crew" in the visit card (visit, crew, reviews, app). The portraits are stock photos of real people.
- Guarantee: a free re-clean within 48 hours, usually the next day, by the same crew (promise, FAQ, steps).
- Visit timing: "Tuesday 9:00 to 12:30", "signed off at 12:24", arrival "within ten minutes" of the booked time, a photo of every room before leaving (visit, FAQ).
- Trust claims: "Vetted, trained and insured crews", "Insured and bonded in Oregon", plant-based products by default, keys in a coded lock box (promise, footer, FAQ).
- Place and coverage: Portland, "inside the 205", Beaverton, Lake Oswego and Milwaukie, and a depot in Southeast Portland (meta description, FAQ, kit, contact, footer); neighbourhoods named in the reviews.
- Contact details: the phone (503) 000-0000, hello@homefolk.example and the depot address "1 Example Street, Portland, OR 97200" are placeholders (contact, footer).
- Hours and response: Monday to Saturday 7:30 to 19:00, "confirm a crew and a time within two hours, every day except Sunday" (contact). Both name Monday to Saturday; change them together.
- Equipment claims: HEPA vacuums, steam for grout, refillable bottles from bulk drums, cloths washed hot after every visit, fragrance-free on request (kit).
- Tips: "Every cent of a tip goes to the crew, the same evening" (app).
- Reviews: ten named customers with neighbourhoods and plans and their quotes (reviews); replace them with real reviews or remove the section.
- Booking app: the calendar, slots, chat, rating and tip screens describe an app the demo business has; it must exist or be reworded (visit, app, FAQ).
- "© 2026 Homefolk Cleaning Co." and the line "Five rooms, five colours, one checklist" (footer).

## Known limits
- The scroll motion needs scroll-driven animation (Chrome and Edge 138, Safari 26.2, Firefox 159 or later) and JavaScript. Older browsers, reduced motion and switched-off JavaScript show the finished layout: the opening stickers stand still, the visit card shows all rooms done, the promise photo is clear, the review rows stand still as a wrapped grid and the wheel is not smoothed. The visit card and the detail cards still stick (CSS sticky), and hover effects keep running.
- The booking form sends nothing: it posts to #, and index.html has no thank-you line (index.gsap.html shows one after a check of name and email). Connect a form endpoint before launch.
- Without JavaScript the nav no longer hides on scroll; the phone menu and the FAQ keep working, as they are a native popover and details elements, but the menu stays open after a link in it is tapped until its close button or Escape shuts it.
- The app screens in the app section are pictures of an interface built from HTML; nothing in them is clickable.
- All photos are linked from Unsplash by URL, so they need replacing and hosting yourself before launch.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Homefolk left only in class names.
