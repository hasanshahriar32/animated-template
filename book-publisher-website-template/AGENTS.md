# AGENTS.md: book publisher website template

One-page website for an independent book publisher and its readers and writers. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/book-publisher-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/book-publisher-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/book-publisher-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/book-publisher-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- `style="--len:N"` = characters in that display line, spaces included: `Octavo®` is 7, `The Salt Year` is 13, `Small Hours` is 11, `A Field Guide to Leaving` is 24, `Paper Moons` is 11, `Sewn.` is 5, `Uncoated.` is 9, `Lent.` is 5, `Kept.` is 5.
- The wordmark is split by a number: the opening's h1 and the footer's wordmark carry style="--len:7", the number of characters of the name, and each book title and each giant word carries its own --len. Update them when you change a title.
- Scripts and CSS depend on structure: the spring list effect (scene:window) needs the photos in fixed-position windows inside bands clipped with clip-path, so no ancestor of a band may get a transform. The ribbon in the subscription section must stay the first child of the plan row, because the plan numbering starts after it.
- Counts read by the CSS: the five opening leaves (each nth-child sets its own tilt and exit), the four giant words (the pinned scroll is timed for four) and the twelve months of the chart, where each phase sets --path-from and --path-to inline. Change them together with the markup. The spring list books alternate sides by odd and even order, so books can be added or removed.
- Text effects (data-8b-split with rise, ink and gather) are made by the inline script, which splits the text into words or lines. Keep the attributes on the elements you edit and keep the text in plain nodes so the split works.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (page ground, the field around the knocked-out giant words, the phone menu panel and the bar once it turns white), `--color-2` #0e0e0e (text, buttons, rules, the active switch option and the underline of form fields), `--color-3` #ececec (chips, the switch track, photo placeholders, question icons and kind labels before they are read), `--color-4` #5e5e5e (secondary text, table and field captions, form placeholders), `--color-5` #ff5a1f (the one accent: the field behind the chosen plan, phase bars, read kind labels, an open question's icon, hover fills and text selection), `--color-6` #c6c6c6 (hairlines in the prize table, shop list and questions, and the pale ink that words start from before they are read); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Pre-order links under each of the four books in the spring list: now #contact; owner's target: the shop or distributor page for that book, or keep #contact once the form is connected.
- Choose half list, Choose full list and Become a patron buttons in the subscription plans: now #contact; owner's target: your subscription checkout for each plan (a payment or membership page).
- Write to the editors button in the editors section: now #contact; owner's target: keep #contact once the form is connected, or a mailto link to your editors.
- Send the letter button in the contact form: now the form posts to # and nothing is sent; owner's target: your form service endpoint, or a mailto link.
- Sign up button in the footer newsletter form: now the form posts to # and nothing is sent; owner's target: your newsletter provider's form action.
- Manuscripts and Everything else addresses, and the telephone number in the contact section: now mailto: and tel: links with placeholder values; owner's target: your real submissions address, general address and telephone number.
- The form in `#contact` (fields `name`, `email`, `topic`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The form in `#footer` (fields `email`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Octavo (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (13, Unsplash: opening 5, spring-list 4, made-to-keep 1, editors 2, stockists 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and place: "Sheffield, UK, since 2013", the founders' story in 2013 with a borrowed van and eleven bookshops, the former cutlery works in Kelham Island (opening, editors, page title).
- Team: four people, the editors Ruth Calloway and Sam Akhtar and their roles, about two thousand manuscripts read a year (opening, editors); the portraits are stock photos of real people.
- Output and print: six books a year, runs of two thousand, a family press in Otley, thread-sewn sections, cream uncoated paper, a lending page (opening, made-to-keep, manuscript-to-shelf).
- Spring list: four titles with authors, translators, page counts, prices (£14.99, £12.99, £14.99, £10.99) and dates (12 March, 9 April, 7 May, 4 June), and the offer that pre-orders are posted a week before the shops (spring-list).
- Prizes: seven awards with book titles, results and years from 2021 to 2025 (prizes), and "half of our list are debuts, and two of them have won prizes" (faq).
- Stockists: more than 140 independent bookshops across the UK and Ireland and eight named shops with their cities (stockists).
- Submissions: windows on 1 March and 1 September for four weeks, the first fifty pages and a letter, a reply within twelve weeks, modest advances with royalties, translator fees and covers (what-we-publish, faq).
- Plans: Half list £3.50 a month or £36 a year, Full list £6 or £64, Patron £13 or £140, free UK postage, 20% off the backlist, launch invitations, signed first editions and names in the colophon (subscription).
- Languages and kinds: Finnish, Catalan, Yoruba and Korean translation, and the tags such as Novellas and Bilingual editions (what-we-publish).
- Promises: "every letter gets an answer", a reply to every letter within a fortnight, "no book goes out of print while we are here to reprint it" (faq, contact, made-to-keep).
- Contacts: pages@octavo.example, hello@octavo.example, 0114 000 0000 and the Sheffield office address are placeholders (contact).
- Company: "Octavo Books Ltd, registered in England and Wales, no. 00000000" and "© 2026" (footer).

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout without it; the pinned manifesto and the pinned words stay in the layout.
- Both forms post to # and send nothing, and in index.html no thank-you line appears; only index.gsap.html shows one after a valid entry, still sending nothing. Connect a form service for the contact letter and the footer sign-up before you publish. The same goes for plan buttons, which link to the contact section.
- Without JavaScript the bar does not hide on scroll, the text effects do not run and choosing a link in the phone menu leaves the panel open (the Menu button, an HTML popover, still opens and closes it); the plan switch and questions are CSS and HTML only. The bar turns white only while the scroll motion runs, so in older browsers, with reduced motion or without JavaScript it stays transparent over the page.
- The font and the photos load from remote servers: the page needs a connection to look as designed, and the photos should be replaced with your own files.
- The words of the manifesto and the statements start in a pale grey on white while they scroll in; they reach full ink before the middle of the screen.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Octavo left only in class names.
