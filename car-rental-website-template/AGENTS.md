# AGENTS.md: car rental website template

One-page website for a premium car rental desk that delivers cars to the airport, hotels and homes. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/car-rental-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/car-rental-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/car-rental-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/car-rental-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Velmont` is 7.
- The wordmark in the footer is split into letters and sized from style="--len:7", the number of characters: change it when the name changes length.
- Counts the CSS is written for: four classes in the fleet (data-8b-part="scene:fleet-lit" has a set of keyframes for each), four handover cards (the sticky steps come from nth-child rules and --n:4), three drives and nine photos around them (nth-child positions), seven photos in the contact pile, three rate cards, four desk portraits (scene:desk-lit gives each its own view timeline; a fifth would stay grey and dim) and three opening photos (shot-1 to shot-3 classes). Adding or removing an item needs the matching rules changed. The notes row and the other lists have no fixed count.
- The three opening photos are placed by their opening__shot-1 to opening__shot-3 classes; the drives and contact pile photos by nth-child rules and inline custom properties on each figure (their drift and start positions): keep those properties when you swap a photo.
- The colour roles are set in the tokens block with six variables; the red accent (--color-6) is used only for small marks: the dot by "Cars free this week" and in the "Booked most" badge, the short dashes before the rate features, and the road line under the notes (shown only with the scroll motion).
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #070709 (page ground behind every section, and the text on the white pill buttons), `--color-2` #ffffff (text, headings, the main pill button, the active rate switch option and the keyboard focus ring), `--color-3` #92929a (secondary text, captions, meta lines, footer column titles and the border of the middle rate card), `--color-4` #121216 (card, panel and form fills, the secondary button and the rate switch track), `--color-5` #2b2b32 (hairlines, card borders, field underlines and the big footer wordmark), `--color-6` #e5392e (the only accent: the live dot, the rate bullets and the road line under the notes); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, phone, email, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a car button in the nav, Book a day, Book a weekend and Book a week buttons in the rates, Start a booking button in the contact section: now #booking, the form on the first screen; owner's target: your online booking page, or keep #booking once the form is connected.
- Call the desk button in the desk section and the phone number in the contact details: now a tel: link to a placeholder number; owner's target: your desk phone as a tel: link in international form.
- Ask the desk button in the questions section and Write to us button in the contact section: now a mailto: link to a placeholder address; owner's target: your desk e-mail address, or a contact page.
- Terms of hire link in the footer: now #faq; owner's target: your rental terms page or PDF.
- Privacy link in the footer: now #contact; owner's target: your privacy policy page.
- Booking form on the first screen (submit button): now posts to #booking and sends nothing; owner's target: your form service or booking system endpoint.
- The form in `#opening` (fields `place`, `date`, `email`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Velmont (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (35, Unsplash: opening 4, fleet 4, handover 4, drives 9, seasons 2, included 1, desk 4, contact 7): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Fleet: twenty-two cars in four classes, none older than three years, winter tyres from October (opening, fleet); the four class names and card sentences (fleet), the roof that folds in fifteen seconds up to fifty kilometres an hour, electric cars handed over at ninety per cent.
- Founding and area: "Since 2014 in Geneva"; delivery across Geneva, Vaud, the Valais and Haute-Savoie, seven days a week (opening, faq).
- Prices: self-drive CHF 390 a day with 300 km, CHF 1,050 for a weekend with 900 km, CHF 2,290 for a week; with a driver CHF 980, CHF 2,650 and CHF 5,900; open tops and all-terrain cars add fifteen per cent; delivery beyond Geneva CHF 2 a kilometre (rates).
- Rental terms: minimum age twenty-five with a licence held three years, thirty and five years for grand tourers; a CHF 2,000 card deposit released on return; shortest rental one day; returns anywhere they deliver (faq).
- Handover promises: the car waits ninety seconds from the door, flights are followed and delays cost nothing, delivery at seven for a quarter past, hotel keys at the concierge (handover, faq).
- Handover places: Geneva Airport, Geneva Cornavin, Lausanne and Montreux stations, hotels, home addresses; the pick-up options in the form (Geneva Airport, a hotel in Geneva, my address, Lausanne or Montreux, Chamonix or Verbier) (opening, handover).
- Contact details: the desk phone, the desk e-mail, the garage address and "Velmont SA, Geneva" are placeholders; hours "Every day, 06:00 to midnight" and a night line that answers in between (menu, contact, footer).
- Reply time: "We reply within the hour with the cars free that day" and the thank-you line, and "Cars free this week" (opening).
- What is included: fully comprehensive insurance with a zero-excess option, the Swiss vignette and a French toll badge, a named second driver at no charge, a night line, a charging card for every network, child seats (included, fleet).
- Drives: Lavaux and the lake shore (half a day), the Great St Bernard pass at 2,469 metres with lunch in Aosta (a day), Grimsel, Furka and Susten (a weekend, three passes) (drives).
- Seasons: winter set-up October to April (chains, ski box, warmed cabin, screen wash to minus twenty) and summer set-up May to September (cool box, bike rack, lake beach parking card) (seasons).
- Team: Léa Marchetti, Daniel Osei, Tom Berger and Sofia Lindqvist with roles and languages, and the claim that a mobile number comes with the keys; the portraits are stock photos of real people (desk).
- Reviews: six notes with real-looking names and trips (the Whitfields, Marco Ferrante, the Andersson family, Priya Raman, Olivier Dumas, the Itos) (notes).
- Borders: the papers for France, Italy, Austria and Germany on every car (faq).

## Known limits
- The booking form in index.html has no script: it validates the required fields but sends nothing and shows no thank-you line; connect it to a form service. Only index.gsap.html shows the thank-you line. The day field also carries a fixed earliest date (min) in index.html, which you should update or remove.
- The scroll motion runs in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later with reduced motion off and JavaScript on. Older browsers, reduced motion and switched-off JavaScript show the finished layout: the held sections become plain rows, grids and side-by-side blocks. The menu (popover), the rates switch and the questions work without JavaScript, but without it a menu link leaves the menu open until Close is pressed. The bar hiding on scroll needs JavaScript and still runs with reduced motion; the smooth wheel scrolling runs only with the scroll motion. The nav bar's blurred dark background also comes only with the scroll motion: otherwise the bar stays transparent over photos and text, so give .nav__bar a background if that matters.
- Four sections are held by sticky stages: fleet for about 3.4 screens of scrolling, drives 2.8, seasons 2, and the notes for as long as their row overflows the screen. On very short screens, such as a phone on its side, the fleet, drives and seasons stages are 100svh high and clip what does not fit, so check long headings and texts there.
- The big wordmark in the footer is drawn in the border colour on the near-black ground (low contrast, hidden from screen readers), and the small secondary text uses a mid grey: check contrast if you lighten the page.
- Photos load from images.unsplash.com by address and the font from Google Fonts, so the page needs a connection to show them.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Velmont left only in class names.
