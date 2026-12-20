# AGENTS.md: home care website template

One-page website for a home care agency that visits older people at home. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/home-care-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/home-care-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/home-care-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/home-care-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `linnet` is 6.
- The footer wordmark and its blurred copy both carry style="--len:6", the number of characters in "linnet"; set both to the length of the new name. The top bar wordmark is plain text with a yellow full stop.
- The eight section headings marked data-8b-motion="hush" carry inline custom properties --hush-color-*-from and -to (RGB numbers, 35 to 104 on light grounds, 255 to about 169 on the dark neighbourhoods section) that the hush effect reads; they match --color-2, --color-4 and --color-8, so change them with the palette.
- The two portraits in the same-faces section are what the crowd animation is built for: the slot tiles 11 and 22 (8 and 17 on phones) are where the portraits start, and the page script makes the 55 tile copies from data-8b-copies. Keep exactly two portraits. The neighbourhoods have six rows with one timeline rule each (nth-of-type 1 to 6): a seventh row needs a new rule.
- The sun, dusk, glow, scrims, plus signs and dot glyphs are CSS and SVG, not images: recolour them through the colour variables in :root. The pale yellow --color-5 is the only accent and is meant for dark grounds and fills, never for text on white.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (page ground, cards on the grey sections, button text, and text on photos and the dark section), `--color-2` #232323 (text, the floating header pill, primary buttons, time badges, and the night ground of the neighbourhoods section), `--color-3` #f3f3f2 (quiet section grounds (visits, first week, carers, footer), question panels and the call back form), `--color-4` #686868 (second half of each heading, secondary text, labels and notes on light grounds), `--color-5` #fbf3a4 (the one accent: the first screen's italic word and full stop, button hover fills, the midday ground behind the visit cards), `--color-6` #e1e1de (hairlines in the terms table, most of the anonymous tiles, photo placeholders and the note markers before and after their turn), `--color-7` #cbcbc7 (rules between the first-week steps and the pledges, and the darker anonymous tiles), `--color-8` #a9a9a5 (quiet text on the dark neighbourhoods section); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Call us button in the top bar, the phone number button on the first screen, the phone link in the questions, the Call button over the closing photo, the phone in the contact details and in the footer: now a tel: link to the placeholder number; owner's target: tel: link with your office number.
- Arrange a visit button on the first screen and Ask for a price button after the terms: now #contact; owner's target: your enquiry or booking page, or keep #contact once the call back form is connected.
- Work with us button in the carers section and the Work with us link in the footer: now #contact (the footer link goes to #carers); owner's target: your recruitment page or a jobs email, since the contact form is for families.
- Ask for a call back button over the closing photo: now #callback, the form below it; owner's target: keep it once the form is connected, or point it to your own enquiry page.
- Call back form submit button: now a form with no action: the GSAP page checks the name and phone and shows a thank-you line, but nothing is sent; the main page has no submit script, so the browser reloads the page; owner's target: your form endpoint or form service in the form's action, or an email service.
- Email link in the contact details and in the footer: now a mailto: to the placeholder address; owner's target: mailto: with your office email.
- Privacy notice, Complaints and Accessibility links in the footer: now /privacy, /complaints and /accessibility, pages that do not exist in the package; owner's target: your own policy pages.
- The form in `#contact` (fields `name`, `phone`, `for`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Linnet Home Care (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (14, Unsplash: opening 2, day-of-visits 6, same-faces 2, first-week 1, visit-notes 1, carers 1, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Prices and terms: £34 an hour on weekdays, £38 at weekends, prices include VAT, no contract and two weeks' notice, travel time never billed, free assessment at home (small print, opening facts).
- Visit rules: visits from 45 minutes, a call when a carer is more than fifteen minutes late, a review after two weeks (small print, first week, opening).
- Place: Edinburgh and Leith, and the six neighbourhoods Leith, Portobello, Morningside, Stockbridge, Corstorphine and Newington with their carer counts of eleven, seven, nine, six, eight and five (neighbourhoods, page title and meta description).
- Office: 1 Example Street, Leith, Edinburgh, the phone 0131 000 0000 and hello@linnet.example are placeholders; office hours 8am to 6pm every day and carers out from 7am to 11pm (contact, menu, footer).
- Carers named: Aileen (weekday mornings, since 2017) and Tomasz (evenings and weekends, since 2020); their alt texts name them (same faces, visit notes, carers quote).
- Client and family: Margaret, her daughter Fiona who lives in Bristol, and the five visit notes with weekdays, times and details such as porridge, fish pie and a doctor's appointment on Tuesday at ten (visit notes).
- Service claims: the same two or three carers per person, the name of a stand-in the day before, an introduction over a cup of tea, a plan written in the client's own words, family can read notes on their phone or by weekly email (same faces, first week, visit notes, questions).
- Carer employment: salaried with guaranteed hours, no zero-hours contracts, paid travel time between visits, four weeks of training with someone beside them (carers).
- Funding and care: council funding, self-directed support, direct payments and private funding accepted; medicines prompted, given and recorded; start usually within a week, the same day after a hospital stay (small print note, questions).
- Visit timetable: 08:00, 10:30, 12:30, 15:00, 18:00 and 21:00 with their activities (day of visits).
- Response promise: "leave your number and we'll call back the same day" and "Someone from the office will ring you back today" (contact, form).
- "© 2026 Linnet Home Care Ltd" and "Home care across Edinburgh and Leith" (footer); policy pages /privacy, /complaints and /accessibility are only links.
- Care regulator registration, inspection ratings, insurance and safeguarding statements are absent: add them only from the owner's real documents.

## Known limits
- The call back form has no sending code in index.html: it needs an action or a service, and a submit reloads the page. Only index.gsap.html shows the thank-you and error lines; there the form has no server either.
- Without JavaScript the top bar does not hide on scroll, the menu stays open after a link is chosen and all the scroll motion is off. The menu button, the questions and all links work.
- The scroll motion needs Chrome and Edge 138, Safari 26.2 or Firefox 159 or later and is off with reduced motion or without JavaScript; then the finished layout shows, with the day cards as a grid and the two portraits side by side. With reduced motion the top bar still hides on scroll and hover transitions stay.
- On short screens the first screen keeps a minimum height of 600px (640px on phones) and the pinned stages (day cards, the two carers) can crowd the heading; check at 375px wide and about 600px tall.
- All fourteen photos load from images.unsplash.com and the fonts from Google Fonts; replace the photos with your own and host the fonts if you need to avoid external requests.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Linnet Home Care left only in class names.
