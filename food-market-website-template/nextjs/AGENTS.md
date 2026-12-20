# AGENTS.md: food market website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). There is no client state to maintain: the menu is a native popover and the questions are `details` elements. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter`, `data-8b-off`, `data-8b-box` and `data-8b-copies`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i`/`--n` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: the three slab rows in the first screen (39, 37 and 36), `One long` is 8, `table` is 5, `hello@moonbite.example` is 22. Update the number when you change the text.
- Counts the CSS fixes: the zones runway height is written for four corners and the index lists the same four names (add or remove a corner and change both). The runtime reads `data-8b-box` on the lineup track and the code board and `data-8b-copies` on the quote track.
- Colours and fonts are variables in the tokens in `styles/`: `--color-1` #00241a (night ground and dark text), `--color-2` #f2f4e1 (pale lime cream), `--color-3` #ee5d36 (the loud accent). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata, the licence header and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (email, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Plan your visit, See this weekend's stalls, Meet the stalls and Get directions: now anchors (`#visit`, `#lineup`); keep them or point them to the owner's map or directions page.
- Buy a card and Hold a bench (`components/sections/Passes.tsx`): now mailto links with the subjects "Taster card" and "Group bench"; the owner's ticket shop or booking page goes here.
- Apply for a pitch: now `#trade`, the form in `components/sections/Visit.tsx`.
- The trader form (fields `name`, `email`, `kind`, `dish`) has no action address: the browser checks the required fields and reloads the page, with no thank-you line. Connect a form service (Formspree: `action` plus a `fetch` POST of `new FormData(form)`; Netlify: `data-netlify`) or delete it. Moving it to a client component with state is the way to add a thank-you or error line.
- Instagram, TikTok and Newsletter patches in `components/sections/Footer.tsx`: the owner's profiles and mailing list sign-up.
- The name Moonbite Night Market (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (20, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Market: a weekend street food night market on Lot 9 under the Arches Road viaduct, "forty stalls", "twelve cuisines", "since 2019", "two hundred seats", about half the stalls with a vegan dish.
- Hours: Friday and Saturday 5pm to midnight, Sunday 4pm to 10pm; last orders 11:30 (Sundays 9:30); children until 9pm; entry always free.
- Stalls: Ember & Bone, Noodle Hands, Luz Taquería, Steam Room, Bao Down and Churro Riot with their dishes, "From £N" prices and zones.
- Zones: Fire Row (twelve grills), Noodle Alley (covered), Sweet Corner, The Arches (two bars, a DJ on Saturdays) with their chips.
- Prices and tickets: Taster card £20 (five tokens, one soft drink, Friday to Sunday), Group bench £15 (eight seats for two hours, deposit back as bar credit, Fridays and Sundays only), 10p off with your own box.
- Stories: Mama Wu's (Wu Lian) and Smoke Signal (Dele); the photos are stock images of other people.
- Quotes: six overheard lines with places and days; they are invented and must be replaced with real ones.
- Trading: new traders get a Thursday trial and a pitch for a month, a quarter of the lot changes every month, applications are read on Monday and answered within a week.
- Transport and access: trains to Arches Road station, buses 12, 40 and 86, bike racks, step-free access, accessible toilets, a quiet bench under arch 3, no parking.
- Policies: card only, dogs on leads, an allergen sheet at every counter, green circle for vegan dishes, closing only for high winds with a notice by 3pm.
- Contact: the market email is a placeholder; the footer copyright "© 2026 Moonbite Night Market. Lot 9 is a car park the rest of the week."

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. In older browsers, with reduced motion or with JavaScript off the page shows the finished layout: the lineup is a grid, the zones a list, the code stickers a grid, the quotes a grid, and the opening intro, its loops and the smooth wheel stop.
- Without JavaScript the bar does not hide on scroll and a click on a menu link does not close the full-screen menu (its close button does).
- The lineup and the zones are sticky stages one screen tall; on a short screen, such as a phone held sideways, a card or a zone panel can be cut off, since the zones panels clip what does not fit.
- Dark text on the vermilion accent is fine, but pale lime text on vermilion is meant for 24 px and up only; keep small text on the accent in the dark green.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than the versions above shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Moonbite Night Market left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` #00241a, `secondary` #f2f4e1, `tertiary` #ee5d36. Fonts: `font-savate`, `font-asta-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`);
  - icon buttons: `.m-iconbtn`;
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
