# AGENTS.md: hearing aid website template

One-page website for an independent hearing centre that offers free hearing tests and sells hearing aids. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.11 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/hearing-aid-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/hearing-aid-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/hearing-aid-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/hearing-aid-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The statement in the opening is split by hand into spans: each quiet consonant is a span with an inline --i in reading order, and --n on the statement holds the count (42). If you change the sentence, renumber the spans and set --n to match.
- The line of sounds in moments is measured by the script: each word carries a data-8b-box value (mo-1 to mo-7, plus mo-last), and the CSS has one rule for each of the seven photos and seven words. Keep seven words and seven photos, or add and remove the matching rules.
- The test section pairs four steps with four photos by position: the scene reads the second, third and fourth step and photo. Keep four of each in the same order.
- The headings and names that use effect tune carry inline --tune-color-1-to, --tune-color-2-to and --tune-color-3-to values (the red, green and blue of the final text colour). Update them if you change --color-2 or --color-6. The rings, the compare column and the navy tick are CSS and SVG: recolour them through the colour variables in :root.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (page ground, cards, the first-screen button, the thin spreading rings and text on the dark grounds), `--color-2` #0b0c0f (ink, the veil over the first photo, and the dark grounds of the quotes, the contact section, the footer and the phone menu), `--color-3` #f1f2f1 (grey grounds of the test, comparison and questions sections, the hearing aid rows and the photo frames), `--color-4` #1f2a44 (navy: the main buttons, the centre's comparison column, the selected price switch, the review stars and initials), `--color-5` #7791a5 (steel for quiet marks: the sounds not yet heard, quotes not yet lit, patient names, rules, field borders, the chain's crosses and the starting colour of rising headings), `--color-6` #4f5560 (secondary text on light grounds: lead lines, step timings, field labels and the chain's column); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a test, Book a free test and Request a test buttons in the nav, the phone menu, the first screen, the note under the statement and the form: now #contact; owner's target: your online booking page, or keep #contact once the form is connected.
- Try Everyday, Try Active and Try Premium for sixty days links in the hearing aid levels: now #contact; owner's target: your booking page for a home trial, or keep #contact.
- Call back form in the contact section: now action="#contact" with method post: nothing is stored or delivered, and a valid submit posts back to the page's own address; owner's target: your form service or backend address; in the GSAP page, also keep or replace the thank-you line in the form's data-sent attribute.
- The form in `#contact` (fields `name`, `phone`, `time`, `note`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Earshot (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (22, Unsplash: opening 2, moments 7, test 4, clarity 1, aids 3, team 4, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Prices: pair and one-ear prices of £1,190 and £650 (Everyday), £1,890 and £1,020 (Active), £2,690 and £1,420 (Premium), and ear wax microsuction at £60 for both ears (aids, faq).
- Free test and trial terms: a free hour, 60 days to try at home with a full refund, four years of aftercare, loss and damage cover for the first year, a charger or a year of batteries (opening, aids, compare, faq).
- Test timings: 15, 10, 25 and 10 minutes for the four steps (test); "most people wait about ten years" (opening).
- Comparison claims against chains: twenty minutes against an hour, thirty days against sixty, one house brand, rare real-ear measurement, charged per visit (compare).
- Staff: Isla Mackenzie (twenty years in NHS audiology), Ruth Okafor (Saturday clinic), Tomas Reid (fiddle in a ceilidh band), Ewan Gallagher (home visits); the portraits are stock photos of real people (team).
- Registration and ownership: "Four clinicians, all registered with the Health and Care Professions Council", "Owned by the audiologists who work in it", and "Earshot Hearing Ltd, registered in Scotland" (team, footer).
- Patient reviews: Moira Ross (Leith, fitted in March) on the first screen and six quotes from Alasdair, Priya, George, Fiona, Callum and Margaret with ages and districts; "we print every one of them on the wall of the waiting room" (opening, voices).
- Location: Stockbridge, Edinburgh, the address 1 Example Street, Stockbridge, Edinburgh EH0 0AA, "Five minutes from the 24 and 29 buses", and home visits across Edinburgh and the Lothians and in care homes at no extra charge (page title, meta description, contact, footer, faq).
- Hours: Monday to Friday 9.00 to 17.30 and Saturday 9.00 to 13.00 (contact).
- Contact: 0131 000 0000 and hello@earshot.example are placeholders (nav, faq, contact, footer).
- Service promises: "We will ring you within one working day" (form thank-you line), no GP referral needed, a letter to the GP the same week if something needs medical attention, wax cleared the same day, "the person who answers is an audiologist" (faq, test, contact).
- Product claims: every major make fitted, none owned by the centre, real-ear measurement at every fitting, rechargeable Active level with an app, Premium calls streamed to both ears (aids, faq, compare).

## Known limits
- The scroll motion needs Chrome or Edge 138, Safari 26.2 or Firefox 159 or later with motion allowed and JavaScript on. Otherwise the page shows its finished layout: the sounds as a paragraph above a photo grid, the test photos in a plain grid, the hero as a normal photo.
- The call-back form has no sending code in index.html and no thank-you line; it checks the required fields and posts back to the page's own address, which a static host may answer with an error. The thank-you line works only in index.gsap.html. Connect the form to your own service before launch.
- The top bar turns white only through the scroll motion. With reduced motion, without JavaScript or in an older browser it keeps its first-screen look, light text over a dark fade, all the way down, so over the white sections its links are hard to read.
- Without JavaScript the bar does not hide on scroll, the smooth wheel scrolling is off and tapping a link in the phone menu leaves the menu open (its close button still works); the FAQ, the price switch and the hover effects keep working.
- The pinned line of sounds holds the screen for about 2.6 screen heights (2.2 on phones) and the clarity photo for about 1.3, which is long on a phone in landscape.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Earshot left only in class names.
