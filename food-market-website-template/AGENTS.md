# AGENTS.md: food market website template

One-page website for a street food night market, food hall or weekend food festival, with stalls, zones, entry and tokens, house rules and a trader application. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/food-market-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/food-market-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/food-market-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/food-market-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `One long` is 8, `table` is 5, `hello@moonbite.example` is 22.
- The page loads no JavaScript library. Motion is CSS scroll-driven animations in the style block data-8b-part="motion" and one block per animated section, data-8b-part="scene:<id>", each applied only when the browser supports them, scripting is on and reduced motion is off. The single script data-8b-part="8b" at the end of the body does the smooth wheel, the bar that hides on scroll, the word splitting, the quote copies and the measurements; keep it with the motion blocks.
- Several things size from style="--len:N", the number of characters: the three rows of slabs in the first screen (39, 37 and 36), the heading lines "One long" (8) and "table" (5), and the footer email (22 for hello@moonbite.example). Update the number when you change the text.
- Some animated sections depend on counts. The zones runway height is written for four corners (a CSS calc with 3 steps) and the index lists the same four names: add or remove a corner and change both. The slab rows, the lineup card timing, the zones panels, chips and index and the code patch dealing read --i and --n, which the CSS sets on the children of every data-8b-items element (sibling-index() and sibling-count()); the page script sets them only on the words it splits. The page script also reads data-8b-box on the lineup track and on the code board and patches, and data-8b-copies on the quote track.
- Colours are variables on :root (--color-1 forest green, --color-2 lime cream, --color-3 vermilion). The slabs, stickers, tickets and the wave are drawn with CSS and SVG from these variables, so recolour through them. Photos come from stock URLs and the SVG wave and ribbon paths are inline.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #00241a (the night ground and dark text: the first screen, table, tickets, quotes, questions and footer grounds, the zone cards and the form panel), `--color-2` #f2f4e1 (the pale lime cream: light section grounds, ticket cards and text on the night ground), `--color-3` #ee5d36 (the one loud accent: slabs, the second screen, stickers, stall cards, bands, ticket stubs, chips and prices); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Plan your visit button and See this weekend's stalls link on the first screen, Meet the stalls button on the second screen, Get directions button on the Walk in ticket: now anchors (#visit, #lineup, #lineup, #visit); owner's target: keep the anchors, or point the visit buttons to your map or directions page.
- Buy a card button on the Taster card ticket in the tickets section: now a mailto link to the market address with the subject "Taster card"; owner's target: your ticket shop or checkout page for taster cards.
- Hold a bench button on the Group bench ticket in the tickets section: now a mailto link to the market address with the subject "Group bench"; owner's target: your booking page for group benches or keep the mailto.
- Apply for a pitch link under the two stories of stalls: now #trade, the trader form in the visit section; owner's target: keep #trade, or your own trader application page.
- Send application button in the trader form in the visit section: now nothing: the form has no action address; in index.gsap.html a script shows a thank-you line, in index.html the form only checks the fields and reloads the page; owner's target: the endpoint of your form service, or a mailto, and a script for the thank-you line.
- Instagram and TikTok patches and the Newsletter patch in the footer: now the home pages of Instagram and TikTok, and a mailto link to the market address with the subject "Newsletter"; owner's target: the market's own profiles and the sign-up page of your mailing list.
- The form in `#visit` (fields `name`, `email`, `kind`, `dish`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Moonbite Night Market (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (20, Unsplash: opening 2, lineup 6, table 5, zones 4, graduates 2, visit 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Market: a weekend street food night market on Lot 9 under the Arches Road viaduct, "forty stalls", "twelve cuisines", "since 2019", "two hundred seats", about half the stalls with a vegan dish (title, meta description, opening, lineup, table, faq).
- Hours: Friday and Saturday 5pm to midnight, Sunday 4pm to 10pm; last orders 11:30 (Sundays 9:30); children until 9pm; entry always free (opening slabs, code, faq, visit).
- Stalls: Ember & Bone, Noodle Hands, Luz Taquería, Steam Room, Bao Down and Churro Riot with their dishes, "From £N" prices and zones (lineup).
- Zones: Fire Row (twelve grills), Noodle Alley (covered), Sweet Corner, The Arches (two bars, a DJ on Saturdays) with their chips (zones).
- Prices and tickets: Taster card £20 (five tokens, one soft drink, Friday to Sunday), Group bench £15 (eight seats for two hours, deposit back as bar credit, Fridays and Sundays only), 10p off with your own box (passes, code).
- Stories: Mama Wu's (Wu Lian, stall 2019, dumpling house 2023, forty seats on Canal Street) and Smoke Signal (Dele, stall 2021, smokehouse 2025 on Mill Lane); the photos are stock images of other people (graduates).
- Quotes: six overheard lines with places and days; they are invented, so the owner must replace them with real ones (voices).
- Trading: new traders get a Thursday trial and a pitch for a month, a quarter of the lot changes every month, and applications are read on Monday and answered within a week (faq, visit).
- Transport and access: trains to Arches Road station, buses 12, 40 and 86, bike racks, step-free access, accessible toilets, a quiet bench under arch 3, no parking (visit, code).
- Policies: card only with no cash, dogs on leads, an allergen sheet at every counter, green circle for vegan dishes, closing only for high winds with a notice by 3pm (code, faq).
- Contact: the market email is a placeholder; the Instagram and TikTok links point to the sites' home pages (footer, passes).
- Copyright line "© 2026 Moonbite Night Market. Lot 9 is a car park the rest of the week." (footer).

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. In older browsers, with reduced motion or with JavaScript off the page shows the finished layout: the lineup is a grid, the zones a list, the code stickers a grid, the quotes a grid, and the opening intro, its loops and the smooth wheel scrolling stop. CSS hover effects and transitions keep running, and so does the bar that hides on scroll, except with JavaScript off.
- Without JavaScript the bar does not hide on scroll and a click on a menu link does not close the full-screen menu (its close button does). The menu (a native popover) opens and the FAQ (details elements) works without JavaScript.
- The trader form has no action address. In index.html it checks the fields and reloads the page; the thank-you and error lines work only in index.gsap.html. Connect a form service before publishing.
- The lineup and the zones are sticky stages one screen tall (the lineup holds for 1.15 times the track's overflow, the zones for 2.4 screens); on a short screen, such as a phone held sideways, a card or a zone panel can be cut off, since the zones panels clip what does not fit.
- Dark text on the vermilion accent is fine, but pale lime text on vermilion is meant for 24 px and up only; keep small text on the accent in the dark green.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Moonbite Night Market left only in class names.
