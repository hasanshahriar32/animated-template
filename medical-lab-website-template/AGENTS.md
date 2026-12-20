# AGENTS.md: medical lab website template

One-page website for a private blood testing lab or clinic that offers clinic and home draws. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/medical-lab-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/medical-lab-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/medical-lab-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/medical-lab-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Panels` is 6, `Process` is 7, `People` is 6, `ferrin` is 6.
- Three giant titles (Panels, Process, People) and the footer wordmark carry style="--len:N", the character count of the word, which sizes the word to the width. Change N when you change the word. The marquee rows are copied by the script marked data-8b-part="8b" from data-8b-copies="4"; keep that attribute and write the title only once.
- The panels scene lights markers by matching each card's data-markers list to a marker's data-id, with one CSS selector per id ("*" lights all). A new marker needs its data-id added to that rule and to the cards that measure it. The lit card is the last card whose top has passed 60% of the screen height: the script reads data-8b-motion="step" and data-8b-enter="60% toggle" and toggles the class is-in.
- The report and systems scenes are written per item with nth-of-type rules: the systems stack expects six cards and the report list expects 12 items (heading, three flagged rows, heading, seven in-range rows). Each row's dot is placed from its inline --rp-v, --rp-lo and --rp-hi, so update all three with the visible numbers.
- The opening and process scenes read measured boxes (data-8b-box values opening-one, opening-two, opening-dot, process-m1, process-m2) that the script writes as CSS variables. Keep those attributes on their elements. The wordmark mark, the twelve-ray star and the range bars are CSS and SVG, so recolour them through the colour variables, where --color-5 is the red accent.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (the white frame around the slabs, the navigation pill, cards, and text on dark and red grounds), `--color-2` #f0f0f0 (light grey slabs: first screen, report, questions, process step cards, the marker index and the phone menu), `--color-3` #1a1a1a (text, buttons, the dark slabs for systems, clinic and contact, and the question rows), `--color-4` #686868 (secondary text, navigation links and the grey half of two-tone headings on light grounds), `--color-5` #c8102e (the only saturated colour: the full stop, second screen, flags, step numbers, progress line, button sweep and focus ring), `--color-6` #262626 (dark cards: the system cards, the booking form card and two cells of the red second screen), `--color-7` #a6a6a6 (secondary text on dark grounds: system intros, answers and form labels); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a test button in the top bar and Book a blood test button in the first screen: now #contact; owner's target: your online booking page (Calendly, Cal.com or your clinic system), or keep them on the contact form.
- Book links on the seven panel cards, Book a clinic slot and Book a home visit links in the clinic section: now #contact; owner's target: a booking page for each panel or visit type, or keep them on the contact form.
- Call a nurse button in the questions section: now a tel: link to the demo number; owner's target: your own phone number as a tel: link.
- Instagram and LinkedIn links in the footer: now the home pages of instagram.com and linkedin.com; owner's target: your own profile URLs.
- Refer a patient and Work with us links in the footer: now /referrals and /careers, pages that do not exist in this file; owner's target: your referral form and jobs page, or remove the links.
- Privacy, Terms and Complaints links in the footer: now /privacy, /terms and /complaints, pages that do not exist in this file; owner's target: your own legal pages.
- Request a booking button on the contact form: now the form posts to #; nothing is sent; owner's target: your form service or booking system endpoint in the form's action.
- The form in `#contact` (fields `name`, `phone`, `email`, `panel`, `where`, `note`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Ferrin (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (21, Unsplash: opening 3, systems 6, reading 1, clinic 3, process 4, people 4): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Prices: The Whole Picture £189, Essentials £79, Energy & Iron £69, Thyroid £49, Women's Hormones £119, Men's Hormones £99, Heart & Metabolism £89, nurse home visit from £49 inside the M25 (opening card, panels, clinic).
- Marker counts and lists: "Forty-eight markers" and "48 markers" (meta description, opening, panels), the 48 marker names, the markers named on each panel and each system card (panels, systems).
- Turnaround: "results by the next morning", "Most panels are reported within a day... Hormones and vitamins can take three", "Next morning" and "Three days" badges, "about a day" (opening, panels, process, FAQ).
- Medical claims: every report read by a GP, a note on every report, a same-day call if something needs attention, "instruments hospitals use", finger-prick kits "validated on capillary blood", fasting rules for glucose, insulin and triglycerides (opening, reading, process, FAQ). The owner must confirm each against how the service really works.
- People: Dr Leila Haddad (medical director, "a GP for fourteen years"), Kwame Mensah, Amira Saleh, Daniel Osei, Maja Kowalska with roles; the portraits are stock photos (reading, people).
- Patient quote: Hana R., "patient since 2024" (opening) and the nurse caption "Drawn by nurses who do forty a day" (opening).
- Sample report: ten markers with values, units and reference ranges, the doctor's note, "Drawn 14 March" (report). Ranges are examples, not clinical guidance.
- Hours and place: "Open every day, 07:00-19:00", 1 Example Mews, London W1G 0ZZ, Marylebone, "A nurse calls back within the hour" (opening, contact, footer).
- Insurance and referral: "Many private policies cover diagnostic tests with a referral", itemised invoice, "No referral needed", referral to another doctor if needed (process, FAQ).
- Data handling: results shared with your own GP only on request, "We only use these details to arrange your draw" (FAQ, contact). Match it to your privacy policy.
- Contacts: phone 020 0000 0000 and hello@ferrin.example are placeholders (FAQ button, contact).
- Company: "© 2026 Ferrin Laboratories Ltd. Registered in England." and "Made in Marylebone"; put in your legal name, registration and any regulator registration (footer).

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout without it: the report is already sorted, the cards and the sideways process track rest in a grid or stack.
- Without JavaScript the nav no longer hides on scroll, the smooth wheel scrolling and the marquee copies are missing, and tapping a link in the small-screen menu leaves the menu open. The menu button itself still works because it is a native popover. With reduced motion the script still runs: the bar keeps hiding on scroll and a tapped menu link closes the menu, but the marquee copies and the smooth wheel scrolling are off.
- The booking form has no script and posts to #: it checks the required fields in the browser and sends nothing, and there is no thank-you or error line. Only index.gsap.html has a form script: it shows an error line for a missing name or phone and a thank-you line, and it also sends nothing. Connect a form service or booking system before you publish.
- The giant section titles and the grey halves of two-tone headings are decorative large type; check the contrast of the grey (--color-4 on white) if you lighten it.
- The footer links /referrals, /careers, /privacy, /terms and /complaints point to pages that do not exist in this file.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Ferrin left only in class names.
