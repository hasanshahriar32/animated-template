# AGENTS.md: hearing aid website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for an independent hearing centre with free hearing tests and hearing aids. The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The only script is `lib/motion/runtime.js`, started by `components/Motion.tsx`. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-off` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). The motion runs only where the browser supports scroll-driven animations and motion is allowed; the CSS and the script check the same.
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- The statement in `components/sections/Opening.tsx` is split by hand into spans: each quiet consonant is a span with an inline `--i` in reading order, and `--n` on the statement holds the count (42). If you change the sentence, renumber the spans and set `--n` to match.
- The line of sounds in `Moments.tsx` is measured by the script: each word carries a `data-8b-box` value (mo-1 to mo-7, plus mo-last), and the CSS in `styles/scenes/moments.css` has one rule for each of the seven photos and seven words. Keep seven words and seven photos, or add and remove the matching rules.
- `Test.tsx` pairs four steps with four photos by position: the scene reads the second, third and fourth step and photo. Keep four of each in the same order.
- The headings and names that use effect tune carry inline `--tune-color-1-to`, `--tune-color-2-to` and `--tune-color-3-to` values (the red, green and blue of the final text colour). Update them if you change `--color-2` or `--color-6`. The rings, the compare column and the navy tick are CSS and SVG: recolour them through the colour variables in `styles/tokens.css`.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page ground, cards, the first-screen button, the thin spreading rings and text on dark grounds), `--color-2` #0b0c0f (ink, the veil over the first photo and the dark grounds of the quotes, contact, footer and phone menu), `--color-3` #f1f2f1 (grey grounds), `--color-4` #1f2a44 (navy: main buttons, the centre's comparison column, the selected price switch, review stars), `--color-5` #7791a5 (steel for quiet marks), `--color-6` #4f5560 (secondary text on light grounds). Body text needs 4.5:1 contrast.
- `styles/scenes/voices.css` writes `animation-timing-function` and `animation-fill-mode` as separate properties on purpose: the build's CSS minifier turns the shorthand `animation: linear both` into `animation: none` and the columns stop drifting right. Do the same for any similar shorthand without a name.
- Native behaviour, no state in React: the phone menu (`popover` in `Nav.tsx`), the FAQ (`details`), and the price switch (radio inputs read by CSS). With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link in `Footer.tsx` unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, phone, email, form): real value in, attribute out; no value, remove the row. The Open Graph image is in `app/layout.tsx` (no image: drop `images`, set the twitter card to `summary`).
- Book a test, Book a free test and Request a test buttons in `Nav.tsx`, `Opening.tsx` and `Contact.tsx`: now `#contact`; owner's target: your online booking page, or keep `#contact` once the form is connected.
- Try Everyday, Try Active and Try Premium for sixty days links in `Aids.tsx`: now `#contact`; owner's target: your booking page for a home trial, or keep `#contact`.
- The call back form in `Contact.tsx` (fields `name`, `phone`, `time`, `note`) sends nothing: it has `action="#contact"` with method post and a valid submit posts back to the page's own address. Connect it to the owner's service (Formspree, Netlify Forms or a route handler once `output: 'export'` is removed), or delete it. The `data-sent` thank-you line is not shown by this version.
- The name Earshot (any letter case), the favicon `app/icon.svg`, the title and description in `app/layout.tsx`.
- Photos (22, Unsplash: opening 2, moments 7, test 4, clarity 1, aids 3, team 4, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Prices: pair and one-ear prices of £1,190 and £650 (Everyday), £1,890 and £1,020 (Active), £2,690 and £1,420 (Premium), and ear wax microsuction at £60 for both ears (`Aids.tsx`, `Faq.tsx`).
- Free test and trial terms: a free hour, 60 days to try at home with a full refund, four years of aftercare, loss and damage cover for the first year, a charger or a year of batteries (`Opening`, `Aids`, `Compare`, `Faq`).
- Test timings: 15, 10, 25 and 10 minutes for the four steps (`Test`); "most people wait about ten years" (`Opening`).
- Comparison claims against chains: twenty minutes against an hour, thirty days against sixty, one house brand, rare real-ear measurement, charged per visit (`Compare`).
- Staff: Isla Mackenzie (twenty years in NHS audiology), Ruth Okafor (Saturday clinic), Tomas Reid (fiddle in a ceilidh band), Ewan Gallagher (home visits); the portraits are stock photos of real people (`Team`).
- Registration and ownership: "Four clinicians, all registered with the Health and Care Professions Council", "Owned by the audiologists who work in it", and "Earshot Hearing Ltd, registered in Scotland" (`Team`, `Footer`).
- Patient reviews: Moira Ross (Leith, fitted in March) on the first screen and six quotes from Alasdair, Priya, George, Fiona, Callum and Margaret with ages and districts; "we print every one of them on the wall of the waiting room" (`Opening`, `Voices`).
- Location: Stockbridge, Edinburgh, the address 1 Example Street, Stockbridge, Edinburgh EH0 0AA, "Five minutes from the 24 and 29 buses", and home visits across Edinburgh and the Lothians and in care homes at no extra charge (title, description, `Contact`, `Footer`, `Faq`).
- Hours: Monday to Friday 9.00 to 17.30 and Saturday 9.00 to 13.00 (`Contact`).
- Contact: 0131 000 0000 and hello@earshot.example are placeholders (`Nav`, `Faq`, `Contact`, `Footer`).
- Service promises: "We will ring you within one working day", no GP referral needed, a letter to the GP the same week if something needs medical attention, wax cleared the same day, "the person who answers is an audiologist" (`Faq`, `Test`, `Contact`).
- Product claims: every major make fitted, none owned by the centre, real-ear measurement at every fitting, rechargeable Active level with an app, Premium calls streamed to both ears (`Aids`, `Faq`, `Compare`).

## Known limits
- The scroll motion needs Chrome or Edge 138, Safari 26.2 or Firefox 159 or later with motion allowed and JavaScript on. Otherwise the page shows its finished layout: the sounds as a paragraph above a photo grid, the test photos in a plain grid, the hero as a normal photo.
- The call back form checks the required fields and posts back to the page's own address, which a static host may answer with an error, and it shows no thank-you line. Connect it before launch.
- The top bar turns white only through the scroll motion. With reduced motion, without JavaScript or in an older browser it keeps its first-screen look, light text over a dark fade, all the way down, so over the white sections its links are hard to read.
- Without JavaScript the bar does not hide on scroll, the smooth wheel scrolling is off and tapping a link in the phone menu leaves the menu open (its close button still works); the FAQ, the price switch and the hover effects keep working.
- The pinned line of sounds holds the screen for about 2.6 screen heights (2.2 on phones) and the clarity photo for about 1.3, which is long on a phone in landscape.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than Chrome 138, Safari 26.2 or Firefox 159 shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Earshot left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `on-surface` or `ink` #0b0c0f, `neutral` #f1f2f1, `primary` #1f2a44, `tertiary` or `steel` #7791a5, `secondary` or `caption` #4f5560. Fonts: `font-matangi`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Nav.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__dot`, `.m-btn__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
