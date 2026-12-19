# AGENTS.md: home renovation website template

One-page website for a design-and-build renovation company, for owners of older houses who want a kitchen, extension, loft or bathroom. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/home-renovation-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/home-renovation-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/home-renovation-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/home-renovation-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `squarefoot` is 10.
- The footer wordmark has style="--len:10", the number of characters in "squarefoot"; change it with the name. The nav wordmark is plain text.
- The method contact sheet is a 2×2 grid of exactly four photos and the motion CSS zooms to a quarter per photo, so keep four photos and four steps (the scene script lights each step's number by its position). The rooms plan has six rooms and the footer and letter each have four tiles.
- Each plan room starts its movement from its own inline --rooms-dx and --rooms-dy (in 24 px grid squares; phones spread the rooms by their order instead): keep these variables when changing the text, and keep the rooms' modifier classes (rm-room--front, --kitchen and so on), which place them on the plan. The letter tiles' start offsets are written per tile in the scene:letter keyframes, and the footer tiles' in their inline --footer-span-ft-tile-translate-from variables; the data-dx, data-dy and data-r attributes are not read.
- The paper, the plan lines, the four logo tiles, the envelope, the stamp and the door arcs are CSS and inline SVG, not images: recolour them through the --color-1 to --color-8 variables in :root. The photos get their cobalt duotone from a CSS tone layer and filter (the five project photos rest in full colour and the motion starts them as duotones, so without the motion they show in full colour), so any photo works.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #e9dfcb (the paper ground under the graph grid, including the opening stage), `--color-2` #2a2926 (body text, the faint graph lines and the borders of the method steps and diary pages), `--color-3` #2446d0 (cobalt: the opening plan lines, room borders and titles, step numbers, the Extend sheet, the footer ground, button fill on hover and the duotone photos), `--color-4` #1b2457 (deep navy: button bases, the letter section ground, the footer panel and the dim over the opening photo), `--color-5` #c23d27 (vermilion: the Rebuild sheet, the icon tile in every button, diary margin lines and notes, snag ticks and strike lines, the Signed off stamp and the stamp box on the envelope), `--color-6` #cfb98f (manila: the Refresh sheet, the questions folder and its tab, the envelope, the tape on diary photos and the footer column titles), `--color-7` #fbf8f1 (warm white: the paper sheets and cards (nav strip, diary, letter, snag list, review slips, form), photo frames and captions, text on cobalt, vermilion and navy, and the stamp), `--color-8` #48443d (the grey-brown of pencil notes and small captions); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a site visit buttons in the nav, the phone menu and the footer, and the Book a free site visit, Start with a site visit and Price my room, rebuild and extension buttons: now #contact; owner's target: your booking or enquiry page, or keep #contact once the form is connected.
- See finished rooms link in the opening sheet: now #projects; owner's target: keep it, or point it to a project gallery or portfolio page.
- Request a visit button in the contact form: now submits the form and shows the thank-you line, nothing is sent; owner's target: your form service (Formspree, Netlify Forms) in the form's action, or an email or CRM handler.
- phone button in the questions folder, the phone note in the nav and menu, and the contact and footer phone links: now tel: link to the placeholder 0161 000 0000; owner's target: your real phone number in the tel: href and the visible text.
- Email links in the contact list and the footer: now mailto: link to the placeholder hello@squarefoot.example; owner's target: your real address.
- Privacy and Terms links in the footer: now #footer; owner's target: your privacy policy and terms pages.
- The form in `#contact` (fields `name`, `phone`, `email`, `postcode`, `room`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Squarefoot (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (13, Unsplash: opening 1, method 4, projects 5, diary 2, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and name: "since 2011" (nav corner note), the company name "Squarefoot Renovations Ltd" and the area "Manchester" (title, meta description, footer).
- Prices: Refresh £65, Rebuild £140, Extend £210 per sq ft, "from"; "Prices include labour, materials, waste removal and VAT"; "Every quote is fixed for 60 days" (pricing).
- Guarantee and terms: a ten-year workmanship guarantee in writing, the snag list fixed before the final invoice, five per cent held until the snag list is empty, a small deposit to book a start date (method, snags, faq).
- Timings: a site visit of about 90 minutes, drawings within two weeks with three layouts, programmes of four to six weeks for bathrooms, six to nine for kitchens, ten to twelve for lofts and twelve to sixteen for extensions (method, faq).
- Working hours and conduct: 8 am to 5 pm on weekdays, never on Sundays, deliveries before 9:30, a callback within one working day (letter, contact).
- Projects: five jobs with districts, job types and durations, such as a 1905 terrace in Chorlton in 9 weeks and a 260 sq ft rear extension in Burnage in 16 weeks (projects).
- The diary: the clients "the Okafors", house no. 40, six weekly entries with events and weekdays, and the names Amara and Tunde (diary, reviews).
- The letter: numbers 38 and 40 and 42, "From Monday 3 March", the weeks 2 and 4 as the noisiest, the site lead "Dan" and his phone (letter, faq, contact).
- Insurance and certification: public liability and contract works insurance, certified electrics and gas work, a handover folder with drawings and certificates (faq, method).
- Reviews: three quotes with names and districts (Amara and Tunde, Helen, Rob and Mei) are invented placeholders; use real, permitted reviews (reviews).
- Areas and address: Chorlton, Didsbury, Withington, Levenshulme, Burnage, Whalley Range; the yard "Example Yard, Manchester"; the phone 0161 000 0000 and hello@squarefoot.example are placeholders (contact, footer).
- The snag list: six items for a house at "40 Example Road", a street name that must change to a real or generic one (snags).
- Planning claim: that many single-storey rear extensions fall under permitted development and that the firm handles applications and lawful development certificates (faq).
- Services: the six services and the three package descriptions must match what the firm really offers (rooms, pricing).

## Known limits
- Without JavaScript the phone menu button cannot open the overlay and the header links are hidden on phones; the footer repeats Method, Rooms, Pricing, Projects and FAQ and the Book a site visit link.
- The contact form sends nothing: with JavaScript it shows the thank-you line, without it the form posts to #contact. Connect a form service before publishing.
- While the motion runs, on screens wider than 860 px the projects section is held on screen (CSS sticky) and a horizontal track of the five cards runs through it; the track starts off to the right, so the first moments show mostly the heading until the first card arrives. The track length is measured by the projects scene script, with a CSS fallback written for five cards.
- Without scroll-driven animation support (older browsers) the scroll scenes, the entrance effects, the light shaft and the smooth wheel are off and each section shows its finished layout: the whole method sheet without zoom or lit step numbers, the plan assembled, the projects as a grid in full colour, the letter out of its envelope, every snag struck and stamped, the logo mark locked. The opening load-in still plays. With reduced motion on, nothing moves on its own; the nav strip still hides on scroll down.
- Four groups carry data-8b-fixed: the four method photos and the four steps (the zoom keyframes visit four quarters), the six plan rooms (placed by modifier classes) and the four footer tiles (their turns come from :first-of-type and :last-of-type rules). Change those counts only with the matching CSS.
- The pencil notes are in a handwriting font at small sizes in grey; check them at 375 px when you change the copy, since they sit above or beside headings.
- The footer wordmark and the nav corner notes are decorative or hidden on narrow screens: the corner notes with the phone and "since 2011" show only above 1180 px.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Squarefoot left only in class names.
