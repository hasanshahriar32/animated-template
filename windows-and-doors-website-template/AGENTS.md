# AGENTS.md: windows and doors website template

One-page website for a window and door maker that surveys, makes and fits for homeowners. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/windows-and-doors-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/windows-and-doors-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/windows-and-doors-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/windows-and-doors-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Measure. Make. Fit.` is 19, `Lintel` is 6.
- Three titles carry their length in an inline custom property: the giant line in the opening (style="--len:19"), the words Wide and open (--len:10) and the footer wordmark (--len:6). Update each number to the new text's character count or the type will not fit its width.
- The range, workshop and opening scenes work on copies that the page script makes from marked elements (data-8b-copies on the opening pane, the range rail and the workshop strip), and the range reads the list height from data-8b-box. Keep these attributes and keep the markup inside them free of ids, because copies drop them.
- The stepped heights come from CSS: the reviews use nth-child grid columns, the workshop cards use nth-child top margins and the contact photos nth-child heights. The CSS gives each child of a data-8b-items list its position (--i) and the count (--n): the opening facts, the range wipes, the process bands, the workshop cards and the contact photos time their motion with them, so keep data-8b-items. The range adapts to more or fewer products; keep three facts, four process bands, four glass entries (three layers are timed to them), three reviews, four workshop cards and four contact photos, or edit those rules.
- The glass layers, the sheen, the grid lines and the mark in the buttons are CSS, not images: recolour them through the colour variables in :root. Each process band keeps its tilt in inline custom properties.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #f2f3f3 (page ground, the light ground the opening reveals, form fields, inactive tabs and spec chips), `--color-2` #0e0f10 (text, the bottom navigation pill, the workshop and footer grounds, the fourth process band, button hover fill), `--color-3` #ffffff (cards and the survey form, text on photos and dark grounds), `--color-4` #5d6064 (secondary text, labels, answers and the quiet half of the statement), `--color-5` #e2ec5c (the one accent: button fills (the form button shows it only on hover), the chosen tab, the second process band, the logo mark, workshop card labels), `--color-6` #3a3c3f (the third process band, the translucent workshop cards, the footer rule, the tinted glass layer), `--color-7` #d7d9da (hairlines, the empty colour of photo frames, the first process band), `--color-8` #a4a7ab (secondary text on dark grounds: menu numbers, footer labels and legal line); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a survey button in the navigation bar and in the menu overlay, and Book a free survey button on the first screen: now #contact; owner's target: your online survey booking page, or keep #contact once the form is connected.
- Ask about sliding doors, sash windows, front doors, steel screens and roof lights links in the range: now #contact; owner's target: a page for each product, or keep #contact.
- Visit the workshop button in the workshop section: now #contact; owner's target: your page for workshop visits or open days.
- Start a project like this link in the project of the month card: now #contact; owner's target: your quote or survey booking page.
- Request a survey button of the form in the contact section: now nothing reaches you: the form posts to # (the page itself) and no script handles it; owner's target: your form handler, a form service address or an online booking page.
- Call link in the Still unsure card of the questions section: now a tel: link to the placeholder phone; owner's target: your office phone, as a tel: link with the international number.
- The form in `#contact` (fields `name`, `phone`, `postcode`, `job`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Lintel (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (19, Unsplash: opening 4, range 5, glass 1, projects 6, workshop 1, feature 1, contact 4): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and size: "Since 2009", "fourteen people in one Sheffield workshop" (opening), Jo in the office who "has booked our surveys since 2011" (faq).
- Location: Kelham Island, Sheffield, "made two miles away" (opening, workshop); the workshop address (menu, contact, footer), phone, email and company number are placeholders ("Unit 1, Example Works, Sheffield S1 0ZZ", 0114 000 0000, hello@lintel.example, 00000000).
- Lead times: sliding doors five weeks, sash windows seven, front doors four, steel screens six, roof lights five (opening, range); "usually seven weeks from the day we measure" (process); "six to eight weeks" (faq).
- Product claims: sliding doors "up to six metres wide", sashes on weights and pulleys, front doors "hung on three hinges and locked at five points", solid oak or insulated steel (range, opening).
- Guarantee: "Guaranteed for ten years" on frames, glass, hardware and fitting, transferable to the next owner (opening, workshop, faq).
- Quote and survey terms: free survey, written quote within five working days, no follow-up call unless asked, "we reply within one working day" (process, faq, contact).
- Fitting terms: usually a day or two, old frames taken for recycling, plaster made good and left ready to paint, conservation area drawings prepared, owner needed only at the start and end (process, faq).
- Recent projects: six jobs with places, years and specs, for example "Bay sashes, Broomhall", "eleven sashes in four days", "nine openings, one week", "Fixed pane, 3.2 m" (projects).
- Project of the month: "Courtyard room, Nether Edge", three sliding panels, 5.4 metres of glass, two days on site (feature).
- Reviews: Hannah and Tom Reyes, Priya Natarajan and Colin Marsh, with their jobs and districts (reviews).
- Glass range: Reeded, Obscured, Solar control and Low-iron, with their uses (glass).
- Hours: Monday to Friday 8:00 to 17:30, Saturday 9:00 to 13:00 (contact).
- Company: "© 2026 Lintel Windows and Doors Ltd" and the registered company number (footer); Instagram and Houzz links point to the sites' home pages.

## Known limits
- The scroll motion plays in browsers with scroll-driven animations (Chrome and Edge 138, Safari 26.2, Firefox 159 or later). Older browsers, reduced motion and switched-off JavaScript show the finished layout: the opening photo stays whole, the range is a plain list, the process bands are a stack, the glass photo stays clear and the project of the month photo stays small in its slot between the two words.
- Without JavaScript the page loses the smooth wheel scrolling and the scroll-started lifts and hairlines, which then show at once. The menu, the opening card tabs and the questions keep working because they are native elements and CSS, but a menu link no longer closes the overlay: the page scrolls behind it until the close button is pressed.
- The survey form does not send anything: in index.html it posts to # and no script handles it, so the browser posts back to the page itself; only index.gsap.html shows a thank-you line, and it sends nothing either. Connect it to your own handler before launch.
- The feature stage is held at the screen height with a minimum of 620 px (680 px on phones); on shorter screens the bottom of the stage, where the card sits, is cut off while it is held.
- The photos load from a remote image service at fixed sizes; replace them with your own files and keep each frame's width and height so the layout does not shift.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Lintel left only in class names.
