# AGENTS.md: karaoke bar website template

One-page website for a karaoke bar with private rooms, a main stage and a drinks menu, for groups, parties and regulars. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/karaoke-bar-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/karaoke-bar-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/karaoke-bar-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/karaoke-bar-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Key Change` is 10.
- The wordmark in the first screen and the footer is sized from style="--len:10", the number of characters of the name. Change --len when you change the name, in both places.
- The staff (7 lines) and the climb (4 steps) are tied to their styles: the key keyframes step through exactly seven rows and six jumps, and the climb ranges and nth-child offsets are written for four steps. Keep those counts or edit the scene together with the markup. The songbook bar places each row's mark from its position among its siblings, so rows can be added or removed.
- The three contact photo columns carry inline custom properties (--contact-figure-ct-col-clippath-at20 and so on) that set how far each column opens at each beat. The headings carry data-8b-split="words" and data-sing-from, and the level photos, the chart marks and the hidden mark in the nav (it turns the bar white) carry data-8b-motion and data-8b-enter: the page script and the CSS read them, so keep them on any heading, photo or row you copy.
- The red, black, white and greys come from the six colour variables in :root, and each has a role written next to it; recolour through those, not in single rules.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (page ground, the lightest text on black and red grounds, the header once scrolled while motion runs, the menu overlay, form fields, party cards and the songbook's selection bar), `--color-2` #0b0b0b (text, the lyric screen, main stage, key and footer grounds, the Menu button, button hover fill and form borders), `--color-3` #ec0000 (the only saturated colour: wordmark, the main button, songbook and party grounds, sung words, party prices and the question plus signs), `--color-4` #8a8a8a (unsung heading words, secondary text and times on black, staff labels and hairlines between menu items), `--color-5` #5a5a5a (secondary text on white and light grey, review names, form notes, rules on black and the stage photo's ground), `--color-6` #efefef (the questions ground and the empty ground behind photos); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a room buttons in the nav, the phone menu, the first screen and the footer: now #contact; owner's target: your online booking page, or keep #contact once the form is connected.
- Ask for the full songbook link in the songbook heading: now #contact; owner's target: a PDF or page with your full song list, or keep #contact.
- Plan a birthday, Plan a send-off and Plan the party links in the three party cards: now #contact; owner's target: a party enquiry page or booking links for each package.
- Booking form (Request a booking button) in the contact section: now action="#": it sends nothing; owner's target: your form service or booking system endpoint.
- Subscribe form in the footer: now action="#": it sends nothing; owner's target: your newsletter service endpoint.
- The form in `#contact` (fields `name`, `email`, `phone`, `date`, `time`, `room`, `notes`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The form in `#footer` (fields `email`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Key Change (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (21, Unsplash: opening 4, rooms 4, climb 4, stage 1, bar 2, parties 3, contact 3): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Location and hours: "1 Example Street, Leeds LS1 0ZZ" and the Leeds setting in the title and meta description; open "Mon to Thu 5pm to 1am, Fri and Sat 3pm to 3am, Sun 3pm to midnight" (contact, footer, phone menu says open from 5pm every day).
- Rooms: four rooms with sizes and prices, The Booth 2 to 5 from £24 an hour, The Velvet 6 to 12 from £44, The Neon 8 to 14 from £56, The Ballroom 14 to 30 from £120 (rooms, contact form options). The first screen and the title say eight private rooms, which does not match the four shown.
- Song library: "sixty thousand songs" (first screen, songbook, meta description), "three hundred songs the band knows by heart" (first screen), remotes that change the key by three semitones (key, faq).
- Weekly programme: seven nights with names and times, a live band on Thursday at 9pm, "requests till three" on Saturday (first screen, main stage).
- Songbook: eight song titles, artists and play counts such as "2,914 times", and which four have a key change (songbook). These are invented figures, not real chart data.
- Prices: drinks and food £6.50 to £11 (bar), party packages from £26, £32 and £38 a head with inclusions such as a bottle of fizz for every four and three hours in a room (parties).
- Booking terms: rooms from one hour in half-hour steps, a confirmation by email within the hour, the room held for fifteen minutes past the start time, a playlist sent up to a day before (faq, contact).
- Age rules: under-18s in private rooms with an adult until 9pm, over-18s only after 9pm (faq, footer).
- Food and drink promises: kitchen until midnight, bar until close, vegan and gluten-free picks on every list, ordering from a room tablet (rooms, bar, faq).
- Room equipment: soundproofing, a screen, two radio mics and a tablet in every room; a private bar in The Neon and The Ballroom, a low riser and two screens in the Ballroom (rooms).
- Reviews: five quotes with first names and occasions (reviews). They are invented and must be replaced with real ones.
- Company and contacts: "© 2026 Key Change Leeds Ltd.", the phone 0113 000 0000, bookings@key-change.example and hello@key-change.example are placeholders (contact, footer).
- Newsletter promise: "New songs land every Monday" and "The first one arrives on Monday" (footer).

## Known limits
- In index.html the booking form and the newsletter form send nothing and show no thank-you or error line: the scripts that do this are only in index.gsap.html. With action="#" a submit reloads the page with the entries in the address bar. Connect both forms to a real service before launch.
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout, with the opening, climb and key sections as plain stacked blocks. The questions, the Menu and Close buttons and the hover and transition effects keep working. The top bar then never turns white: it stays transparent, so its red wordmark, links and Book a room button sit on the red songbook and party grounds.
- The hide-on-scroll bar and closing the phone menu when a link is tapped need JavaScript (they run with reduced motion too); without it the bar stays in view and the menu stays open until Close. Smooth wheel scrolling runs only with a mouse, motion allowed and a browser with the scroll motion.
- While the words of a heading are still grey in the sing effect, the grey (#8a8a8a) has about 3.4 to 1 contrast on white, which is below the level for small text; the headings are large, but check it if you change the sizes.
- The climb and key sections hold a 100svh stage in tracks of 330svh and 250svh, so they stay pinned for about 2.3 and 1.5 screens of scroll. On a very short screen the staircase and the staff are tight, so test both in landscape on a phone.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Key Change left only in class names.
