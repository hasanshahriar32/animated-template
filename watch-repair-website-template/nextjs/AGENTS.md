# AGENTS.md: watch repair website template (Next.js)

One-page website for a watch repair and restoration workshop that takes walk-in and mail-in work. Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). There are no client components: the menu is a native `popover`, the questions are `details`, the plan switch is two radios. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter`, `data-8b-off` and `data-8b-fixed`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not render such elements from state that changes their text or className.
- `style={{ '--len': ... }}` = characters in that display line, spaces included: `Main` is 4, `spring` is 6. The two halves of the wordmark in `Opening.tsx` and the closing wordmark in `Contact.tsx` carry them. If you rename the brand, split it again and update all four values.
- Counts the CSS is written for: seven steps (the runway is `calc((7 - 1) * 64vh)`), seven service rows with seven photos (paired by order, fourteen mark elements in the rows), three bench columns of two cards. Add or remove items only together with the matching CSS and marks.
- The open slots are two inline custom properties, `--open` and `--total`, on the ticks element in `Opening.tsx`, and text in the data element beside it. Change both.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #070707 (page ground, menu overlay), `--color-2` #f2f2ef (lit text, primary button), `--color-3` #a3a3a3 (quiet text, menu links, lower wordmark half), `--color-4` #000000 (black cards, panels, badges), `--color-5` #272727 (hairlines, rails, borders), `--color-6` #c4efa2 (the one accent: open slots, hover fill, focus rings, tags, form status), `--color-7` #7a7a7a (unlit words, service rows off the reading line, closed ticks), `--color-8` #151515 (fields at rest, photo backgrounds). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Book a bench slot (opening card, Single service plan): now `#contact`; the owner's online booking page, or keep `#contact` once the form is connected.
- Full service from price line (opening): now `#services`; keep, or a full price list page.
- Ask for a postal kit link (`Post.tsx`): now `#contact`; a postal kit request page.
- Start a plan and Ask for a quote (`Plans.tsx`): now `#contact`; a sign-up or enquiry page per plan.
- Call the bench and the phone link under the questions: a `tel:` link to the placeholder number; the owner's own.
- Email link in the contact details: a `mailto:` link to the placeholder; the owner's own.
- The repair ticket form (`components/sections/Contact.tsx`, fields `name`, `email`, `watch`, `fault`, `route`) posts to `#contact` and sends nothing: set a real `action` and `method` for Formspree or similar, or delete it.
- Privacy and Terms of repair (`Footer.tsx`): now `#contact`; the owner's pages.
- The name Mainspring (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (31, Unsplash: opening 2, bench 6, steps 7, services 7, team 3, post 4, plans 1, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and size: "since 1987", "One bench, three watchmakers, no counter staff".
- Prices: full service from £240, quartz from £45, crystal and dial from £60, water test from £35, case and bracelet from £90, vintage restoration from £450, pocket watches and clocks from £280; plans £240 or £340, £520 or £680 a year, £450 to start.
- Turnaround: three to five weeks for a full service, 2 to 5 days, 1 to 2 weeks, 4 to 8 weeks, "while you wait", "a quote in 48 hours", "started within a week".
- Staff: Ines Calder, Kwame Mensah and Arthur Lindqvist with roles, specialties and quotes; the portraits are stock photos and their alt texts name the people.
- Ratings and reviews: 4.9 out of 5, 640 reviews, 3,100 watches back on wrists, six named quotes with watch ages and rates.
- Guarantee and terms: two years after a full service, one year after a repair, exclusions, 72 hours of timing, a pressure test, old parts returned in a labelled bag.
- Postal terms: Special Delivery, insured up to £2,500, courier above that, the postal kit, next working day delivery.
- Bench log: six watches with ages, faults and results.
- Capacity: "3 of 8 slots open this week" with its ticks; "Collector's care" for up to six watches a year.
- Location and hours: Edinburgh, the address, Tuesday to Friday 10:00 to 17:30, Saturday 10:00 to 14:00, longcase clock visits in Edinburgh and the Lothians; the phone and email are placeholders.
- Walk-in rules: batteries, straps and water tests without booking, services by bench slot.
- Company line: "© 2026 Mainspring Watch Workshop Ltd, Edinburgh" and the footer links.

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers and reduced motion show the finished layout: steps as a list, the mail-in route as a grid, columns in place. The opening photo then stays full screen and still, and the menu bar keeps no solid ground.
- The ticket form sends nothing and the thank-you line stays hidden; the clock in the bar stays on 10:42.
- The seven steps and the mail-in route are long pinned stretches (about six times 64vh of scrolling); on a short screen the open step has little room for its text.
- The unlit words of the statements and the unlit service rows are grey until the scroll reaches them: check contrast if you lighten the page.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Mainspring left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #070707, `primary` or `on-surface` #f2f2ef, `secondary` #a3a3a3, `surface` #000000, `hairline` #272727, `tertiary` #c4efa2, `unlit` #7a7a7a, `field` #151515. Fonts: `font-mozilla-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__icon`);
  - icon buttons: `.m-iconbtn` (inside: `.m-iconbtn__bar`);
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
