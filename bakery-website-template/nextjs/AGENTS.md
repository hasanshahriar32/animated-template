# AGENTS.md: bakery website template (Next.js)

One-page website for a neighbourhood bakery and coffee counter that sells monthly boxes by pre-order, with cakes, catering and gift cards. Next.js (App Router, TypeScript, static export), no UI or animation libraries: the scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/`. It matches the pure HTML and CSS version of the template.

## Files
- `app/layout.tsx`: title, meta description, Open Graph tags, favicon, fonts.
- `app/page.tsx`: the sections in order.
- `components/sections/*.tsx`: one server component per section, the text as JSX.
- `components/ui/NavBar.tsx` (client): nav hiding on scroll, the phone menu. `components/ui/NoteForm.tsx` (client): the order form and the email list form.
- `styles/` and `app/globals.css`: the CSS, in the cascade layer `template`. New CSS goes inside `@layer template.sections { ... }`.
- `lib/motion/kit.js`, `lib/motion/scenes.js`: the motion kit and the scene scripts, started by `components/Motion.tsx`.
- Upload the built `out/` folder, LICENSE and CREDITS.md; not this file or README.md.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- Every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- Selectors the scripts use:
  - `NavBar.tsx`: `.nav__toggle` `.menu__close` `#menu`, the class `is-hidden` on `#navigation`
  - `NoteForm.tsx`: `.vs__form` `.vs__status` `.ft__news` `.ft__status`
  - `scene-script:scissor`: `.rv__band` `.rv__track`
  - `scene-script:oven-dial`: `.ov__item`
  - `scene-script:deal`: `.st__fan` `.st__card`
  - `scene-script:stickers`: `.wy__mark` `.wy__sticker`
  - `scene-script:frame`: `.ck__frame` `.ck__fill` `.ck__card` `.ck__quote` `.ck__platter`
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Okapi` is 5. The footer wordmark in `Footer.tsx` is sized from it: update it when the name changes length.
- The reviews scene clones each row once and aria-hides the clone: edit quotes in the original rows only, and keep three per row so the loop fills the ribbon.
- Do not render motion kit elements (`data-8b-motion`, `data-8b-split`, `data-8b-items`) from state that changes their text or `className`: the kit rewrites them in the browser.
- The colour blocks, blobs, the sun disc, the round mark and the starbursts are CSS and SVG, not images: recolour them through the colour variables in `styles/tokens.css`. The page keeps unused CSS for a box scene from a removed first screen, which does no harm.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page background, photo frames, form fields, white chips and cards, and the text in the violet footer), `--color-2` #0e0b16 (body text, button lids, dark badges and field borders), `--color-3` #ffd24a (the bake of the year panel, the logo tab in the nav and yellow cards), `--color-4` #faed8f (pale yellow card ground, photo frames in the bake of the year and the ground of the stickers section), `--color-5` #f9a220 (orange starbursts, the small button label and some stickers), `--color-6` #e0007a (the main button label, the favicon and the times in the morning shift cards), `--color-7` #fd48f2 (the oven list panel, the phone menu overlay and the striped box band), `--color-8` #a6f6f8 (the cyan panel of the opening screen), `--color-9` #1ce8ed (link underlines and fills, badges, one tray card, the gift section ground and the second review ribbon), `--color-10` #ffdbfd (the pre-order steps panel, the pink fill of the cake frame and the pale pink the oven list fades toward), `--color-11` #3b308f (the footer ground, most handwritten notes, the dot print and striped bands), `--color-12` #670a2e (dark wine text and ring on the sticker section and the second review ribbon), `--color-13` #a58bf0 (lavender cards in the tray, the steps fan and the stickers), `--color-14` #1b1545 (the midnight ground at the start of the morning shift section); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Pre-order a box button in `Nav.tsx` (bar and phone menu): now #october, the first block with the monthly bakes; owner's target: your online ordering page, or keep #october if the box is ordered by the form.
- Build your box button in `Opening.tsx` and Start a box button in `Steps.tsx`: now #visit, the order form; owner's target: your box builder or ordering page, or keep #visit once the form is connected.
- Order a cake button in `Cakes.tsx`: now #visit; owner's target: your cake order form or enquiry page.
- Buy a gift card button in `Gift.tsx`: now #visit; owner's target: your gift card checkout page.
- Still wondering? Ask the bakers link in `Faq.tsx`: now #visit; owner's target: keep it, or point it to a chat or contact page.
- Privacy and Terms links in `Footer.tsx`: now #visit; owner's target: your privacy and terms pages.
- Instagram and TikTok icons in `Footer.tsx`: now the home pages https://www.instagram.com/ and https://www.tiktok.com/; owner's target: your own profile addresses.
- The two forms (the order form in `Visit.tsx` and the email list form in `Footer.tsx`): now nothing is sent: `NoteForm.tsx` checks the fields, shows a thank-you line and clears the form; owner's target: a form service or your own endpoint, called from `submit()` in `NoteForm.tsx` before the thank-you line shows.
- The order form (fields `name`, `email`, `what`, `note`) sends nothing. Formspree: `fetch` POST `new FormData(form)` to `https://formspree.io/f/<id>` inside `submit()`. On a server build (no `output: 'export'`) a route handler works too. Or delete the form.
- The email list form (field `email`) sends nothing; connect it the same way through `NoteForm.tsx`, or delete it.
- The name Okapi Bakehouse (any letter case); the favicon in `app/icon.svg`.
- Photos (22, Unsplash: opening 6, steps 4, bake-of-the-year 4, morning-shift 4, cakes-and-catering 2, gift-boxes 1, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- Title, meta description and Open Graph tags in `app/layout.tsx`.

## Ask the owner for
All demo text, never to be invented:
- Prices: croissant $4.50, babka $7.00, focaccia $5.00, cinnamon swirl $4.75, tart $6.00, tartlet $5.50 (first block); cake from $48 for a six-inch and office platters from $65 (cakes).
- Ordering rules: pre-order by 8 pm the night before, collect from 7 am, "any six" with up to two of the same bake, breads count as one item (first block, steps, FAQ).
- Notice and sizes: any cake with 48 hours' notice, office platters for 10 to 80 people with a day's notice (cakes).
- Delivery: within three miles of the shop, between 7 and 10 am, free on boxes, cakes and platters (FAQ, reasons, first block).
- Allergies: a vegan bake and a gluten-free one every month, baked with nuts and wheat daily, no free-from kitchen (FAQ); diet tags on the six cards.
- Location and hours: the address in Portland, Tuesday to Friday 7 am to 3 pm, Saturday and Sunday 7:30 am to 2 pm, closed Mondays (visit, footer).
- Phone (503) 000-0000 and hello@okapi.example are placeholders (visit, footer icon, footer).
- The 4 am crew: four bakers, a deck oven, and a twelve-year-old sourdough starter called Gerald; the schedule 4:00, 5:15, 6:20, 7:00 (morning shift).
- Bake of the year: winners 2025 to 2022, the December vote and the recipe card by the till; voting for 2026 opens December 1st (bake of the year).
- Monthly list: new bakes join the counter on the 1st of every month; the New and Seasonal tags and the October wording in the first block and the meta description.
- Sourcing claims in the sticker lines: real butter, flour from one farm, never sold day-old, coffee from next door (reasons).
- Customer quotes and first names: Priya, Marcus, Dana, Theo, Lou, Ren (reviews), Jess and Omar (cakes). Replace with real, permitted quotes.
- Gift cards: delivered by email at once or in a printed sleeve from the counter, the person who gets it picks the day and the bakes (gift).
- Email list promise: the list arrives on the 1st of the month (footer form).

## Known limits
- Without JavaScript the phone Menu button cannot open the overlay. The footer repeats the main links, so every section stays reachable.
- Fixed counts: CSS rules address the four step cards by :nth-of-type, and the reviews section has two ribbons (rv__band--a and rv__band--b). The oven list carries data-8b-fixed, but its dial measures every line, so lines can be added or removed; the six reason stickers take their order from --i, so any number works.
- Without scroll-driven animation support (Firefox today) each section shows its finished layout: the step cards rest in their fan, the oven list stands at full weight, the morning shift stays on its dark night ground and the review ribbons stand still with their quotes wrapped; only the opening text still rises on load. With reduced motion on, nothing moves on load either. The text of the morning shift sits on white cards and chips, so it stays readable on the night ground.
- Both forms only simulate sending. They need a form service or an endpoint before the site can take orders.
- The Privacy and Terms links point to the order form, and the social icons point to the home pages of the networks, until you set real addresses.

## Check
375 and 1440 px, reduced motion on, a browser without scroll-driven animations (Firefox: the finished static layout), console clean; `data-8b-placeholder` and Okapi Bakehouse left only in class names. `npm run build` must pass.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `surface` #ffffff, `secondary` or `on-surface` #0e0b16, `accent-sunflower` #ffd24a, `accent-butter` #faed8f, `accent-orange` #f9a220, `primary` #e0007a, `accent-fuchsia` #fd48f2, `accent-ice` #a6f6f8, `accent-cyan` #1ce8ed, `accent-blush` #ffdbfd, `tertiary` #3b308f, `wine` #670a2e, `accent-lavender` #a58bf0, `midnight` #1b1545. Fonts: `font-bricolage-grotesque`, `font-host-grotesk`, `font-playpen-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Cakes.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn__lid`, `.m-btn-2__label`, `.m-btn-2__lid`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
