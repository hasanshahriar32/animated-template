# AGENTS.md: hi-fi store website template

One-page website for an independent hi-fi and turntable shop with home setup, a listening room, a repair bench and a used-gear shelf. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.11 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/hi-fi-store-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/hi-fi-store-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/hi-fi-store-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/hi-fi-store-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Spindle.` is 8.
- The footer wordmark has style="--len:8", the number of characters in "Spindle" plus the dot; the CSS divides the font size by it. Update it when the name changes length.
- Several rules count the items by position: the shelf has exactly five categories (the product photo animations are written per nth-of-type, and the fourth photo has its own brightness class), the setup has four step cards with their own start offsets in inline custom properties and their own rotations per nth-of-type in the setup animation CSS, and the evenings track has two photos that drift (the first two figure elements). Add or remove items only with matching CSS changes.
- The page measures itself with data-8b-box attributes on the evenings head and track and on the second spin list; the 8b script writes the lengths the scenes use (the pinned travel of the evenings track, the distance the two photo strips part). Keep those attributes, and keep the wrap-room wrapper in the evenings section.
- The loudspeakers and the white panels are cut out with mix-blend-mode multiply: use product photos shot on a plain white background for the shelf and the first screen. The panel shape with its step and notch is drawn by CSS variables (--panel-*) and recoloured through the colour variables in :root.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #dfe2e6 (page ground, the header bar's fill once scrolled, the menu sheet, form fields and small cards set on white panels), `--color-2` #ffffff (panels, cards, pills, question rows, bench rows, and text on the dark band), `--color-3` #121316 (text, round icon buttons, button discs, the chosen time chip, grade tags and the cards of the dark band), `--color-4` #565b62 (secondary text, captions, footer column heads, answers, and quotes the panel has not reached yet), `--color-5` #d42e22 (the one accent: logo mark, round arrow button, setup marker, stars, bullet and date dots, trial icons, link hover), `--color-6` #c9cdd3 (quiet fills and rules: shelf dots, used-gear rules, the footer rule, photo strip backgrounds, time chip hover), `--color-7` #17181b (ground of the First Thursdays evenings band), `--color-8` #a3a9b1 (secondary text on the dark evenings band); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a listen button in the top bar and the round red arrow button on the first screen: now #room, the booking form on the page; owner's target: your online booking page, or keep #room once the form is connected.
- Contact link in the top bar, Ask about a system, Book a home setup, Value my gear and the Save a seat links in the evenings: now #contact; owner's target: your enquiry page, a contact form or your event booking page.
- Call the shop buttons (round icon in the top bar, button in the contact card) and the phone link in the footer: now tel: link to the placeholder number; owner's target: your shop phone number in tel: form.
- Email links in the contact card and the footer: now mailto: link to the placeholder address; owner's target: your shop email address.
- Bench-built amp card on the first screen: now #shelf; owner's target: the product or category page you want to feature.
- Booking form in the listening room (Book the hour): now action="#" with method post: it sends nothing; owner's target: your form endpoint or booking service.
- The form in `#room` (fields `day`, `system`, `time`, `name`, `email`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Spindle (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (20, Unsplash: opening 7, shelf 5, reviews 3, setup 1, room 1, evenings 2, bench 1, secondspin 1, trial 1, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding year: "since 2011" (footer).
- Shop details: the address "1 Example Street, Leeds LS0 0AA", the phone 0113 000 0000, the email hello@spindle.example and the company line "Spindle Hi-Fi Ltd, Leeds" are placeholders (contact, footer, title and meta description name Leeds).
- Opening hours: Tuesday to Saturday 10:00 to 18:00, First Thursdays until 21:30 (contact).
- Prices: category prices From £320, £540, £450, £180 and £140 (shelf); bench prices £45, £35, £120, from £150, from £90 and collection within Leeds for £15 (bench); used gear £420, £260, £380 and £190 (second spin).
- Service area and terms: setup included within twenty miles of Leeds, travel charged at cost beyond that (shelf, faq); prices include VAT (footer).
- Guarantees: thirty days to live with a system, collection, a full refund or credit (trial, faq); a year's warranty on used gear (second spin, faq); bench turnaround of five working days (bench).
- Reviews: "Rated 4.9 by 1,800 listeners" and the three named quotes with districts: Hannah R. in Headingley, Martin O. in Otley, Priya S. in Chapel Allerton (opening, reviews).
- Listening room: two systems (Valve system, Horn towers, Headphone bar are the form options), free, sixty minutes, up to three people, time slots 11:00, 13:00, 15:00, 17:00 and a minimum booking date of 2026-12-03 (room).
- First Thursdays: free, twenty seats, tea at the interval, and the four dates and albums: Thu 6 Nov Kind of Blue (1959), Thu 4 Dec Blue Lines (1991), Thu 8 Jan Hounds of Love (1985), Thu 5 Feb Rumours (1977) (evenings). The first two dates are already past in December 2026.
- Stock claims: "Fewer brands than most shops", "Played every Saturday in our listening room", the Horn towers and Bench-built amp products (opening, shelf).
- Used items with year and specification: a 1979 amplifier at 2 × 45 W with new relays, a 1984 deck, a walnut standmount pair, a retubed valve headphone amp (second spin).
- Photos: the portraits and the listening man are stock photos of real people; their alt texts and the review names must be replaced together (opening, reviews).

## Known limits
- The booking form in the listening room sends nothing: it has no endpoint, and the thank-you line ("Thank you. We'll email to confirm...") shows only in index.gsap.html, where a script reveals it. In index.html connect the form to your own service.
- Without JavaScript the top bar does not hide on scroll, the wheel does not glide and the footer wordmark and photos appear without their entry effect. The menu button still opens and closes the sheet (a native popover) and the questions still open (native details elements), but a link tapped in the sheet no longer closes it: the visitor closes it with the close button.
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later; older browsers, reduced motion and switched-off JavaScript show the finished layout. The pinned shelf, the first screen and the evenings track then become plain stacked blocks, and the CSS hover and focus effects still run. The top bar's grey fill on scroll needs the scroll motion; the bar still hides on scroll with reduced motion.
- The first screen is built on absolute positions inside a screen-high stage: on short or very narrow screens the heading, review block and model card can come close to the loudspeakers, so check it at 375 px and at low window heights after changing the text.
- The old demo dates in First Thursdays (6 Nov, 4 Dec) and, in index.html, the minimum date 2026-12-03 in the form are fixed values that must be updated by hand (index.gsap.html sets the minimum date to today with a script).

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Spindle left only in class names.
