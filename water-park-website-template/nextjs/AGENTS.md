# AGENTS.md: water park website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One page for a water park or leisure pool with rides, ticket prices, a season pass, evening sessions and a swim school. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). The scroll motion is CSS scroll-driven animation plus a small motion kit, with no animation library. Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts in `lib/motion/scenes.js` use:
  - opening: `.opening__word` `.opening__word-text` `data-8b-section` `.nav__logo`
  - zones: `.zones__water`
  - band: `.band__run` `.band__track`
  - lessons: `.lessons__lane` `.lessons__swimmer` `.lessons__num`
  - crew: `.crew__row` `.crew__photo`
- The interactive parts are React: the menu and the header logo tab in `components/sections/Nav.tsx` (`.nav__menu-btn`, `#menu`, `.menu__close`, `data-logo`), the Day ticket / Season band tabs in `components/ui/PassTabs.tsx`, and the `is-away` class of the opening in `components/ui/AwaySection.tsx`. Keep their ids and aria attributes.
- `style={{ '--len': '11' }}` = characters in that display line, spaces included: `what's in the water` is 19.
- The wordmark strap in the opening lands exactly on the nav logo tab: the opening scene measures the logo's box and writes --opening-x, --opening-y, --opening-scale and --opening-inset. Keep the nav logo and the opening wordmark the same text, and update `--len` (11 for Cannonball) on the opening and footer wordmarks when you rename the brand. The zones heading carries `--len` 19 for "what's in the water", and the zones scene writes the same value on its copy of the heading: change both if the heading changes.
- Three scenes build their moving parts in `lib/motion/scenes.js`, not in the JSX: zones adds a dry copy of the heading, crew adds the walking frame, and band, lessons and opening write measured values into custom properties. Edit text in the components, not the scripts, and keep the heading, strap, lane and portrait structure the scenes select.
- The opening cards carry their own travel in inline custom properties (`--opening-li-opening-card-translate-from-2` and `--opening-figure-opening-card-in-translate-to-2`); the card positions and sizes are set by nth-child rules, so keep five cards (the fifth hides on phones).
- The `--i` numbers come from the `data-8b-items` groups, so the ride sheets work for any count. After Dark has timing rules per list item for four hours, and the swim lanes and the lifeguard frame have scroll ranges written for four items: changing those counts means rewriting their scene CSS.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page ground, white sections, input fields, text on black, blue and navy), `--color-2` #0a0a0b (black grounds, the wordmark strap, button text), `--color-3` #ff4400 (the one warm accent: wordmarks, button fills, the header logo tab text, the season strap, After Dark times, lane numbers, rope lines, focus rings), `--color-4` #006bb8 (pool blue), `--color-5` #66666d (secondary text on light grounds), `--color-6` #f1f2f4 (quiet fills), `--color-7` #a3a3ab (secondary text on black and navy), `--color-8` #0b1e3a (dusk navy where After Dark begins), `--color-9` #e2e3e7 (hairlines on light grounds), `--color-10` #29292e (hairlines on the footer). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, social, email, phone, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Tickets button in the nav, Get a wristband button on the first screen, the buy a band link under Zones: now `#passes`; owner's target: the online ticket shop, or keep `#passes` if tickets are bought at the gate.
- Plan your visit link on the first screen and the plan the trip link under Zones: now `#visit`; owner's target: keep it, or a page with directions and opening times.
- Book a Friday button in After Dark: now `#visit`; owner's target: the booking page for the evening session.
- Buy online button in the Pick your band card (shared by both tabs, in `components/sections/Passes.tsx`): now `#visit`; owner's target: the ticket or membership checkout.
- Call the desk link in the Pick your band card, and the phone links in the FAQ and the visit block: now a `tel:` link to the placeholder number; owner's target: the real desk number.
- Book a trial button in the Swim school section: now `#visit`; owner's target: the swim school booking page.
- The party form in the visit block (fields `name`, `email`, `date`, `guests`) sends nothing: connect a form service or your own handler, or delete it.
- The name Cannonball (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (29, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- The ticket texts and prices of the two tabs are the `PASSES` array in `components/ui/PassTabs.tsx`; the menu links are the `LINKS` array in `components/sections/Nav.tsx`.

## Ask the owner for
All demo text, never to be invented:
- Opening hours, Friday late opening and the closed day (hours block, footer, menu, FAQ, After Dark)
- Prices: day ticket £24, under-12s £18, family of four £78, season band £89, under-12s £64, £12 a month, towels £1 (passes, FAQ)
- Season dates, March to the last weekend of October, and the pause allowance of eight weeks
- Number and names of rides and slides: twenty-two slides, the big four, the zone ride lists
- Ride specs: heights, lengths, the 18 metre trapdoor drop, waves up to 1.8 m, minimum riding heights of 1.2 m and 1.3 m
- Staff names, roles and notes, and the figure of forty lifeguards
- Water temperatures of 30 °C and 34 °C, hourly water tests and the roof opening policy
- Swim school classes, ages, class sizes, ten Saturdays and the badge
- Address, bus route 42, parking spaces and journey time from the station
- Perks of the season band: first-in half hour, plus-one Tuesdays in term time, lockers, tap payments
- After Dark: Fridays 19:00 to 23:00, over-18s only, DJ and the hour-by-hour programme
- Accessibility claims: step-free route, pool hoist, changing places room, free carer entry
- Party packages: up to twenty guests, a cabana, an hour on the slides and pizza
- Company name "Cannonball Water Park Ltd", phone number and email

## Known limits
- Scroll-driven animation needs a browser that supports it (Chrome and Edge, recent Safari); elsewhere nothing moves with the scroll and the page shows its finished static layout. With reduced motion on, the wordmark stays on its strap, the rides still stack as sticky sheets, After Dark lists four hours with photos and nothing is revealed on scroll.
- The menu overlay, the ticket tabs and the header logo tab need JavaScript. The FAQ works without it. The party form posts nowhere until you connect a form service.
- After Dark has CSS timing rules for exactly four hours, and the swim lanes and the lifeguard frame have scroll ranges written for four items; other counts need their scene CSS rewritten. The ride sheets take any count.
- Orange text on black is used for small labels (After Dark times, lifeguard roles); on white grounds orange appears only as thin lines, so check contrast if you change the accent or move it onto text.
- Rides stack as full-height sheets with minimum height 560px, and the After Dark stage needs about 640px of height; on very short screens these stages run taller than the screen.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Cannonball left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #ffffff, `night` #0a0a0b, `primary` #ff4400, `secondary` #006bb8, `caption` #66666d, `surface-light` #f1f2f4, `caption-on-dark` #a3a3ab, `tertiary` #0b1e3a, `hairline` #e2e3e7, `hairline-on-dark` #29292e. Fonts: `font-reddit-sans`, `font-kalnia`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/AfterDark.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn` (inside: `.m-btn__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__lines`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
