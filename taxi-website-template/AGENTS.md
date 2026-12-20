# AGENTS.md: taxi website template

One-page website for a taxi and airport transfer company that quotes fixed fares. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/taxi-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/taxi-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/taxi-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/taxi-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The red squares of the cluster, the notches and the step and note markers are CSS shapes, not images: recolour them through the CSS variables (--color-3 is the red). The tide in the first screen and the checker band in the footer are one square each in the markup, copied by the script from data-8b-copies (131 and 99): keep the attribute and the one source square.
- Several scenes read counts and positions: the fleet track moves by a fixed distance for three cars; the drivers grid moves the first eight figures by their position and the red tile stays last; the regional frame reads photos two to four and list items two to four, so keep four photos and four destinations; the grid tiles take their cell from inline --c, --r, --pc and --pr.
- The script measures the elements marked data-8b-box: the navigation and the first screen's photo-and-heading wrapper (.op-hold) time the cluster's glide, and the drivers grid sets the length of the phone slides; and the review row needs its data-8b-copies attribute for the loop. The wordmark "LANDSIDE" is plain text in two places (nav and footer), with no split to maintain.
- Reveal motion is set with data-8b-motion (stepRise, markerPop, stairReveal) and data-8b-enter on the elements: when you add a row or a point, give it the same attributes.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (page ground, text on the red and dark grounds, form field fill, the second button in the first screen), `--color-2` #141414 (text, the hours section ground, the button fill on hover, the ground behind photos while they load), `--color-3` #d8260f (the only saturated colour: phone strip, primary buttons, square markers, meeting-point ground, the driver standard tile, footer checker band, focus outline and link underlines), `--color-4` #f0f0f0 (accounts section ground, review cards, the booking form panel, driver quote tiles), `--color-5` #666666 (secondary text, table sub-heads, captions and small notes on light grounds), `--color-6` #a3a3a3 (secondary text on the dark hours section); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a car button in the first screen: now #contact; owner's target: your booking page or app URL if you take bookings there, or keep it on the contact form.
- See fares button in the first screen: now #fares; owner's target: keep it on the fare table, or a fare calculator page of your own.
- Ask for a fare from anywhere else link in the fares section: now #contact; owner's target: your quote form or booking page.
- Open an account button in the accounts section: now #contact; owner's target: your business account sign-up page, or keep it on the contact form.
- Call and text lines in the top bar, contact section and footer: now a tel: link with a zero placeholder number, and an sms: link for the text line; owner's target: your dispatch phone number and your text number, in both the link and the visible text.
- Email lines in the contact section and footer: now a mailto: link to a placeholder address; owner's target: your booking email address, in both the link and the visible text.
- Send booking button in the contact form: now the form posts to #, so nothing is sent; owner's target: your form handler URL (Formspree, Basin, your own endpoint) in the form action, or your dispatch system.
- The form in `#contact` (fields `name`, `phone`, `pickup`, `dropoff`, `date`, `time`, `car`, `flight`, `notes`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Landside (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (15, Unsplash: opening 1, meet 1, fleet 3, hours 1, drivers 4, accounts 1, regional 4): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding year and size: "since 2009" (footer), "Forty-two drivers, most of them with us for more than five years" (drivers), "Every car is under four years old" (fleet), "Five years on Melbourne roads, a clean record" (drivers tile).
- Fares: eight pickup areas with sedan, people mover and executive prices from $59 to $164, "Avalon Airport: add $46 to any fare", "To MEL from" $59, $82 and $112 (fares, fleet, meta description).
- What a fare includes: "tolls, the airport fee and the first hour of waiting", "No surge at 5 am, none on grand final day" (fares), and the same fares through Christmas and long weekends (hours).
- Waiting and cancelling: the first sixty minutes after landing free, ten minutes at other pickups, then $1.20 a minute; free changes and cancelling up to two hours before pickup, half the fare after that (opening, FAQ).
- Service promises: a fare reply "within ten minutes", a text the night before early pickups, a receipt in the inbox before you reach the door, child seats and boosters free (fares, hours, contact, FAQ).
- Meeting points: T1 Qantas, T2 International, T3 Virgin Australia, T4 Jetstar & Rex, Avalon, with doors, pillars, a carousel and a lane (meet). Check each against the real airport.
- Cars: people, large case counts and descriptions for the three cars, "two child seats fitted", luggage rules in the FAQ (fleet, FAQ).
- Regional trips: durations ("1 hr 10", "1 hr 50", "1 hr 05", "1 hr 30 to Torquay") and from prices $165, $260, $150, $210 (regional).
- People: drivers Hamid Rahimi (11 years), Simone Okafor (7 years), Dimitri Kostas (23 years), Jordan Mensah (5 years), and the name board "Mr D. Haddad"; the portraits are stock photos (drivers, meet).
- Reviews: six quotes with first names and routes, and "4.9 from 3,180 rides rated this year" (reviews).
- Accounts: "No minimum spend; open within two working days", invoices split by cost centre (accounts).
- Places and contacts: Melbourne, Tullamarine and Avalon airports, the depot address and the placeholder phone, text number and email (top bar, contact, footer).
- Legal line: "© 2026 Landside Cars Pty Ltd" and "Accredited commercial passenger vehicle booking service": put in your legal name and your own accreditation (footer).

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout: the cars stack, the drivers grid is in order, the photos sit in a grid, the reviews wrap and the footer shows a plain checker.
- The booking form does not send anything in index.html: it posts back to the page itself (action #) and no script shows the thank-you line; only index.gsap.html stops the submit and shows it. Connect a form handler before launch.
- Without JavaScript the smooth wheel scrolling and the bar that hides on scroll stop. The phone menu still opens and closes with its two buttons (a native popover), but tapping a link in it no longer closes it; the FAQ and the links work and CSS hover keeps running. With reduced motion the bar still hides on scroll and the hover effects stay.
- The 15 photos load from Unsplash by address, so the page needs a connection to show them: download and host your own before launch.
- Held stages are long: the fleet holds the screen for two screens of scroll (300svh), the drivers grid for 1.7 (270svh, from 900 px wide), the regional photo frame stays while four destinations of 76svh each (56svh on phones) pass, and the first photo and the arrivals photo are held too. On short or landscape phones the held stage can be tight.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Landside left only in class names.
