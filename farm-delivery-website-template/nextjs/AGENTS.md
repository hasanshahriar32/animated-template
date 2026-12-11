# AGENTS.md: farm delivery website template (Next.js)

One-page website for an organic veg box or farm delivery scheme that serves local postcodes, as a Next.js 16 App Router project (TypeScript, static export: `npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-off`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use: `.dy-track` (day), `.pr-list` (promises), `.rc-grid` `.rc-card` (recipes), `.ct-slip` `.ct-slip__ground` (contact).
- The interactive parts and what they read:
  - `components/ui/NavBar.tsx`: the top bar (turns solid and hides on scroll) and the menu overlay (`.nav__menu`, `.menu__close`, `#menu`).
  - `components/ui/BoxBuilder.tsx`: the box builder; the SIZES, OFTEN and EXTRAS arrays hold the prices, the fit lines and the labels.
  - `components/ui/PostcodeForm.tsx` with `components/ui/areas.ts`: the postcode check and the six area rows.
- `style={{ '--len': N }}` = characters in that display line, spaces included: `FURROW` is 6.
- The postcode check takes the first one or two letters of what is typed and looks for a row in `components/ui/areas.ts` with the same `prefix`; the day shown comes from that row's `day`. Add or change areas by editing those rows; a prefix is one or two letters, such as SE or BN. The same rows render the list in the contact card.
- The box builder prices come from the arrays in `components/ui/BoxBuilder.tsx`, so a new size or extra needs an entry there and a matching price in the visible label.
- The six promises pair with the six arms of the asterisk by order: the CSS gives each promise its own view timeline and each arm its own animation by :nth-of-type (data-8b-fixed="6"), so keep six promises and six arms.
- The four grower cards are timed one by one in the CSS (data-8b-fixed="4"): each card shrinks and darkens on the timeline of the card after it.
- The asterisk, the dot grids and the star on buttons are inline SVG and CSS, not images: recolour them through the colour variables in `styles/` (lime is `--color-1`, near-black `--color-2`).
- Colours and fonts are variables in `styles/` (`template.tokens`): `--color-1` #c9e36b (nav bar and menu overlay, growers and promises grounds, the lime cards, the footer button and wordmark), `--color-2` #131512 (text, rules, the near-black buttons, grower and returns panels, recipes and footer grounds), `--color-3` #ffffff (box, boxes and questions grounds, the day and recipe cards), `--color-4` #c4c7be (secondary text on dark grounds), `--color-5` #5c6257 (secondary text on white); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (form, email, phone) and the Open Graph image and favicon in `app/layout.tsx` and `app/icon.svg`: real value in, attribute out; no value, remove the row.
- Start a box button in the top bar (`components/ui/NavBar.tsx`), the menu and the footer: now `#boxes`; owner's target: your sign-up or checkout URL.
- Build your box button in the opening: now `#boxes`; owner's target: your sign-up or checkout URL, or keep it on the builder.
- Check my postcode button under the box builder (`components/ui/BoxBuilder.tsx`): now `#contact`; owner's target: your checkout with the chosen size and extras, or keep it on the postcode check.
- How returns work link in the returns section: now `#faq`; owner's target: your returns page, or keep it on the FAQ.
- The postcode check (`components/ui/PostcodeForm.tsx`): reads the first letters against six areas and shows a day or a no; owner's target: your own delivery areas and days (`components/ui/areas.ts`), or a call to your delivery-area service in `onSubmit`.
- The form in the boxes section (fields `size`, `often`, `extra`) sends nothing; its submit is stopped in `BoxBuilder.tsx`. To send it, post the chosen values to the owner's service (Formspree or similar) there, or delete the form.
- The form in the contact section (field `postcode`) sends nothing; connect it in `onSubmit` of `PostcodeForm.tsx` or delete it.
- The name Furrow (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (23, Unsplash: opening 1, box 7, growers 4, day 5, returns 1, recipes 4, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Farms and growers: Hollow Lane Farm (Cranbrook), Wickham Fields (Rye), Ashdown Growers (Forest Row), Little Hoath (Ticehurst); Maya Okafor (twelve acres of heavy clay), Tom Ashby (four unheated tunnels), Ruth Penfold, Gerald Hayes ("forty-one harvests"); their quotes; the portraits are stock photos (box, growers).
- Scale and radius: "Twenty-seven growers", "within forty miles of the packhouse", "certified organic", "six electric vans" (growers, promises, day).
- This week's box: seven vegetables with varieties, farms and cut days (box); "The list changes every Friday", swaps of up to three things, order by Sunday midnight (box, footer, FAQ).
- Prices: Small £17 (one or two people), Medium £23 (three or four), Large £30 (five or more); fruit bag £6, six eggs £3.50, sourdough loaf £4.20; "Prices include delivery and the crate" (boxes).
- Delivery: one delivery day a week, Tuesday to Friday, vans between three and seven in the evening, the six area prefixes with their days, "By 19:00" at your door (day, FAQ, contact).
- The day's timetable: 05:00 cut, 09:00 washed, 12:00 packed, 15:00 on the road (day).
- Crates: "about forty trips" and what happens when one goes missing (returns, FAQ).
- Promises: no air freight, no gas heating, no plastic, growers set the price, picked the day it travels, "No contract and no minimum" (promises, FAQ).
- Certification: "Every farm we buy from is certified" and a licence number printed on the recipe card; "Certified organic produce from certified farms" (FAQ, footer). Put in your certifier and numbers.
- Recipes: four dishes with times of 20 to 50 minutes (recipes).
- Contact: email, phone, "1 Example Street, Cranbrook TN17 0ZZ", phones answered Monday to Friday 8 to 5 (contact, footer).
- Footer: "© 2026 Furrow Growers Ltd. Registered in England."; put in your legal name and registration.

## Known limits
- The postcode check and the box builder are demo code and send nothing; connect them to your own checkout and delivery data.
- The top bar hides while you scroll down and returns on scroll up, also with reduced motion on and in Firefox.
- The day section holds the screen (CSS sticky) for as far as the track overflows the screen width, which feels long on a phone.
- The CSS has rules for four grower cards and six promises only: under a fifth card the fourth would not shrink and darken, and a seventh promise would have no arm and stay dimmed while read.
- Section links jump straight to the section with no offset for the fixed top bar, so after a jump upward the bar can cover the top of the section.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, the scroll animations and the smooth wheel are off: the day steps sit in a grid, grower cards stack plainly, the asterisk shows all six arms with every promise at full strength, and the recipe cards sit in their grid. In Firefox the opening still loads in.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Furrow left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `tertiary` #c9e36b, `primary` #131512, `neutral` #ffffff, `on-dark-muted` #c4c7be, `secondary` #5c6257. Fonts: `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Footer.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__star`, `.m-btn-2__star`);
  - icon buttons: `.m-icon-btn`;
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`, `.m-surface-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
