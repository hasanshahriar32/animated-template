# AGENTS.md: tutor website template

One-page website for a one-to-one tutoring service for school students and their parents, with tutors, matching, lessons, prices and a call-back form. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/tutor-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/tutor-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/tutor-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/tutor-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The matching board is built for its counts: twenty-three disc cells, one of them hidden as the place the chosen tutor's disc leaves from, two discs with initials, and four steps. The scroll motion times its changes for four steps and measures the hidden cell and the slot with the script, so change the counts only together with the motion rules.
- Each price card has a hidden back face with its own copy of the level name and ages. Change a level name or age in both the card and its back face.
- The photo row on the first screen is repeated once by the script to make the loop, and the copy is hidden from screen readers. Edit the eight photos in the markup, not the copy.
- The mark (two overlapping discs) and the dotted page ground are drawn in CSS from the colour variables, not images: recolour them through the variables in :root.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (page and card ground, focused fields, text on dark surfaces), `--color-2` #0a0a0c (text, the identity card, the dark second screen, primary buttons, the chosen tutor's disc), `--color-3` #f4f4f5 (trays that hold white cards, price cards, badges, pills and icon buttons), `--color-4` #52525b (secondary text, notes, captions and field labels on light grounds), `--color-5` #e4e4e7 (hairlines, borders, dotted rules and the grey tutor discs once they shrink), `--color-6` #2a2a2e (raised fills on the dark card: icon tiles, hovered menu links, the button's top edge, the student's disc), `--color-7` #a1a1aa (secondary text on dark surfaces, the second disc of the mark, tutor discs before they shrink), `--color-8` #22c55e (the status dot beside the places left, the only saturated colour), `--color-9` #fafafa (the bands between sections and the ground of form fields); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, social, email, phone, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a free call buttons in the menu panel and on the first screen: now #contact; owner's target: your booking page, or keep #contact once the form is connected.
- Easter revision clinics pill on the first screen: now #prices; owner's target: a page or section about your holiday clinics.
- Ask who is free this term link under the tutors: now #contact; owner's target: your availability page or keep #contact.
- Book a taster lesson button in the lessons section: now #contact; owner's target: your taster lesson booking page or keep #contact.
- Book a call buttons on the four price cards: now #contact; owner's target: your booking page, or keep #contact.
- Email us button in the questions section: now mailto:hello@tandem.example; owner's target: your real support address or a contact page.
- WhatsApp icon in the menu panel and WhatsApp link in the footer: now https://wa.me/441610000000; owner's target: your WhatsApp number in the same wa.me form, or remove both.
- Request a call form in the contact section: now posts to #contact and sends nothing; owner's target: the action of your form service or backend.
- The form in `#contact` (fields `name`, `email`, `phone`, `year`, `subject`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Tandem (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (20, Unsplash: navigation 1, opening 10, tutors 4, lessons 1, belief 1, voices 3): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Team: "Twenty-three tutors", most of them teachers, examiners or researchers, "none takes more than eight students" (tutors, matching legend and board label).
- Prices: from £44 per lesson (Primary & 11+), £52 (GCSE), £60 (A-level) and £72 per session (Admissions); "billed monthly", "no registration fee", "pause any month with a week's notice" (prices, faq, opening badges).
- Availability: "Spring term, 6 places left" and "Easter revision clinics are booking" (opening).
- Lesson format: weekly fifty-five-minute lessons, a twenty-minute first call, a shortlist of three, two free half-hour taster lessons, a rematch "within a week" (opening, matching, lessons, faq).
- Tutors named on the page: Daniel Achterberg, Inès Morel, Margaret Hale, Samir Haddad and Ngozi Okafor (Ms Okafor), with backgrounds such as "thirty-one years" teaching in Withington and marking GCSE papers; the portraits are stock photos of real people and their alt texts name them (opening, tutors, notes).
- Families and results: Theo (Year 11), Ruby, Graham Pike (Didsbury), Hannah Wells (Chorlton, "a 4 in the November mock to a 7"), Arjun Mehta (Year 13, Sale) (opening, voices, tutors).
- Sample note: Theo, Chemistry, Thursday 13 March at 17:00, sent at 18:02, with moles and a 2023 Paper 1 (notes).
- Coverage: home lessons in Manchester, Stockport and Trafford, online elsewhere; "about a third of our students start after the January mocks" (faq, opening).
- Safeguarding: "Every tutor holds an enhanced DBS check", two references and an interview (faq, footer).
- Response times: a coordinator "calls you back within one working day" and replies within one working day (faq, contact).
- Subjects and exam levels in the price badges: Maths, English, Verbal reasoning, Sciences, French, Spanish, Further Maths, Chemistry, Physics, English Literature, UCAT, Oxbridge interview (prices).
- Company and contacts: "Tandem Tutoring Ltd", the address 1 Example Street, Manchester M0 0AA, the phone 0161 000 0000, hello@tandem.example and the WhatsApp number are placeholders (footer, menu panel, opening).
- "© 2026 Tandem. Every tutor holds an enhanced DBS check." (footer).

## Known limits
- The contact form has no script in this build: submitting posts to #contact and shows no thank-you line. Connect it to a form service. The thank-you check, and the menu link that marks the section in view, work only in the GSAP build.
- Without the scroll motion (older browsers, reduced motion or JavaScript switched off) the page shows its finished layout: the second screen is a plain card, the matching board shows small dots and the joined pair, the price cards show only their front faces, the step labels in the matching section do not fill as you scroll and the photo row stands still.
- Without JavaScript the phone menu still opens with its button, but it does not close when you tap a link, and the bar does not hide on scroll.
- The four matching steps are each 44 per cent of the screen height tall on wide screens and 46 per cent on phones. On phones the board sticks at the top of the screen and the steps scroll beneath it, so the section runs to about two and a half screens.
- The Matangi font is loaded from Google Fonts. Host the font files yourself if you need a page with no outside requests.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Tandem left only in class names.
