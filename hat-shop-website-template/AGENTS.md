# AGENTS.md: hat shop website template

One-page website for a hat maker or millinery workshop that fits each hat to the customer. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/hat-shop-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/hat-shop-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/hat-shop-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/hat-shop-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `txapela` is 7.
- The giant word in the txapela heading carries style="--len:7", its number of characters, and its font size is computed from it: change the word and update the number. The script splits the word into letters (data-8b-split="chars") and scene:txapela moves those letters, so keep the attribute.
- The six process steps carry style="--pr-i:0" to "--pr-i:5": the tab position and width follow that index and a sixth of the stack width. scene:process animates the first five folders by position, so keep six steps in order.
- The shapes row is built for its six cards: scene:shapes reads measured widths (the data-8b-box values shapes-m1, shapes-m2 and shapes-card) and each card needs its inner lift wrapper. The opening panel's start clip is measured from the middle column and the panel (data-8b-box opening-mid and opening-panel), and each of the five columns has inline --opening-div-op-col-translate-to values for its drift: keep those attributes and variables when you change the photos.
- The photo cards are clipped with clip-path shape() in .m-card and .m-card-2 (alternating the step left and right) and the folders in process use the same technique, so recolour them through the colour variables in :root instead of adding borders.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (page ground, the navigation bar, text on the ink and cobalt grounds, and the borders of the booking form's fields), `--color-2` #131316 (ink: all type, the txapela ground, the rules between rows, every second process folder and the hover fill of buttons), `--color-3` #d3d4df (quiet pale grey: the first screen's panel, photo placeholders, every other process folder and the hover bar behind a question), `--color-4` #2b46d6 (the one action colour: the round button and the booking panel), `--color-5` #5d5e69 (secondary text: lead times, materials, notes under prices and the repair line), `--color-6` #f1df62 (the highlighter stroke under the three customer signatures); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a fitting button in the navigation: now #contact; owner's target: your booking page, or keep #contact once the form is connected.
- Try one on round button in the first screen: now #contact; owner's target: your booking page, or keep #contact.
- Order a txapela link in the txapela section: now #contact; owner's target: your shop or order page for the txapela, or keep #contact.
- Ask about an occasion piece button in the occasions section: now #contact; owner's target: your enquiry page for weddings and events, or keep #contact.
- Send the request button of the booking form: now the form posts to # and sends nothing; owner's target: the address of your form service in the form's action, or your own handler.
- The form in `#contact` (fields `name`, `contact`, `day`, `topic`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Buruko (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (29, Unsplash: opening 8, shapes 6, process 6, materials 3, txapela 1, occasions 2, restore 1, atelier 2): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and place: "since 1998" (footer), Calle Somera in Bilbao's Casco Viejo, the place names Zubizuri, Getxo, Arenal, Lasarte and the Arriaga (title, meta description, headings, txapela, occasions, voices).
- Prices: house shapes from €290, €420, €380, €240, €460 and €260 (shapes); txapela from €85 (txapela); repairs €30, €65, €40 and €25 (restore); Saturday class €190 a place (atelier); €50 deposit (faq).
- Lead times: 4, 5, 6, 3, 7 and 2 weeks per shape (shapes); two to seven weeks and about two months for occasion pieces (faq); eight weeks, a month, five weeks and six weeks per occasion (occasions); repairs ready in ten days (restore).
- Making steps and durations: 10 minutes, one visit, 1 day, 2 days, 3 days, one fitting, and a forty-minute fitting (process, contact, opening note "forty minutes, one paper card").
- Materials and origins: rabbit and beaver felt, toquilla straw woven in Ecuador, sennit braided in Italy, merino from Navarre, beech blocks, a measuring crown made in Paris more than a century ago (opening, process, materials, txapela).
- Txapela: widths 27, 29 and 31 cm, colours black, navy, bottle green and red (txapela).
- Workshop: three benches, forty-one beech blocks, two steamers, a window onto the street, drop-in to try shapes (atelier).
- Saturday class: four places, one Saturday, 10:00 to 17:00, materials and lunch at the bar opposite included (atelier).
- Hours: Tuesday to Saturday, 10:00 to 14:00 and 17:00 to 20:00 (contact); the form's day select lists the same five days.
- Customers: Mikel A., Ane L. and Laura P., their quotes, the felt from 1962 re-blocked and a wedding hat cut from a dress swatch (voices).
- Booking terms: the fitting costs nothing, the first hat needs one visit in person, later hats can be made from the card by phone or email (faq).
- Shipping: in a hat box and insured, across Spain and the rest of the EU, delivery within Spain included (faq).
- Contact: Calle Ejemplo 1, 48000 Bilbao, +34 944 000 000 and taller@buruko.example are placeholders (contact).
- "© 2026 Buruko" and the founding line (footer).

## Known limits
- The booking form does nothing in index.html: it posts to # and shows no thank-you line. Only index.gsap.html checks the fields and shows the line from data-sent. Connect a form service for either file.
- Browsers without scroll-driven animations, visitors with reduced motion and pages with JavaScript off show the finished layout without the scroll motion: shapes become a grid, panels sit open, quotes sit in place. The folders in the process section still stack, because that is CSS sticky.
- Hide on scroll for the navigation and closing the phone drawer after a link tap are done by the script; without JavaScript the bar stays visible and the drawer stays open after a link tap until the menu button is pressed again.
- On phones the five portrait columns on the first screen are wider than the screen, so the outer columns are cropped by design. In the shapes row each card is 70 vw wide on phones, so only one card and a part of the next show at a time.
- The photos are linked from Unsplash at small widths (260 to 1600 px). Replace them with your own files at the sizes of their cards and set each image's width and height attributes to the new file's size.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Buruko left only in class names.
