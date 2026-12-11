# AGENTS.md: Hale pharmacy site (Next.js)

Next.js 16 App Router project in TypeScript with a static export (`npm run build` writes `out/`). `app/page.tsx` lists the sections; each lives in `components/sections/`. The CSS is in `styles/` and is imported by `app/globals.css` in a fixed order, which is the cascade, so keep it. Run `npm run build` after every change: it type-checks and must pass. The original is the pure HTML and CSS version of the template; edit this project, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-enter` and `data-8b-fixed`. The CSS and the motion kit read them. Items ordered by `--i` follow their group.
- The motion switch in `app/layout.tsx` (it sets `data-8b-live` on `<html>` before first paint, only with scroll-driven animation support and no reduced motion, hence `suppressHydrationWarning`) and `components/Motion.tsx`, which starts `lib/motion/kit.js` and `lib/motion/scenes.js` once after hydration.
- The motion kit rewrites the DOM: `is-in` classes and `--i` on `data-8b-items` children. Never render those elements from state that changes their text or className.
- Selectors used by code:
  - header tabs: `.nav__tabs`, `data-tab` on each section (`components/ui/NavTabs.tsx`)
  - shop: `.shop__row`, the `hidden` attribute on the shelf panels (`components/ui/ShopShelves.tsx`)
  - form: `.contact__status` (`components/ui/OrderForm.tsx`)
  - scenes in `lib/motion/scenes.js`: `.packs__week` `.packs__seal`; `.delivery__runway` `.delivery__stage` `.delivery__track`
- Each section carries `data-tab` with the position of its header tab (1 to 5; tab 0, Hale, is the fallback before any section reaches the header). A new part needs its tab in the `TABS` list of `NavTabs.tsx` and that number.
- The clinic photos in `components/sections/Clinic.tsx` are stacked in reverse order: the last figure (`data-step` 0) belongs to the first condition and is the one shown without motion, the first figure (`data-step` 3) to the last. Keep the `data-step` numbers and that order when you swap photos. Each shop button opens the panel named in its `aria-controls`.
- `style={{ '--len': "4" }}` on the footer wordmark is its character count: `HALE` is 4; update it with the name.
- The folder tabs, bars and the example week grid are CSS, not images: recolour them through the variables in `styles/tokens.css`.
- The delivery scene measures how far the row of stops overflows the stage and sets the held scroll length from it, so the number of stops can change.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #c9c9c7 (grey page ground and header bar, empty photo frames, the Visit tab of the questions), `--color-2` #ffffff (white sheets, the first header tab, question cards, text on the dark folders), `--color-3` #131313 (text, black bars and rules, table lines, the seal bar and the route fill), `--color-4` #d4e3f3 (pale blue: weekly packs folder, bedtime row, form fields, default button fill, Repeats tab), `--color-5` #f6d4dc (pink: clinic and vaccination folders, midday row, Clinic tab), `--color-6` #d1e8d9 (green: shop and delivery folders, evening row, the thank-you line, Shop tab), `--color-7` #fbefc4 (yellow: people and story folders, morning row, the form button, People tab), `--color-8` #575757 (dark grey: questions and contact folders, the Visit tab). Fonts: `--font-1` Gabarito, `--font-2` Geist. Body text needs 4.5:1 contrast, and with reduced motion the page must still read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` items (phone, email, form) and the Open Graph image in `app/layout.tsx`: put the real value in and delete the attribute; with no value, delete the row (no image: drop the `images` entry and set `twitter.card` to `summary`).
- "Find us" in the header goes to `#contact`: keep, or use a map link.
- "Order a repeat" in the header, the "Order a repeat" button and "Ask about weekly packs" in `Packs.tsx`, and the four "Book" links in the vaccination table (`Jabs.tsx`) go to `#order`, the repeat form: use the owner's online repeat-prescription or booking page, or keep `#order` once the form is connected.
- The tab list in `NavTabs.tsx` goes to `#packs`, `#packs`, `#clinic`, `#shop`, `#people` and `#contact` (the first two tabs both go to `#packs`): keep as anchors.
- The "Ask us to order something" links under the four shop shelves (`ShopShelves.tsx`) go to `#contact`: use the owner's shop enquiry page or email.
- The repeat form (fields `name`, `birthdate`, `phone`, `medicines`, `handover`) sends nothing: `onSubmit` in `components/ui/OrderForm.tsx` checks the fields, shows the thank-you line and clears the form. Post `new FormData(form)` there to the owner's handler or prescription system, over HTTPS, with a privacy notice (the form asks for name, date of birth, phone and medicines). Or delete the form.
- The name Hale in any letter case, the favicon `app/icon.svg`, the title, the description and the Open Graph tags.
- The 20 Unsplash photos (weekly packs 1, clinic 4, vaccinations 1, shop 4, delivery 5, people 3, story 1, contact 1): `src`, `width` and `height` to the new ratio, `alt`, and CREDITS.md.
- Place names on the delivery round (Example Street, Brudenell Row, Hollis Avenue, Cardigan Grove, Kirk Lane) and the postcode district in the description in `app/layout.tsx`.

