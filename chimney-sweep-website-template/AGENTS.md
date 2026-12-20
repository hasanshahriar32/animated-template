# AGENTS.md: chimney sweep website template

One-page website for a chimney sweeping company, for homeowners who book a sweep, an inspection or a repair. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/chimney-sweep-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/chimney-sweep-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/chimney-sweep-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/chimney-sweep-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The visit stage is built for exactly four steps: its CSS sets --visit-last to 5 and the track height to 100vh plus 5 times 85vh. Add or remove a step and change both, or the last frame arrives early or late.
- The services band reads the list height from data-8b-box="services-list" and the opening's soot panel reads the narrow photo from data-8b-box="opening-narrow@section"; keep those attributes on their elements. The long review keeps data-8b-split="lines": its line-by-line movement depends on it. The CSS numbers the children of every data-8b-items list (--i): the visit steps take their stacking order from it and the chips, crew rules and questions their stagger, so keep the attribute on those lists.
- The soot panel, the report stub, the round stamp and the arrow mark are CSS and inline SVG, not images: recolour them through the colour variables in :root. Check marks are paths with pathLength="1" that the report animation draws.
- Each rooftop column is a div in the three-column grid and the rooftop animation moves the first three by position; keep three columns.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #0c1311 (soot: the first screen, nav bar, services and rooftops panels, visit stage, report card and footer, and the text colour on light grounds), `--color-2` #ffffff (the page ground, text on soot, the question rows and the form fields), `--color-3` #ddf46a (the one accent: headline accent words, buttons, step badges, report prices, check marks and stamp, the services band, footer phone and titles), `--color-4` #59625e (secondary text and the soft half of statements on white and pale panels), `--color-5` #a4aea9 (secondary text on soot: leads, row texts, notes, captions), `--color-6` #edf0ee (the pale panel behind the report, the questions and the form), `--color-7` #18211e (the ground behind every photo frame until the image shows), `--color-8` #2c3632 (hairlines, dashed rules and outlines on soot: nav edge, service rows, visit steps, report rows and stub), `--color-9` #d6dcd9 (hairlines, field borders and chip outlines on light grounds); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a sweep buttons in the nav (the same button shows in the phone menu), the opening and the report, and the Book a sweep link in the footer list: now #contact; owner's target: your online booking page, or keep #contact once the form is connected.
- See prices button at the end of the services panel: now #report; owner's target: keep it, or a full price list page.
- Read what customers say link in the crew section: now #reviews; owner's target: keep it, or your review profile page.
- Send request button in the contact form: now the form posts to # and nothing receives it; owner's target: your form service or endpoint (set the form action), or a booking tool.
- Privacy and Terms links in the footer: now #privacy and #terms, which match no element; owner's target: your privacy policy and terms pages.
- The form in `#contact` (fields `name`, `phone`, `email`, `town`, `job`, `fuel`, `notes`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Updraft Chimney Co. (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (19, Unsplash: opening 3, services 6, visit 1, crew 1, reviews 1, rooftops 6, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and crew: "six certified sweeps working the Hudson Valley since 2009" (opening), "Six sweeps and one rule" (crew), "Six jobs, one crew" (services).
- Numbers: about 2,300 chimneys a year (opening), a 4.9 rating from 410 reviews (opening), report number "No. 4127" (report stub).
- Prices: sweep $189, camera inspection level 2 $95, stove or insert service $149, return visit $0 (report).
- Guarantee: a free return and fix if the fire smokes into the room within 60 days, no call-out fee (report).
- Credentials and cover: CSIA certification, NFPA 211 inspections, insured to $2M, "Licensed and insured in New York State" (opening chips, crew, footer).
- Visit details: about an hour for one flue, thirty to forty-five minutes more for a stove or insert, a two-hour arrival window with a text when the crew leaves the previous job, the fire out for a full day before (visit, faq, crew).
- Service promises: no upselling at the door, extras quoted in writing with photos, a written report with photos and the next sweep date before leaving, every sweep rides along for a full season before working alone (opening, crew, visit, report).
- Fuels and appliances served: wood, pellet, oil and gas flues and stoves (opening, faq, contact form).
- Reviews: the four quotes with their names and towns (Marisol Keane, Owen Pratt, Hannah and Luis Ortega, Dev Raman) and their stories: a cracked liner, a bird's nest, a taller pot, a house sale inspection (reviews).
- Places: Kingston NY as the base, the four counties Ulster, Dutchess, Columbia and Greene, and the ten towns of the footer list; the rooftop captions name Kingston, Saugerties, Woodstock, Rhinebeck, Catskill and Hudson (contact, footer, rooftops).
- Contact: the phone (845) 000-0000, hello@updraft.example, the address 1 Example Street, Kingston, NY 00000, hours Monday to Friday 7:30 to 17:30 and Saturday 8:00 to 13:00 (contact, footer, navigation overlay).
- Booking terms: "September and October fill fast", a text with a two-hour window within one working day (contact, form thank-you line).
- Fire advice: yearly sweep or every two cords of wood, fire codes call for a level 2 inspection on a sale, after a chimney fire or when the appliance changes, and the 911 note (signs, faq, footer).
- "© 2026 Updraft Chimney Co." (footer).

## Known limits
- The request form does nothing in index.html: the browser asks for the name and phone, then Send request posts to the page itself and shows no thank-you line. Only index.gsap.html stops the post and shows the line. Connect a form service before use.
- Without JavaScript the nav does not hide on scroll, the wheel scrolling is the browser's own and the long review is not split into lines. The questions and links still work and the menu button still opens the phone menu, but tapping a link there no longer closes it: the page scrolls behind the overlay until the close button is pressed.
- Older browsers, reduced motion and switched-off JavaScript show the finished layout without the scroll motion, the entrance effects, the opening's load-in and haze loops and the smooth wheel: the opening is a plain soot screen, the visit steps a 2x2 grid (one column on phones), the report stub already tilted. Hover effects keep running, and the nav still hides on scroll in older browsers and with reduced motion.
- The visit stage is pinned at the height of the screen with cards up to 560px tall, so on short landscape screens the card text sits close to the edges of its frame.
- The Privacy and Terms links point to #privacy and #terms, which exist nowhere on the page.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Updraft Chimney Co. left only in class names.
