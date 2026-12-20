# AGENTS.md: towing company website template

One-page website for a towing and breakdown recovery company, for drivers who need a crew on the road and fleets that need cover. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/towing-company-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/towing-company-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/towing-company-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/towing-company-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Winch` is 5.
- The wordmark in the first screen has style="--len:5", the number of characters of the name; its size is computed from it. Change --len when you change the name.
- The postcode checker and the contact form carry their messages in template elements with data-state values (found, outside, invalid; sent, missing). Keep the data-state names and the {town}, {minutes}, {code} and {name} placeholders if you wire the forms up.
- Counts the CSS depends on: services five rows and five photos paired by position (nth-child rules open photo 2 to 5 for row 2 to 5), fleets five grid cells (a four-column, two-row grid with the large photo over four cells), callout four steps (four columns without scroll motion, colours by nth-child). Plan rows may be added or removed if each keeps a data-plan of 1, 2 or 3 (the cheapest plan that includes it), but the table keeps three plan columns because the yellow column's place is set in CSS. The value of each coverage row's data element is read only by the checker in index.gsap.html.
- The marks (hidden spans with data-8b-motion="mark" and data-8b-enter), the data-8b-box markers and the sticky stages are read by the style blocks marked data-8b-part="scene:..." and by the one script at the end of the page. Keep the markup and the attributes when you change the text. The four-corner mark and the opening panels are SVG and CSS, recoloured through the variables in the tokens block.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #f2f45a (hi-vis yellow: the first-screen panel, the wordmark on dark grounds, the plan highlight column, the contact panel, the quotes ground and labels on dark buttons), `--color-2` #1a1a18 (ink: text, buttons, the dark frame behind panels and photos, the call-out, fleet and footer grounds, quote cards), `--color-3` #ffffff (white panels: the arrival checker, the contact form, the plan table and the crew section ground), `--color-4` #f1f1ef (light grey ground of the statement screen, the fixes and the questions), `--color-5` #9a9944 (olive blocks: the coverage ground, one call-out step, one fleet cell and the blocks driving across the top edge), `--color-6` #e5e5e2 (field fills and the ground behind photos while they load), `--color-7` #5b5b56 (secondary text on light grounds, inactive rows, plan dashes and the call-out line track), `--color-8` #a9a9a0 (secondary text on the dark grounds: call-out and fleet intros, footer note and base line); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Call 24/7 button in the top bar: now tel: link to the demo phone number; owner's target: tel: link to your dispatch number.
- Call link on the first screen and the large phone link in the contact panel: now tel: link to the demo phone number; owner's target: tel: link to your dispatch number.
- See what we fix link on the first screen: now #services; owner's target: keep #services, or a page listing your jobs.
- Ask for a fleet quote button in the fleet section: now #contact; owner's target: your fleet enquiry page or a mailto link for your fleet desk.
- Join Winch button under the plan table: now #contact; owner's target: your membership sign-up or payment page.
- Email links in the contact panel and the footer: now mailto: link to the demo address; owner's target: mailto: link to your own address.
- The form in `#opening` (fields `postcode`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The form in `#contact` (fields `name`, `reach`, `topic`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Winch (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (19, Unsplash: opening 2, callout 4, services 5, recovery 1, crew 4, fleets 3): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Coverage and size: "West Yorkshire", "fourteen crews", "Twelve towns, one yard" and the twelve towns with their postcode areas (title, meta description, opening, coverage, footer).
- Arrival times: 28 to 52 minutes per town (coverage), an average of 38 minutes (faq), and the checker's "about {minutes} minutes" message (opening).
- Prices: call-out £145 at the kerb and £190 with a tow without cover (plans, faq); plans Kerbside £6, Recovery £11, Anywhere £17 a month (plans); "free for the first three days" in the yard (recovery).
- Plan contents: six rows of help (one included in Kerbside, three in Recovery, all six in Anywhere), a tow anywhere in mainland Britain and a courtesy car for three days on the top plan, "Most members choose Recovery", and plans that stop "any month you like" (plans).
- Timings: minute 0, 4, 38 and 70 of an average call-out (callout) and job times of 20, 25, 30, 60 and 45 minutes (services).
- Claims: "Four in five call-outs end with you driving away" (services), a person in the Leeds control room "never a menu" (opening, callout, contact), a text with the truck's position (callout, faq).
- Towing terms: flatbeds for cars and vans up to 3.5 tonnes, a motorbike cradle, three passengers and a dog in the cab, child seats and a lead on every truck, thirty independent garages, a locked and lit yard in Armley (recovery, faq).
- Electric cars: always on a flatbed, with a mobile charger on the vans (faq).
- Crew: Tom Haigh, Gary Booth, Minh Tran and Adi Pratama with years of experience, and "lives within half an hour of the roads they cover" (crew); the portraits are stock photos of real people and their alt texts describe them.
- Driver quotes: six quotes with first names, towns and one job (voices), including 31 minutes and "twenty minutes" at the roadside.
- Fleet offer: one account, any driver and a hire van at the roadside, for plumbers, heating engineers, electricians, couriers, florists and caterers (fleets).
- Contact: the phone 0113 000 0000, help@winch.example, the yard "Unit 1, Example Yard, Armley, Leeds" and "Every hour of every day, bank holidays included" (contact, footer); replies "within one working day" (form message).
- Company: "© 2026 Winch Recovery Ltd, registered in England." and "Authorised and regulated for breakdown cover." (footer). Replace both with your real legal details or remove the regulation line if it does not apply.

## Known limits
- In index.html the postcode checker and the contact form show no message and send nothing: the page's single script does not read them, so submitting only reloads the page with the fields in the address. Their checking and messages work only in index.gsap.html. Connect both to your own service before launch.
- Without scroll-driven animation support (older browsers), with reduced motion or with JavaScript switched off, the page shows its finished layout without the scroll motion: the call-out steps, the services photos, the fleet grid and the quotes become plain grids, the plan column rests on the middle plan, and the first screen's load animations, moving blocks and photo pan stop too. The accordion questions, hover effects and the menu button's overlay still work.
- The top bar turns to its dark ground only when the scroll motion runs, so with reduced motion, in older browsers or with JavaScript off it stays transparent with dark links over the dark sections and photos. Hiding on scroll down needs only JavaScript and also runs with reduced motion. With JavaScript off the phone overlay stays open after a link is tapped until the menu button is pressed again.
- The call-out and fleet scenes use sticky stages that are one screen high; on short screens or in landscape on phones the panels can be cramped. Check them at 375 px and in a window under 600 px high.
- The six quote cards in the sliding row are read by people while they move; the row holds on hover or focus but not on touch.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Winch left only in class names.
