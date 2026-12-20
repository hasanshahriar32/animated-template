# AGENTS.md: auction website template

One-page website for an auction house or valuer, with a sale calendar, lots, how to bid, free valuations, a specialist team and a contact form. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/auction-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/auction-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/auction-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/auction-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Pellbridge` is 10, `Lot` is 3, `one!` is 4, `Sale calendar` is 13, `Going once` is 10, `Going twice` is 11, `Sold!` is 5, `Sold this season` is 16, `Letters to` is 10, `the rooms` is 9, `Write to the rooms` is 18.
- The masthead word, the three call words, the contact line and the footer wordmark are sized from their character count in style="--len:N": keep N equal to the number of characters when you change a word (Pellbridge is 10, "Going once" 10, "Going twice" 11, "Sold" with its mark 5, "Write to the rooms" 18). The fitted headings of lot one, sales, results and letters use the same variable on each line.
- The map lens and its pins depend on each other: the four pins carry their position in style="--x" and "--y", and the lens keyframes in scene:valuation repeat the same percentages. Move or add a pin in both places, and keep one note per pin. The script copies the map image through data-8b-copies, so keep that attribute on the map photo.
- The lots run is built for the lots as a list (data-8b-items) followed by the closing card; the scroll length is measured from the track by data-8b-box, so adding or removing lots needs no other change. The hammer section is built for exactly three calls and its scroll timeline is laid out for that count.
- The ink bars, rubber stamps, coupons and the paper texture are CSS, not images: recolour them through the four colour variables in :root (paper, ink, stamp red, fresh paper).
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #cdc6be (newsprint page ground with a paper grain, the fixed bar, and the letters knocked out of ink bars, the ink screen and the menu overlay), `--color-2` #1d1d1b (ink: all text, rules and borders, the ink bars, the second screen, the full-screen menu, and the fill behind the small ink buttons), `--color-3` #a5350f (stamp red: rubber stamps, badges, the rostrum tick, the current map pin and note number, and the wipe across small buttons on hover), `--color-4` #e4e0dc (fresh paper: coupons for letters and the form, the map plate, and the text on badges and small buttons); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, map, phone, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Register to bid buttons in the nav and in the How to bid section: now #hammer in the nav, #contact in the section; owner's target: your bidder registration or live auction platform page.
- Read the catalogue button in the next sale panel and Read the full catalogue button after the last lot: now #lots and #sales; owner's target: your online catalogue or the auction platform page of the sale.
- Leave a bid links under each of the eight lots and the Leave a commission bid link on the second screen: now #hammer; owner's target: your commission bid form or the lot page on your auction platform.
- Book a free valuation link on the front page and Book a visit button in the valuation section: now #valuation and #contact; owner's target: your valuation request form or booking page.
- Write to buttons under the six specialists: now a mailto link to the department address; owner's target: each specialist's real address, or one enquiries form.
- Find us on the map link in the contact section: now an OpenStreetMap search for the city only; owner's target: your hall's Google Maps or OpenStreetMap link.
- Terms of sale and Privacy links in the footer: now #faq and #contact; owner's target: your terms of sale and privacy policy pages.
- The form in `#contact` (fields `name`, `email`, `department`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Pellbridge Rooms (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (24, Unsplash: opening 3, sales 1, lots 8, valuation 2, results 3, departments 6, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and family: "Every Thursday since 1911" (opening dateline) and Hal Pellbridge as "fourth of the family at the rostrum" (departments).
- Sale programme: Thursday 22 October from ten, 412 lots from eleven Norfolk houses (opening, sales, lots), and the five further sales with dates and lot counts: Thu 29 Oct 260, Thu 5 Nov 190, Thu 12 Nov 340, Thu 19 Nov 210, Thu 26 Nov 150 (sales).
- Lots and estimates: Lot 112 and Lot 208 (opening), lot one with its estimate of £3,000 to £5,000, and the eight lots with numbers and estimates, "And 404 more" (lots).
- Fees: commission 18% plus VAT with a £10 fee per lot, buyer's premium 24% VAT included, 3% plus VAT on live stream bidding, storage £3 a lot a day, delivery within thirty miles (hammer, faq).
- Payment and collection terms: pay and collect within five working days, paid in twenty-one days, collection until Tuesday at four, porters collect every Monday across Norfolk and north Suffolk (hammer, faq, valuation).
- Viewing and valuation hours: viewing Tuesday and Wednesday ten till six and from eight on the morning of the sale, free valuations every Tuesday from nine till one with no appointment (opening, sales, valuation, contact).
- Office hours and sale day: Monday to Friday 9 to 5, doors at 8 on Thursday, bids to be left before ten on the day (contact, lots).
- Results and prices: £18,400, £6,200 and £2,350 for the three clippings, the map sold in April for £2,900, "eleven telephone bidders", "forty-one pocket watches" (results, valuation).
- Staff: Tom Ashby, Ruth Okafor, Hal Pellbridge, Imogen Vey, Sunil Marr and Clara Dunne, with their lines and next sale dates (departments). The photos are stock photos, not these people.
- Reader letters: the four names and towns, Margaret Hollis of Cromer, David Arkwright of Diss, Priya Nandakumar of Norwich and Ted Greaves of Wymondham, and "Fifty years of buying here" (letters). They are invented and must be replaced with real letters or removed.
- Location and contact: the Corn Hall in Norwich, the address "1 Example Street, Norwich NR1 0ZZ", the phone 01632 000 000 and the email addresses at pellbridge.example are placeholders (nav, contact, departments, footer).
- Company and promises: "Pellbridge Rooms Ltd" (footer), "a specialist will write back within two working days" (the form's thank-you line), live stream bidding (hammer, faq).

## Known limits
- In browsers older than Chrome and Edge 138, Safari 26.2 or Firefox 159, with reduced motion set, or with JavaScript off, the page shows its finished layout without the scroll motion: the lots become a plain grid and the lens, rostrum mark and pinned stage do not appear. CSS hover and the plus sign on the questions still work.
- Without JavaScript the menu button still opens the overlay (a native popover in this file; in index.gsap.html the menu needs JavaScript), but its links no longer close it, so use Close; the questions open and the form fields work, but nothing is sent. In this file the form has no handler: pressing send posts to #contact and shows no thank-you line. The thank-you line works only in index.gsap.html, and neither build sends mail until you connect a form service.
- The wheel is smoothed by a script on screens with a mouse, with motion allowed, in browsers that play the scroll motion; it steps aside when the menu is open. Touch screens and keyboard scrolling use the browser's own scroll.
- The first screen is a dense newspaper layout. On phones the two teaser lots drop into two small columns under the lead and the dateline loses its first phrase, so check your own text lengths at 375 px.
- The black and white clippings and the grey lots rely on CSS filters, so photos with strong colour will look different from the demo until the lot is under the mark.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Pellbridge Rooms left only in class names.
