# AGENTS.md: library website template

One-page website for a public library with branches, rooms, lending and events. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/library-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/library-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/library-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/library-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Alder` is 5, `Join in` is 7, `Ask us anything` is 15.
- The motion reads the order of items: the room collage (5 items), the three object columns, the three membership cards, the four help items with their four photos, the branch rows and the six staff picks are numbered by CSS sibling-index(), and the scenes also select columns, cards and photos by nth-of-type. Keep the counts of rooms (5), object columns (3), membership cards (3), help items and their photos (4) in step, or edit the scene CSS with them.
- The three giant words and the wordmark are sized from an inline --len, the number of characters of the word: Alder (--len:5), Join in (--len:7), Ask us anything (--len:15), Read closer (--len:11). Update --len whenever you change a word. The wordmark, Join in and Ask us anything are aria-hidden (the headings carry the meaning); Read closer is read aloud.
- The cards in the membership section and the rooms in the collage carry inline custom properties for their start angle and offset (--join-li-jn-card-translate-from, --join-li-jn-card-rotate-from, --spaces-li-sp-room-figure-rotate-from). The staff picks section needs data-8b-box="picks-track@section" on its track, and the rooms collage needs data-8b-box on the collage and on each room, because the 8b script measures them for the scenes.
- The motion lives in style blocks marked data-8b-part="motion" and data-8b-part="scene:<id>" that apply only with scripting enabled, no reduced motion and scroll-driven animation support. The red signal colour, the dots, the rules and the date numerals are CSS, not images: recolour them through the --color variables.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #e1e1e1 (page ground, the second screen of the opening, the branch and rooms sections), `--color-2` #191919 (text on light grounds, dark grounds (menu, membership, help list, footer), the second button style), `--color-3` #eeeeee (raised tiles, the first button style, the events and staff picks grounds, light text on dark grounds), `--color-4` #dd312e (the one signal colour: dots, button arrows, focus rings, filling rules, the large event dates, the footer link arrows), `--color-5` #5e5e5e (secondary text and labels on light grounds, the form field rule, the reading mark on dark grounds), `--color-6` #a3a3a3 (secondary text on dark grounds: menu note, help intro, footer text, the dotted rule), `--color-7` #b8261f (small red text on light grounds: the third address line, card kinds, staff names, the form status line), `--color-8` #9c9c9c (the grey bar under key phrases, hairlines between event rows, table rows and questions); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Get a library card button in the opening and Join online button in the membership section: now #join and #visit (the contact section); owner's target: your online card sign-up page.
- Reserve with your card button in the Library of Things section: now #join; owner's target: your catalogue or reservation page for borrowable objects.
- Book a room button in the rooms section and Book a session button in the help section: now #visit (the contact section); owner's target: your room and desk booking page, or an appointment form.
- Reserve a seat and Book a repair slot buttons in the events section: now #visit (the contact section); owner's target: your event booking page (Eventbrite or your own).
- Story hours near you button in the events section: now #branches (the hours table); owner's target: your children's events page, or keep the anchor.
- Accessibility and Privacy links in the footer: now #visit (the contact section); owner's target: your accessibility statement and privacy policy pages.
- The Ask a librarian online form and the newsletter form in the footer: now action="#": nothing is sent; owner's target: your form handler (Formspree, your helpdesk or newsletter service).
- The form in `#visit` (fields `name`, `email`, `question`, `consent`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The form in `#footer` (fields `email`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Alder City Library (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (28, Unsplash: opening 2, rooms 5, library-of-things 3, events 6, membership 1, help 4, staff-picks 6, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Network size: "Nine buildings", "nine branches", "eight neighbourhood branches" in the meta description, and the branch table with nine named branches and their streets (opening, help, branches, FAQ).
- Opening hours: Central open Monday to Friday 9:00 to 21:00, Saturday 10:00 to 18:00, Sunday 12:00 to 17:00; the hours of the other eight branches in the table; the status line "Central is open today" in the bar (navigation, branches, contact).
- Address and contacts: "1 Example Square, Cardwell CW1 0ZZ", the phone and the email (opening, contact).
- Lending: "1,400 objects", loan periods for each object (3 weeks, 2 weeks, 1 week, 4 weeks), "34 shapes" of cake tin, "up to thirty things at once", books for four weeks, objects for one to four, "renewed online up to five times", "No late fees" (library of things, membership).
- Membership rules: free for anyone who "lives, works or studies in the city", four minutes at a desk or two online, children's cards from birth, temporary cards for visitors, proof of address from the last three months, a four-digit PIN (membership).
- Rooms: "Five floors" open to anyone, "240 seats under the skylight", "six group rooms", desks bookable "two weeks ahead" and for "up to four hours a day" (rooms, FAQ).
- Events: Late Reading (Thu 16, 18:00 to 23:00, over 14), Repair Café (Sat 18, 10:00 to 14:00, "2,300 things" kept out of the bin last year), Story Hour (Sun 19, 11:00, ages 2 to 6, "every Sunday since 1998"), the featured "Quiet Mornings" event and the dates "13 to 19 Oct" (opening, events).
- Services: research sessions "up to an hour", home delivery "every three weeks", the e-book limit of ten and the library app, donations accepted on Saturday mornings, book sales in spring and autumn (help, FAQ).
- History and policy claims: "We stopped charging late fees in 2019", lost items "replaced at cost", return boxes "open all night" at Central and Eastgate, a letter sent "on the first Monday" (FAQ, footer, in the GSAP page's thank-you line).
- Staff: Maya, Tomas, Ruth, Dev, Ana and Sam with their posts, and the six books with their authors and the reasons given (staff picks).
- Branch notes: "Makers' Lab and the city archive", "The biggest children's floor", "Newspapers in thirty languages", "Garden and seed library", "Home delivery hub" and the others (branches).
- Footer: "Alder City Library is run by the city and paid for by everyone who lives here" and "© 2026 Alder City Library": put in your legal name, funder and year.

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout: the staff picks wrap onto two rows of three (three rows of two on phones), the membership cards sit in a row and the help frame shows only its fourth photo, the student at a desk.
- Without JavaScript the bar does not hide on scroll, and without the motion (reduced motion or no JavaScript) the bar links stay put and the logo and button get no tile. The menu, the questions and all anchor links still work through a popover, details elements and plain links, but without JavaScript a menu link scrolls the page behind the full-screen menu, which stays open until Close or Esc.
- In index.html the contact form and the newsletter form do nothing yet: there is no handler, so no thank-you or error line appears. The GSAP build in index.gsap.html validates the fields and shows those lines; connect a real form service in either build.
- On phones the branch table shrinks to about 12px text with no wrapping so that all four columns fit; with long branch names or extra columns it will need a card layout.
- The giant decorative words are lower contrast on purpose, and all but the footer's Read closer are hidden from screen readers; the held stages (opening, membership, staff picks) are tall, so short laptop screens scroll further through them.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Alder City Library left only in class names.
