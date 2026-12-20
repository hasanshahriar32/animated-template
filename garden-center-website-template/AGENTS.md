# AGENTS.md: garden center website template

One-page website for a garden centre and plant nursery with departments, seasonal benches, a plant clinic, workshops, a café and delivery. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/garden-center-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/garden-center-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/garden-center-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/garden-center-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The four seasons are written into the scroll sequence: the season names, the four benches and the three background colour changes (mint, summer tint, white, frost) are tied together by timelines, so keep four seasons. The ground colours come from the tokens --color-5, --color-9, --color-7 and --color-8.
- The eight panes of the opening are planted two at a time by rules written for each pane position (nth-of-type) and for the pane classes photo, mint, lime and white. Keep eight panes in that order; to change what a pane holds, edit its content and keep its class.
- The growing steps rely on a CSS grid of four columns and on nth-child rules that set each frame's height (--k of 0.36, 0.55, 0.77 and 1 times the bench height). The delivery tiers rely on a grid of three, and the middle tier is the one the green field contracts onto. A different count needs those rules rewritten.
- Boxes the scroll motion reads are measured by the script (data-8b-box on the header frame, the announcement bar and the nav row, which give --head-h, --bar-h and --nav-h, and on the hero stage, the workshops panel, the delivery row and chosen tier, and the hours card). Keep those attributes on the same elements. The hero photo frame, the glass lattice, the logo mark and the rings are CSS or inline SVG: recolour them through the colour variables.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #f2f5f1 (the page ground and the navigation bar, a cool near-white), `--color-2` #13201b (text, fine rules and field borders on the light grounds, the darkest colour), `--color-3` #163c35 (deep glasshouse green: announcement bar, full-screen menu, workshops panel, café overlay, chosen delivery tier, footer, dark buttons, logo mark and step numbers), `--color-4` #d6f26b (lime: highlighter marks behind words, primary buttons, the club panel, date badges, prices on dark panels, footer headings and the link sweep on hover), `--color-5` #dbece4 (mint: the clinic panel, the question form, the mint department panes, tick circles and the spring ground of the seasons section), `--color-6` #4a5852 (secondary text: leads, captions, meta lines and hours), `--color-7` #ffffff (white cards for tiers, hours and directions, badges, form fields, the white pane and text on deep green), `--color-8` #e1e8ea (frost: the winter ground of the seasons section and the ground behind the winter photo), `--color-9` #eef7cd (summer tint: the summer ground of the seasons section and the ground behind the summer photo); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, phone, email, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Plan a visit buttons in the navigation and the first screen, the "See what's on" link in the announcement bar, and the second hero button "What's in season": now #visit (the visit block) or #seasons (the seasons block); owner's target: keep them as anchors, or point the visit buttons at a page with directions or event tickets.
- Book a clinic slot button in the plant clinic section: now #visit; owner's target: your clinic booking page or a phone link; the section also says no booking is needed, so change that line if you do take slots.
- Ask about a workshop button in the workshops section: now #visit; owner's target: your workshop booking or ticket page.
- Café opening times button in the café section: now #visit; owner's target: keep it on the opening hours card, or link a café menu PDF.
- Book kerbside, Book carried in and Book planted buttons in the delivery section: now #visit (all three); owner's target: your delivery booking form or one URL per tier.
- Call the shop button in the Getting here card, and the phone links in the card and the footer: now tel:+441632000000 after the replacements; owner's target: your shop phone number in tel: form.
- The Growers' Club form (Join free) and the Ask a grower form (Send question): now action "#" with method post: nothing is sent. In the GSAP page a script checks the fields and shows a thank-you line; in index.html the form posts to the same page address; owner's target: your form service URL or your newsletter provider's form action.
- The Getting here card: now address and phone as text; there is no map link or embedded map; owner's target: add a map link to your shop if you want one.
- The form in `#club` (fields `email`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The form in `#visit` (fields `name`, `email`, `topic`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Larchmoor Garden Centre (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (22, Unsplash: opening 5, grown 4, seasons 4, clinic 1, workshops 6, cafe 1, visit 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Size and range: "1,400 plants on the benches", "Two thirds of what's on our benches starts life in the four polytunnels", "Eight Houses Under One Glass Roof" (opening, grown, meta description).
- Claims: "Peat-free since 2016" (hero label), peat-free compost mixed on site, "Every department is run by someone who grows what they sell" (opening, grown).
- Opening hours: 9 till 6 every day on the hero label, Monday to Saturday 9:00 to 18:00, Sunday and bank holidays 10:00 to 16:00, café 10:00 to 16:30 daily, "Late opening Thursdays until 8" (hero, visit, footer, seasons). The hero label ("9 till 6, open every day") and the menu note ("open daily from 9") disagree with the Sunday hours in the hours card and the footer: reconcile them.
- Growing timeline: Week 1, 4, 9 and 14, heated benches at nineteen degrees, a nine-centimetre pot (grown).
- Events and dates: Spring Plant Fair on Saturday 17 April (announcement bar, seasons), Pumpkin weekend 24 and 25 October, wreath workshops every December weekend (seasons).
- Plant clinic: Saturdays ten till one, free, two growers, "about five minutes", "No booking needed" (hero label, clinic).
- Workshops: six titles, dates, durations, prices (£58, £28, £42, £35, £48, £8 a child), places left, ages 5 to 11 (workshops).
- Café: "served among the ferns from ten every morning", dogs on the terrace, soup £6.50, frittata £8.90, cake £3.80 (cafe).
- Delivery: within fifteen miles, six days a week, Kerbside £12, Carried in £28, Planted £65, twenty pots or bags, three trees or fifteen shrubs, next-day slots Monday to Saturday (delivery).
- Reviews and people: "Rated 4.9 out of 5 from 1,180 reviews" and the three named customers Hannah Okafor (regular since 2014), Marcus Bell (first visit in 2023), Priya and Tom Ashworth (hedge planted in 2021) (reviews).
- Club perks: ten per cent off on the first weekend of every month, a free bag of compost on joining, first tickets, an autumn members' evening (club) and the thank-you line "Your compost voucher is on its way".
- Place and access: 120 free parking spaces, the 38 bus stopping at the gate, ten minutes from the ring road, step-free paths, dogs welcome on leads, "a grower replies within one working day" (hero, visit).
- Contacts and company: Old Mill Lane, Larchmoor LM4 0ZZ, 01632 000 000, hello@larchmoor.example and "© 2026 Larchmoor Garden Centre Ltd" (visit, footer, menu): put in your own.

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout without the scroll motion; the lime markers then show filled, the delivery field stays hidden and every pane, photo and caption rests in place.
- The two forms (Growers' Club and Ask a grower) post to # and send nothing. The thank-you and error lines (data-done and data-error) appear only in index.gsap.html; index.html has no form script: the browser checks the required fields, then a submit posts to the page's own address and shows no message until you connect a form service.
- The header hiding on scroll needs JavaScript and keeps running with reduced motion; without JavaScript the header stays fixed. The announcement bar sliding away and the smooth wheel scrolling need JavaScript and the scroll motion conditions, so they stop with reduced motion and in older browsers too. The menu is a native popover: it opens and its close button works without JavaScript, but tapping a link in it closes it only with JavaScript.
- The workshop dates, events and places are demo text and several fall in the past; the hero label ("9 till 6, open every day") and the Sunday hours differ.
- The seasons and workshops sections hold sticky columns and the growing steps hold a 190svh pin only on large screens (900 px and wider, 680 px high for the pin); on short screens the pin is dropped and the steps scroll normally.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Larchmoor Garden Centre left only in class names.
