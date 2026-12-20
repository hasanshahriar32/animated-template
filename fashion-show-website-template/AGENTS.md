# AGENTS.md: fashion show website template

One-page website for a fashion week or runway event that sells passes to the public. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/fashion-show-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/fashion-show-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/fashion-show-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/fashion-show-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The runway scene is written for five shows: its ranges are set per show (the first to the fifth list item) and the track's height comes from --runway-steps. Adding or removing a show means adding or removing its ranges and updating that number.
- The street grid has six tiles placed by named grid areas (a to f) and each tile carries its own inline --street-figure-street-tile-translate-from custom properties for the edge it slides in from; the centre photo's clip is computed from the same grid. Keep six tiles or rewrite the areas and the clip together.
- The manifesto rules are plain text split into letters by the 8b script (data-8b-split="chars"); each rule takes an equal share of the track (its height stays fixed), so rules can be added or removed. The graduate stair reads two measured positions through data-8b-box, one on the list and one on the second card; keep those attributes.
- The orb mark, the lip arcs and the pass bullets are CSS shapes, not images: recolour them through --color-8 and --color-9 and the other colour variables in the tokens block.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (page ground, first sheet, pass cards, contact card, text on black grounds), `--color-2` #0b0b0c (text, buttons, and the black grounds of the wall, rules, street, graduates, contact and footer), `--color-3` #f0f0f1 (grey grounds of the shows and passes sections, the menu button fill, photo placeholders), `--color-4` #66666b (small notes such as the pass lines, and the form and contact labels on light grounds), `--color-5` #1a1a1c (dark graduate cards, street tiles, footer rule), `--color-6` #a4a4a9 (secondary text on black grounds, such as the rules heading and the wall paragraph), `--color-7` #d4d4d8 (hairlines, field borders, and venue names at rest while the scroll motion runs), `--color-8` #5b3cff (the violet half of the turning orb mark and the keyboard focus ring on light grounds), `--color-9` #ff6a3d (the orange half of the orb mark and the Free entry badge); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, email, phone, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Get a pass buttons in the navigation, the opening and the footer, and the Book Friday button in the graduate section: now #passes; owner's target: your ticket shop or booking page URL, or keep them on the passes section.
- Buy a day pass, Buy a week pass and Buy a student pass buttons in the passes section: now #contact; owner's target: the checkout or ticket page URL of each pass.
- Send us your look link in the street section: now #contact; owner's target: an upload form, an Instagram tag or a mailto link.
- The contact form and the programme letter form in the footer: now nothing: both forms post to #; owner's target: your form handler or newsletter service URL (the thank-you lines work only in index.gsap.html).
- Instagram, TikTok and YouTube links in the footer: now the home pages of the three networks; owner's target: your own profile URLs.
- The form in `#contact` (fields `name`, `email`, `topic`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The form in `#footer` (fields `email`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Kade Week (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (35, Unsplash: opening 13, runway 5, venues 5, street 7, debuts 4, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Event dates and place: "8-14 March 2027 · Rotterdam" (opening, title, programme), seven days from Mon 8 to Sun 14 (programme).
- Size: "Forty-one shows over seven days" and "all forty-one shows" (opening, week pass), "a foundation of twelve Rotterdam ateliers" (manifesto).
- Prices: Day pass €28, Week pass €120, Student pass €12 with a student card (passes); the sale starts "on 2 February at noon" (passes).
- Ballot and access rules: half of every front row public, drawn "two days before" each show, one entry per day pass and one a day for a week pass, seat number by email (passes, FAQ).
- Shows and designers: Halyard, Noor Vos, Studio Eb, Oudehaven and Lyra Mensah with dates, times and venues (shows, programme); "Free entry" for the closing show on Crane Quay.
- Venues and capacities: Silo Hall 900 seats, The Ropewalk 400 seats, Pier 4 Cold Store 600 standing, Under the Bridge 300 seats, Crane Quay open air; the districts of Rotterdam (venues).
- Transport promises: a free water taxi between the five piers "every twenty minutes from noon" (to midnight in the FAQ), ten minutes on foot between Silo Hall and the Ropewalk (venues, FAQ).
- Graduates: Ines Okafor, Tomas Riedel, Mei-Lin Arts and Sanne de Wit, their fields and two invented schools, "twelve looks, ten minutes" each (debuts).
- Programme details: a talk on dead-stock fabric with the city's textile bank, fittings day, portfolio reviews, a Sunday sample sale at 11:00, a night market on the quay (programme, passes).
- Press and access: accreditation "closes on 22 February", step-free routes and accessible toilets at all five venues (FAQ).
- Service promise: "answered within two working days" (contact, thank-you line); the programme letter "one email a month until March, then one a day" (footer).
- Contact and legal: "Example Street 1, Rotterdam", "0000 AA Rotterdam", hello@kade-week.example, +31 10 000 00 00, "Kade Week Foundation" (contact, footer); put in your own organiser, address and registration details.
- All photos are stock images of models, streets and buildings captioned as the shows, venues and graduates; replace them with your own.

## Known limits
- In index.html the scroll motion runs in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout: the shows, manifesto lines and venues sit in normal rows, with no held stages, and the navigation stays at the top of the page instead of docking as a pill at the bottom, so it scrolls away.
- The contact form and the programme letter form send nothing; the thank-you lines appear only in index.gsap.html. In index.html a submit just posts the page to itself, so connect a form handler.
- On phones the Menu button opens a native popover overlay; without JavaScript the Menu and Close buttons still work, but the overlay does not close when a link in it is clicked.
- While the venue scroll motion runs, venue names rest in a pale grey (about 1.5:1 on white) and darken as they reach the middle, so they are decorative at rest.
- The held stages (shows, rules, street grid) make the page long; on short phone screens the runway looks and notes are smaller than on desktop.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Kade Week left only in class names.
