# AGENTS.md: moving company website template

One-page website for a moving company or removals crew, with services, a fixed-price process, storage, areas served, reviews and a quote form. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/moving-company-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/moving-company-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/moving-company-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/moving-company-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `We` is 2, `Move` is 4, `You in.` is 7, `Flats` is 5, `Houses` is 6, `Offices` is 7, `Pianos` is 6, `Studios` is 7, `Students` is 8, `Moves this season` is 17, `Survey` is 6, `Pack` is 4, `Carry` is 5, `Unpack` is 6, `Where to next?` is 14.
- The giant words carry an inline style="--len:N", the number of characters, which sets their font size so they fit the width. Update --len whenever you change a word in the opening, the services, the moves heading, the process steps and the contact heading.
- Each tile in the areas wall has an inline --areas-from, its start slot in alphabetical order (0 to 17, each used once); an edited or added place needs it set again. The scene assumes tiles of equal height and 6, 4 or 3 columns by width.
- Counts the CSS and scenes are built for: six services rows, three moves cards (one view timeline each), four process steps, four crew photos and two bands, eighteen area tiles, four review sheets (one rule each).
- The slash, the bands, the stair circle and the grey cover that uncovers the red contact section are CSS, not images: recolour them through the colour variables in :root. The slash polygons are repeated in the opening scene, so change them in both places.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #dedcd3 (the grey page ground, the text and button fill on the red sections, the label bands and the menu overlay ground), `--color-2` #eb2420 (signal red for the giant headings, the menu overlay links, the slanted edge in the move photos and the process progress rule; never body text), `--color-3` #b0141b (body text on the grey, buttons, the nav mark, the opening slash, the even review sheets and the ground of the second opening screen, the crew and the contact sections), `--color-4` #1c1716 (dark ink for the process and areas text, the text of the grey review sheets, form field text and the button hover sweep), `--color-5` #d2cfc4 (quiet fills: area tiles, form fields, photo grounds and the odd review sheets); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Get a quote button in the nav and the phone menu: now #contact; owner's target: your online quote page, or keep #contact once the form is connected.
- Get a free quote button in the opening: now #contact; owner's target: your online quote page, or keep #contact once the form is connected.
- Ask about storage button in the storage section: now #contact; owner's target: your storage enquiry page, or keep #contact.
- Join the crew button in the crew section: now #contact; owner's target: your jobs page or a hiring email.
- Ask about a long move link in the areas section: now #contact; owner's target: your quote page or a page about long distance moves.
- Send for a price button and the moving checklist button in the contact section: now forms with action #contact; in index.gsap.html they show a thank-you line, in index.html they send nothing; owner's target: your form handler or form service, in both forms.
- The form in `#contact` (fields `from`, `to`, `date`, `size`, `email`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The form in `#contact` (fields `list`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Here/There (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (19, Unsplash: opening 2, moves 6, process 4, stairs 2, crew 4, storage 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and size: "since 2011" (opening); "Fourteen of us, all employed" and the real living wage (crew).
- Prices: Flats from £340, Houses from £780, Pianos from £220, Students from £95, Offices "quoted per desk", Studios "quoted per piece" (services); storage "From £18 a week" (storage).
- Insurance and storage terms: "Insured to £50,000 as standard" and "Visits by appointment, seven days" (storage); goods in transit and storage covered to £50,000 (FAQ).
- Place and coverage: Edinburgh, the neighbourhoods named in the moves cards, the eighteen area tiles and their counts such as "64 moves" for Leith (moves, areas); "Anywhere in Scotland and the north of England" (areas).
- Moves told as stories: the three routes, their facts ("Fourth floor · no lift · six hours · crew of three", "62 boxes · one morning", "Grand piano · two stairs") and the oak dresser from 1974 (moves).
- Service promises: a fixed price agreed before anyone lifts anything, a quote within one working day, no subcontractors, beds built and "We leave when the kettle is on" (opening, process, contact).
- Process details: boxes, paper and wardrobe cartons a week ahead or full packing the day before, a parking suspension arranged with the council (process, FAQ).
- Terms in the FAQ: book four to six weeks ahead for weekends and month ends, packing takes one day for most flats, the first hour of late keys free then by the half hour, single items quoted from a photo within the hour.
- Hours and status: phone Monday to Saturday, 7 till 7 (FAQ); the clock status that reads open Monday to Saturday from 7 to 19 London time (nav, footer).
- Reviews: four quotes with names (Aisha R., Tom and Ewan, Morven Studio, Priya S.) and neighbourhoods (reviews).
- Hiring: "Hiring for spring" with the requirements "Strong back, good manners, a driving licence helps" (crew).
- Company and contact: "© Here/There Removals Ltd · 2026" (footer); the address, phone and email in the contact section and the overlay menu are placeholders.
- Equipment: a stair-climbing trolley on every van, banister and newel guards, a lookout on each landing (stairs).

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout without it.
- Without JavaScript the Menu button below 960px still opens and closes the overlay (a native popover), but a tapped link scrolls the page behind it without closing it, and the nav bar no longer hides on scroll.
- In index.html the clock and status show a fixed 08:00 and "Vans out", and the two forms send nothing: a submit posts back to the page itself (some static hosts answer that with an error page) and no thank-you line shows. The live clock and the thank-you lines work only in index.gsap.html.
- The process track pins the page for the overflow of its four steps, one to one and a half screens of scrolling, and the review sheets and the reviews and FAQ headings are sticky, so on short screens such as a phone held sideways these sections need a lot of scrolling.
- The giant words and headings use the signal red --color-2 on the grey ground at about 3.2 to 1 contrast, enough for large text only; body text stays dark red or ink.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Here/There left only in class names.
