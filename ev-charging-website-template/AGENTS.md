# AGENTS.md: EV charging website template

One-page website for an electric vehicle charging network that builds rapid chargers at shops, gyms and depots. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/ev-charging-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/ev-charging-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/ev-charging-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/ev-charging-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Plug in.` is 8, `plug—stop` is 9.
- The wordmark is split by a long dash in the nav (plug and stop) and in the footer (.ft__mark, style="--len:9"). The footer --len is the character count of the whole word and sizes it to fill the tile; the contact heading "Plug in." has style="--len:8" for the same reason. Update both numbers when you change the words.
- The bay matrices are one dot that the page script copies (data-8b-copies="39 children" in the hubs tile, "239 children" in the network). The count is the number of dots minus one; keep the aria-label count in step, and the --cols and --rows of the matrix in the section CSS (5 by 8 in the hubs tile, 16 by 15 in the network, 12 by 20 on phones), which draw the unlit dots when the motion is off. --share and --seed in the hubs tile set how many dots light and in what order.
- In index.html the network loads come only from the network-load keyframes in the scene CSS, one stop per hour; the data-load value on each hour is read by index.gsap.html. Change a load or add an hour in both places.
- The driver tabs are radio inputs with ids dr-t1 to dr-t4 and quotes dr-p1 to dr-p4, switched by one CSS rule per pair. A fifth driver needs a new pair and a new rule. The hosts photo slats take their heights from six nth-of-type rules in the scene CSS; the photo count of six matches them.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #161719 (the page ground, the dark text on every orange surface, the secondary buttons and the Most chosen badge), `--color-2` #212225 (module panels: hubs, steps, tariff rows, questions, forms, the nav bar and the footer tiles), `--color-3` #2c2c2f (raised fields inside modules: inputs, badges, the charge meter track, the hub badges, the FAQ plus boxes and the dark button fill on hover), `--color-4` #e3dbd8 (main text and headings on the dark grounds, and the opening's dash), `--color-5` #fa6e43 (the one accent: accent words, primary buttons, the wordmark, lit dots, the charge bar, the Plus tariff and the flooded opening screen), `--color-6` #a19fa8 (secondary text, captions, placeholders and field labels), `--color-7` #4a4a52 (unlit dots, hairlines, the rules between rows and the resting outline of fields on hover); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, phone, email): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Find a hub button in the top bar and in the opening: now #towns, the town finder section of the same page; owner's target: your live charger map or hub finder URL.
- Join Plus button in the Plans section: now #contact; owner's target: your membership sign-up page or app store link.
- Talk to us button on the Fleet plan: now #contact; owner's target: your fleet sales page or booking calendar, or keep it on the contact form.
- Book a site survey button in Host a hub: now #contact; owner's target: your site survey booking calendar, or keep it on the contact form.
- Search every hub link in Free right now: now #towns; owner's target: your live availability map.
- Privacy and Terms links in the footer: now #footer, the same footer; owner's target: your privacy policy and terms pages.
- The form in `#towns` (fields `q`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The form in `#contact` (fields `name`, `email`, `topic`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The form in `#footer` (fields `email`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Plugstop (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (13, Unsplash: opening 2, hubs 4, how 1, hosts 1, drivers 4, footer 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and size: "Founded in Leeds, 2021", "38 towns, 412 bays, one price per kWh", "412 rapid bays" (opening), "38 towns ... four more by spring" (towns), meta description.
- Charging claims: "Up to 300 kW", "About 100 miles back in ten minutes", "Tap to pay", "No app, no account" (opening); charge times of eighteen to thirty-five minutes at 150 kW, CCS and CHAdeMO connectors, Type 2 on kerbside posts (how, FAQ).
- Hub types: bay counts and power for Forecourt (8 to 24 bays, up to 300 kW), Kerbside (2 to 4, 50 kW), Depot (10 to 40, overnight), Destination (4 to 12, 22 to 150 kW) (hubs).
- Tariffs: Pay as you go 69p per kWh, Plus 52p and 7 pounds a month, Fleet 47p and 4 pounds a month per vehicle; "Prices include VAT"; idle fee of 20p a minute after fifteen minutes at 100% (plans, FAQ).
- Network figures: the six hourly loads and descriptions, "Every bay reports every thirty seconds", a fault "off the map within a minute", an engineer "inside four hours, every day of the year" (network).
- Live availability: five hubs with free bay counts (Kirkstall Retail Park 9 of 24, Monks Cross 5 of 16, Kingswood Gym 3 of 6, Station Parade 2 of 4, Thornbury Depot 14 of 40) and the new Kirkstall hub card "24 bays · bay 7 charging" (network, opening).
- Host terms: "fifteen-year lease", grid connection, build, insurance and upkeep paid by the operator, "a share of every kWh" paid monthly, a free site survey in one visit, drivers staying "twenty to forty minutes" (hosts).
- Bookings and safety: kerbside and depot bays bookable overnight, forecourt bays first come first served; forecourt hubs lit, covered by cameras, with a help button that reaches a person (FAQ).
- Reviews and rating: Imran Shah (taxi driver, Bradford), Kerry Doyle (parcel courier, Leeds), Margaret Ellis (retired teacher, Harrogate), Hannah Price (physiotherapist, York), and "Rated 4.8 out of 5 by 3,100 drivers" (drivers).
- Places: the 20 towns in the four rows and the finder's example postcode LS5 0ZZ (towns); the invented hub names; the head office "1 Example Street, Leeds LS1 0ZZ" (contact).
- Contacts: help line "0113 000 0000", hello@plugstop.example, sites@plugstop.example; "We reply within one working day" and the form thank-you line (contact, FAQ).
- Footer: "© 2026 Plugstop Charging Ltd · Registered in England and Wales No. 00000000": put in your legal name and registration number; "one email a month when new hubs open" (footer).

## Known limits
- In index.html the three forms (town finder, contact, newsletter) have no handler and show no status line: the browser checks the required fields and email format, then reloads the page with the entries in the address bar and sends nothing. They show their lines in index.gsap.html. Connect them to your own form service or backend.
- Without scroll-driven animation support (older browsers), with reduced motion or with JavaScript off, the page shows its finished layout: the opening stays a held screen then an accent screen, the bay matrices show unlit dots, and the town rows wrap as text. With reduced motion the nav still hides on scroll and hover transitions run. Without JavaScript the nav does not hide, and the Menu overlay opens but stays open after a link is tapped until Menu or Esc closes it; the FAQ and driver tabs work.
- Some counts are fixed by the CSS: the hubs bento places four hub tiles and the accent tile by named grid areas, and the how section lays out four steps in four columns with the bar marked in quarters. A fifth hub or step needs new grid areas or columns.
- The opening holds one screen with a photo behind the text and the second screen rises over it; on screens shorter than 600 px it keeps a 600 px minimum height, and the new-hub card is hidden below 1024 px.
- The orange accent text on the dark grounds reads well, but the outline of the contact heading is thin until the scroll fill covers it, and the grey secondary text is smaller on phones.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Plugstop left only in class names.
