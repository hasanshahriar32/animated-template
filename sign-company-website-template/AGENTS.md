# AGENTS.md: sign company website template

One-page website for a sign painter, glass gilder and calligrapher who takes commissions and teaches classes. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/sign-company-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/sign-company-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/sign-company-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/sign-company-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Pellow` is 6, `Letters` is 7.
- The wordmark in the opening is two heading lines, "Pellow" and "Letters", each with an inline --len (6 and 7) that sets its font size from its character count. Change --len to the new line's length when you rename.
- The block shade on the wordmark and on every section heading but the contact one is CSS text-shadow built from --shade-from and --shade-to, written only inside the motion styles; recolour it through those and the colour variables in :root. The gilt pane, sheen, veil and chalk rule are CSS, not images.
- The motion CSS reads counts and order: four crafts pair with four photos by position, the work lanes use nth-of-type rules for three cards each, the studio uses nth-child rules for four photos, and the voices row reads its own measured width. Keep those counts, or edit the matching rules.
- The page script (data-8b-part="8b") and the data-8b-motion, data-8b-split, data-8b-box and data-8b-bar attributes drive the brush openings, the letter split, the measured values and the nav hide. Keep them with the markup.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #f4e8d0 (cream: page ground of the crafts, calligraphy, classes, questions and footer sections, and the text on oxblood and ink), `--color-2` #8e2216 (oxblood: display type and text on light grounds, the ground of the second screen, gilding, quotes and contact, and primary buttons), `--color-3` #1d1411 (ink: the ground of the work, restoration and studio sections, the gilt pane, every photo card and the far end of each block shade), `--color-4` #dcae55 (gilt: the word on the glass pane and two of the shop names on ink, and the shade a light button steps onto over dark grounds), `--color-5` #fcf6ea (paper: the nav capsule, form fields, secondary buttons, the round Hello badge and the text on primary buttons); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Commission buttons in the nav, the phone menu, the first screen ("Commission a sign"), the work section ("Ask about your sign"), the classes section ("Book a seat"), the studio section ("Plan a visit") and the footer: now #contact; owner's target: your booking or enquiry page, or keep #contact once the form is connected.
- "Privacy and terms on request" link in the footer: now #contact; owner's target: your privacy and terms page.
- Send the brief button in the commission form: now a form with action="#" and method post: in index.html it has no handler, so after the browser checks the name and email it posts back to the page itself and the thank-you line never shows; in index.gsap.html a script checks the required fields, clears the form and shows the thank-you line; owner's target: your form service or backend endpoint in the form's action, and keep the thank-you line.
- The form in `#contact` (fields `name`, `email`, `job`, `wording`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Pellow Letters (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (21, Unsplash: opening 2, crafts 4, work 6, gilding 1, calligraphy 2, restoration 1, workshops 1, studio 4): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and experience: "For fourteen years" of painting fascias and gilding windows (opening).
- Crafts and materials: sign enamel, gelatine size, 23½ carat water gilding, breathable mineral paints, pointed pen, broad nib and blackletter (crafts, gilding, calligraphy, restoration).
- Calligraphy prices: envelope addressing from £4.50, place cards from £3, table plans and menus from £140, certificates and scrolls from £45, vows and letters framed from £90, book plates and labels from £2.50, minimum order £60 (calligraphy).
- Fascia prices and lead times: most fascias between £650 and £1,800, price fixed when the sketch is approved; four to six weeks ahead for fascias and windows, two months for wedding calligraphy (faq).
- Classes: the dates 7 Nov, 21 Nov, 5 Dec and 9 Jan, their titles, hours, prices of £145, £120, £185 and £145, and the seat badges (2, 4, Full, 6), six people at one table, lunch from the bakery next door, private classes for two to six on weekdays (workshops).
- Work captions: the kinds of shop named under the six photos, such as a provisions shop, a chip shop on the seafront, a sweet shop, a sandwich bar and a tearoom (work).
- Shopkeeper quotes: the four businesses, the named people (Mara Quist, Daniel Oyelaran, Priya Ashdown, Cath Byrne), the quotes, "nine winters on" and "a hundred and forty envelopes" (voices).
- Guarantees and ranges: gold on glass lasting "thirty years and more", work across Sussex and Kent, travel beyond twenty miles at cost, a reply within two working days with a sketch plan and a price (faq, contact).
- Location and hours: Hastings Old Town, the address "1 Example Street, Hastings TN34 0AA", "a minute up from the Stade", open Thursday to Saturday 10:00 to 17:00 or by appointment, the phone 01424 000 000 and studio@pellow.example as placeholders (studio, contact, footer, nav menu, page title and meta description).
- Person and brand: Hettie Pellow, the name "Pellow Letters", the first-person voice ("I'm Hettie") and the portrait (opening, contact, footer, page title).
- Method claims: drawing and recording an old sign before cleaning, taking paint samples from sheltered corners, a full-size layout before any paint goes on (restoration, faq).
- Other lettering: mirrors, slate, chalkboards, fabric banners and cake boards (faq).

## Known limits
- The scroll motion needs a browser with CSS scroll-driven animations (Chrome and Edge 138, Safari 26.2, Firefox 159 or later). Older browsers, reduced motion and switched-off JavaScript show the finished layout without it: headings without the block shade, the four craft photos as a grid, the quote boards in a grid, smooth wheel scrolling off; the opening screen and the work heading still hold, as that is plain layout.
- The brush photo openings, the letter split in the contact heading and the nav hide on scroll need JavaScript: without it the photos show whole, the heading is plain and the bar stays in view. The menu opens as a native popover, but its links do not close it without JavaScript.
- The commission form sends nothing. In index.html the button posts the form back to the page itself; the thank-you line works only in index.gsap.html. Connect a form service in the action either way.
- The voices row, the opening and the studio use long sticky stages, and some tall text on short or very narrow screens can sit tight against the edges. Check each at 375 px after you change the copy.
- The photos load from Unsplash and the fonts from Google Fonts: replace both for a final site.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Pellow Letters left only in class names.