## Ask the owner for
All demo text; never invent it:
- Name and ownership: Hale, "Hale Pharmacy Ltd", owner and superintendent pharmacist Nadia Okafor, Sami and June, Margaret Hale who opened in 1987, the dog Biscuit "on the counter since 2015", "Registered pharmacy".
- Location: Leeds, the address, "two doors up from the bakery, opposite the stop for the 56 bus", two short-stay bays behind the shop reached from Hollis Avenue; the phone 0113 000 0000 and the email counter@hale.example are placeholders.
- Opening hours: Monday to Friday 8:30 to 19:00, Saturday 9:00 to 17:00 with the clinic room open, Sunday 10:00 to 13:00 dispensary only.
- Clinic claims: seven common conditions under the NHS Pharmacy First service, ten minutes in private, the ages and conditions on the four cells, blood pressure free from 40, seen "usually within twenty minutes".
- Vaccinations: flu free at 65 and over, in pregnancy or with a long-term condition and £16 for others, Covid free at 75 and over, travel jabs six weeks before flying, chickenpox two doses, seasons and eligibility.
- Weekly packs: for people on four or more medicines, free, checked by a second pharmacist, and the numbers of tablets in the example week.
- Repeats service: requests made seven days before running out, a text when packed, repacked the same day a dose changes (questions, packs, the form's thank-you line).
- Delivery: Tuesdays and Fridays, free within a mile and a half, tracked post for £3 further out, leaves 9:30, back by eleven, the five stops with times.
- Shop: the four shelves and their products, "malaria tablets with a consultation", special orders "usually by the next afternoon" with the price told first.
- Staff details: "twenty-two years" at the counter, roles, "nobody here works for a head office", "three chains offered to buy the shop".
- Promises and access: a reply within one working day, a private conversation "always", a level door, "nobody at the counter will ask you why".

## Known limits
- Without JavaScript the shop buttons do nothing and three of the four shelves stay hidden (only Sleep & Calm shows), so the Skin & Sun, Baby & Bath and Travel Kit texts cannot be read. The raised header tab does not follow the scroll. There is no menu to open, so navigation still works.
- The repeat form asks for a name, a date of birth, a phone number and medicines, but sends nothing. Connect it to a secure endpoint and add a privacy notice before launch, because the data is health related.
- Without scroll-driven animation support (Firefox today) or with reduced motion, the scroll and entrance motion and the smooth wheel are off: each folder shows its finished layout, the clinic shows only its first photo, and the delivery stops sit in a grid (one column at 860 px and below) under a full route bar. The weekly packs load-in still plays in Firefox and stops with reduced motion; the header tabs follow the scroll in both.
- The CSS animates fixed counts: four clinic conditions with four photos (the marker and photo wipes), four shelf rows (`:nth-of-type` rules for rows 2 to 4) and three portraits with three cards. A fifth condition or shelf, or a fourth person, needs matching rules in `styles/scenes/` or it will not move in step.
- Section links jump to the very top of a folder, and nothing offsets them for the fixed header (92 px, 78 px on phones), so the top of the folder lands under it.
- On phones (760 px and below) the header tab labels shrink to 10.5 px to fit six tabs in one row, and the Find us link is hidden.
- The delivery stage is held under the header for the full screen height minus the header, with a minimum of 520 px, so on windows shorter than about 630 px it is taller than the screen.
- Photos load from Unsplash and all but the first-screen photo are lazy-loaded; self-host them before launch.

## Check
`npm run build` passes; test at 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; no console errors or hydration warnings in `npm run dev`; `data-8b-placeholder` and Hale left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #c9c9c7, `surface` #ffffff, `primary` or `on-surface` #131313, `pastel-blue` #d4e3f3, `pastel-pink` #f6d4dc, `pastel-green` #d1e8d9, `pastel-yellow` #fbefc4, `secondary` #575757. Fonts: `font-gabarito`, `font-geist`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Packs.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn` (inside: `.m-btn__label`);
  - text links: `.m-link` (inside: `.m-link__icon`);
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`, `.m-surface-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
