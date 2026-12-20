# AGENTS.md: tennis club website template

One-page website for a members' tennis club with courts, coaching, leagues and a clubhouse. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/tennis-club-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/tennis-club-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/tennis-club-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/tennis-club-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Kiln Lane` is 9, `On red since 1962` is 17.
- The club name is set as display type in two places: the h1 in the opening ("Kiln" and "Lane" as two words, style="--len:9") and the footer mark (style="--len:9"). The number is the character count of the whole name including the space and sizes the type to fill its width; update it with a new name. The band line in the members section has its own style="--len:17" for "On red since 1962".
- The members section keeps exactly four cards: the CSS rules of scene:voices address cards one to three by position, each driven by the arrival of the next card. For more or fewer cards add or remove those rules too.
- The courts and clubhouse motion read measured sizes that the page script writes through data-8b-box attributes into custom properties (for example --ct-track-w, --clubhouse-m1-x). Keep those attributes on the same elements when you change the markup.
- The month cards are placed in three columns by their position (nth-of-type 3n+1, 3n+2, 3n+3), so six cards form two full rows; keep the number a multiple of three. All colours come from six custom properties in the tokens block; the red glow in the first screen and the brick-orange grounds use --color-3.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #0b0b0a (page ground; text on the orange screens, on the light cards and on the orange button), `--color-2` #f5f5f3 (text on the dark ground, the fill of the member cards and of the contact panel, focus ring on dark), `--color-3` #df6234 (the one accent: ground of the second opening screen and the members section, button fill, small labels, one dot, the glow over the first photo), `--color-4` #9d9d98 (secondary text: the paragraph beside the section headings, card lines, hours labels, footer text), `--color-5` #5a5a56 (labels, placeholders and small lines on the light cards and the contact panel), `--color-6` #1b1a18 (dark fill behind photos until they load and under the first photo panel); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a trial hit button in the top bar, the phone menu and the first screen: now #contact; owner's target: your booking page or court-booking app URL, or keep it on the contact form.
- Become a member button in the first screen: now #membership; owner's target: your online joining form URL if you take applications there, or keep it on the price list.
- Ask about joining button under the membership prices: now #contact; owner's target: your joining or waiting-list form URL, or keep it on the contact form.
- Contact form Send button: now the form has action="#contact" and sends nothing; owner's target: your form service endpoint (Formspree, Basin, your own) as the form action.
- Email and phone links in the contact panel: now a mailto and a tel link with placeholder contacts; owner's target: your real club email and phone number.
- The form in `#contact` (fields `name`, `email`, `interest`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Kiln Lane Tennis Club (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (20, Unsplash: opening 3, programmes 4, courts 5, coaches 3, voices 4, clubhouse 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding story and size: "fired bricks for ninety years", "the kilns went cold in 1962", "On red since 1962", "640 members from five years old to eighty-seven" (opening, members band, meta description).
- Courts: eight crushed-brick courts and two covered acrylic courts, one practice wall, court names The Chimney, Kiln Row, The Yard, The Drying Shed, "a grass bank that seats sixty" (opening, courts).
- Opening times: courts "Daily 7:00-22:00", coaching "Mon-Sat · 7:00-21:00", juniors "Sat 8:30-12:30 · Tue & Thu after school", league "Tue league from 18:30", social "Fri 18:00-22:00", floodlights until ten from September to March (programmes, courts, contact).
- Prices: Full adult £420, Off-peak £260, Junior £95, Family £890 a year, Winter £150 a season, "£15 off your first year" after a trial hit, "No joining fee in April" (membership, season, FAQ).
- Membership rules: six guest passes, off-peak hours "before 17:00" and "after 14:00", Winter "Booking fourteen days ahead", a waiting list for Full adult places "from May to July" (membership, FAQ).
- Booking rules: members book in the club app "up to seven days ahead, fourteen in winter", two walk-on courts free every evening on Kiln Row (FAQ).
- Calendar: top-dressing in March, opening day in April, a summer ladder that resets "on the longest day", club championships in July (nine days, five events), a floodlit league from September, covered play from November to February (season).
- Coaches: Tomasz Wierzbicki ("Former Polish junior champion"), Hana Okafor, Dev Malhotra, "four accredited coaches", the coaches' photos are stock photos (programmes, coaches).
- Members: Gordon Pryce (since 2014, "sixty-one", "Eleven years later"), Amara Lewis (since 2019, "six"), Joel Brennan (division one), Mei Tanaka (since 2023); the portraits are stock photos (voices).
- Clubhouse: bar hours Mon-Thu 17:00-22:30, Fri 16:00-23:00, Sat-Sun 10:00-22:00, kitchen until 21:00, a terrace facing the show court, shoes sold and lent in the clubhouse (clubhouse, FAQ).
- Trial hit: "an hour on court with a coach and a member, rackets and balls provided" and the reply promise "within a working day" (FAQ, contact, the form's thank-you line).
- Place, address and contacts: Leeds, "1 Example Street, Leeds LS1 0ZZ", the placeholder phone and email, "run by its members" (contact, footer, meta description).
- Footer: "© 2026 Kiln Lane Tennis Club": put in your legal name.

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout without it; the court cards then scroll sideways by hand.
- The contact form only checks its fields natively: Send posts back to the page itself (action="#contact") and nothing reaches you; the thank-you line (the data-sent text) is wired up only in index.gsap.html. In index.html connect the form to your own endpoint.
- The phone menu is a native popover and the FAQ uses details elements, so both open without JavaScript; without it a tapped menu link scrolls the page behind the full-screen menu, which stays open until its close button is pressed. The nav hide on scroll needs the page script and keeps running with reduced motion; the smooth wheel scrolling and the bar's blurred dark ground need the scroll motion, so with reduced motion or in older browsers the bar stays transparent.
- The programme rows are tall on purpose (about one and a quarter screens each) so the blurred grounds can hold; on a short phone screen the section is a long scroll.
- The outline word behind the court cards is decorative and low in contrast; the fonts and photos load from external servers (Google Fonts, Unsplash), so replace the photos with your own before launch.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Kiln Lane Tennis Club left only in class names.
