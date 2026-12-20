# AGENTS.md: coworking space website template

One-page website for a coworking space or shared office building, for the freelancers, small teams and visitors who book desks, rooms and studios. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/coworking-space-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/coworking-space-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/coworking-space-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/coworking-space-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `rooms` is 5, `questions` is 9, `mezzo` is 5.
- The wordmark in the first screen, the heading words "rooms" and "questions" and the footer wordmark carry style="--len:N", the number of characters their size is computed from; update N whenever the text changes (the first screen counts the trademark sign too).
- The five floors, four plans and four members are counted by CSS: the floors' weight and meter rules are written per row (first to fifth), the plan stair uses nth-child margins (and each plan's --membership-n on phones) and the member pile uses each card's --members-n for its sticky top. Add or remove items only together with these rules. Each floor's resting weight is its inline --vol.
- The first screen reads its own measurements through the data-8b-box attributes (the strip and the stage), and the rooms track through data-8b-box="rooms-track@section": keep them. The photo strip is eight panels, each with its own --opening-i number.
- The leaf shape (two opposite corners rounded) and the orange accent come from the :root variables --radius-1, --radius-2 and --color-6; the meters and pills are CSS, so recolour them through the variables.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (page ground, and text on the ink panels), `--color-2` #1d1e22 (text, the ink second screen, the visit panel, the studio plan card and the wipe that crosses a button when the pointer rests on it), `--color-3` #5a6271 (secondary text, captions and the thin giant headings), `--color-4` #eef0f6 (the nav bar, plan and member cards, feature chips and the footer band), `--color-5` #d3d9e4 (hairlines between floors, events and questions, badge outlines and the empty part of the floor meters), `--color-6` #ff5c39 (the one accent: main buttons, the filled part of the floor meters and the sweep on the white buttons of the form and the studio plan), `--color-7` #a9b1bf (secondary text on the ink grounds: the four facts, the visit lead and detail labels, the studio plan's small print); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, map, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a day button in the nav and Book a day pass button on the first screen: now #visit; owner's target: your online booking or day pass page, or keep #visit once the form is connected.
- Plan buttons in membership (Book a day, Buy ten days, Reserve a desk, Ask about studios): now #visit; owner's target: a checkout or enquiry page for each plan, or keep #visit once the form is connected.
- Get directions link under the address in around: now a Google Maps search for Ancoats, Manchester; owner's target: the map link of your own address.
- Book my free day button in the visit form and the arrow button in the footer newsletter form: now forms with action # that send nothing; in index.html no script shows the thank-you lines (index.gsap.html does); owner's target: your form handler or booking and newsletter service, then show its thank-you message.
- The form in `#visit` (fields `name`, `email`, `day`, `work`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The form in `#footer` (fields `letter`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Mezzo (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (29, Unsplash: opening 8, rooms 6, floors 5, keys 1, members 4, programme 1, around 4): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Prices: day pass £18 a day, ten days £150 to use in three months, resident desk £260 a month, studio from £780 a month, meeting rooms from £25 an hour, guests £5 at events (opening, rooms, membership, programme, tax clinic badge).
- Size and capacity: four floors of an old cotton mill, a hundred and forty people from about thirty trades, twenty-two seats at the long table, forty desks on the quiet floor, nine phone booths, four meeting rooms for four to twelve people, studios for two to six, forty covered bike racks (opening, rooms, floors, keys, members, faq).
- Opening hours: every day 07:00 to 23:00, closed 25 December, a key for residents and studios at any hour, library rules on the quiet floor from nine to six (opening, floors, faq, visit, navigation).
- Address and getting there: the placeholder 1 Example Street, Ancoats, Manchester M4 0ZZ, six minutes' walk from Piccadilly and two from the canal, a step-free entrance on Example Street, a lift to every floor and accessible toilets on the ground and second floors (around, visit, footer, faq); the phone 0161 000 0000 and hello@mezzo.example are placeholders too.
- Members named on the page: Nadia Haddad (type designer, since 2023), Omar Ruiz (app studio), Lena Kowalczyk (translator) and Sam Adeyemi (architect, since 2022) with their quotes and photo alt texts (members).
- Events: the five November dates and times, titles and entry rules, including an accountant from the second floor and the terrace closing for winter on 27 November (programme).
- Inclusions and rules: fast Wi-Fi, coffee, showers and towels, lockers, printing, Thursday lunch talks, dogs on Fridays (one per floor, never on the quiet floor), the roof terrace from April to November (keys, floors, faq).
- Offers: "Your first day is on us" with photo ID and a show-round at nine, a guest once a month on ten days, four and eight hours of meeting rooms with a resident desk and a studio (visit, faq, membership).
- Events hire: the ground floor seats sixty after 6pm, the roof forty in season, members pay what it costs to open up (faq).
- Neighbourhood: the canal towpath, Cutting Room Square, Piccadilly and the Northern Quarter with their walking times (around).
- Company and brand: "Mezzo Coworking Ltd" and "© 2026" in the footer, "The Mezzo letter, once a month" and the line about the first Monday (footer).

## Known limits
- Without scroll-driven animation support (older browsers), with reduced motion or with JavaScript off, the page shows its finished layout without the scroll motion: the rooms become a grid, the plans stand as a finished stair, the member cards pile straight, the clips are open. The menu button, the FAQ and the CSS hovers still work (the nav's hide on scroll also keeps running with reduced motion); without JavaScript the nav never hides and the menu overlay stays open after a link is tapped until Close is pressed.
- The visit form and the footer letter form send nothing and show no thank-you line in index.html: that part is only in index.gsap.html. Connect a form service before publishing.
- The giant thin headings (weight 200) are decorative and set in the secondary grey; they lose clarity on small screens, so keep them to one short word.
- The members cards pile on sticky tops; on very short screens the stack can cover the text of the card below until it is scrolled into place.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Mezzo left only in class names.
