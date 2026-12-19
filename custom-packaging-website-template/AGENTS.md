# AGENTS.md: custom packaging website template

One-page website for a custom packaging printer that makes boxes, mailers and tissue for small brands. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/custom-packaging-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/custom-packaging-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/custom-packaging-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/custom-packaging-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The scenes read the item counts and positions of their lists: the parcels scene has rules for exactly four rows (nth-of-type 1 to 4), the opening strip, the swatch book and the sample tiles take their offsets from each item's place among its siblings, and the materials, samples and contact scenes read measured boxes from the data-8b-box attributes. Keep those attributes and add or remove items in the same pattern.
- Each sample tile keeps its own inline --samples-li-samples-tile-rotate-from angle; give a new tile one. The grid has three columns (two on phones) set by --samples-cols.
- The logo mark, the dashed proof outline, the dashed kit outline, the "Our box" square, the gatefold backs and the star icons are CSS and SVG, not images: recolour them through the colour variables, where --color-6 is the one orange spot colour.
- The hover panels of buttons and icons, the crease lines and the unfold effect are driven by data-8b-motion and the m-btn, m-link and m-icon classes; keep the classes when you change copy.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #f4f4f4 (page ground, a cool light grey sheet), `--color-2` #ffffff (sidebar, gatefold panel, swatch cards, form fields, secondary buttons and text on the black screen), `--color-3` #0c0c0c (text, primary buttons, step badges, the black second screen, the dashed kit outline and the step rail fill), `--color-4` #575757 (small text: specs, client lines, contact labels, the copyright line and FAQ answers), `--color-5` #d6d6d6 (hairlines, borders, form field outlines and photo placeholders), `--color-6` #ff5527 (the one spot colour: sample pack section ground, gatefold backs and primary button hover panels), `--color-7` #a6a6a6 (secondary text on the black second screen); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, social, email, phone, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Get a quote buttons in the three price rows (Starter run, Shop run, Season run): now #contact, the enquiry form; owner's target: your quote or order form URL if quotes are handled elsewhere, or keep them on the enquiry form.
- Order a sample pack button in the sample pack section: now #contact, the enquiry form; owner's target: the checkout or payment link of your sample pack, or keep it on the enquiry form.
- Send enquiry button of the enquiry form in the contact section: now a form that posts to #contact; nothing is sent. Only index.gsap.html shows the thank-you line after the fields pass the browser check; owner's target: your form handler (the action of the form), or a form service endpoint; add a script for the thank-you line if the native page needs one.
- The form in `#contact` (fields `name`, `email`, `product`, `quantity`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Creaseworks (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (27, Unsplash: opening 6, parcels 4, process 1, workshop 2, inside 2, materials 5, samples 6, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and size: "started in 2019 in a railway arch, printing boxes for a friend's soap stall", "Nine people, two presses, one cutting table" (workshop), "since 2019" (opening rating).
- Rating: "4.9 / 5 from 1,400 small brands since 2019" (opening).
- Prices: Starter run £2.40 for 50 boxes, Shop run £1.30 for 250, Season run £0.78 for 1,000, for a printed mailer of 22 x 16 x 8 cm, inside print 9p a box, sample pack £12 taken off the first order (prices, inside, samples).
- Promises and times: dispatch in ten working days, printed proof posted in three days, one or two days on a tracked van in the UK, EU orders three days more, a reply within one working day, a named packer for every order (opening, process, prices, FAQ, contact).
- Order limits: 50 boxes of one design and size, tissue and stickers from 100 sheets, 40 stock sizes, tissue at 17 gsm (process, materials, FAQ).
- Material and recycling claims: FSC certified board, soy or water based ink, paper tape, kraft 100% recycled, offcuts returned to the mill, nothing sold that cannot be recycled (materials, workshop, FAQ).
- Clients: Kiln Street Roasters, Hearth & Wick, Moor Botanics and Calder Bees with places, order sizes, quotes and first names (Dana, Imran, Ruth, Owen); the photos are stock images (parcels).
- Print slot: "Next print slot: Monday 19 October" (sidebar status).
- Place and hours: "Leeds workshop, shipping UK & EU", "Cross Green, Leeds", "Printed and packed in Leeds", the address 1 Example Street, Leeds LS9 0ZZ and Monday to Friday, 8:00 to 17:00 (opening, workshop, contact, footer).
- Workshop details: digital presses, a flatbed cutter, a packing bench where each run is counted twice, colour match to Pantone references, artwork checked and bleed fixed for free (workshop, process, FAQ).
- Legal line: "© 2026 Creaseworks Ltd. All rights reserved." Put in your legal name (footer).

## Known limits
- Without support for scroll driven animations, with reduced motion or with JavaScript off, index.html shows the finished layout: the two opening screens stacked, open gatefold, flat swatch row and tiles, all steps and rows in place, with no load intro and no arrival effects. Hover effects, the FAQ and the phone menu still work; without JavaScript a tapped menu link leaves the panel open over the page until Close is pressed.
- The enquiry form in index.html has no script: the browser checks the required name and email, sending posts to #contact and the thank-you line stays hidden. Only index.gsap.html shows that line, and neither page sends anything yet.
- The smooth wheel scrolling runs only with a mouse or trackpad, motion allowed and a browser that plays the scroll motion; it is not used on touch or with reduced motion.
- index.gsap.html loads GSAP, ScrollTrigger and Lenis from a CDN, and the scripts that follow need them loaded.
- With the motion on, the order steps stretch to about 190vh (50vh each, the last 40vh) beside the sticky photo, and the black screen at the top is held for 70vh. On phones the photo sticks above the steps even without the motion; on short or landscape phone screens it leaves little room for the text.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Creaseworks left only in class names.
