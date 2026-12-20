# AGENTS.md: towing company website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for a towing and breakdown recovery company. The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. There are no client components: the menu is a native `popover` and the questions are `details`.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-box`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` there is for it) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not render such elements from state that changes their text or className.
- `style={{ '--len': '5' }}` on the first-screen wordmark = characters in the name: `Winch` is 5. Change it with the name.
- Postcode checker and contact form carry their messages in template elements with `data-state` values (found, outside, invalid; sent, missing). Keep the names and the {town}, {minutes}, {code} and {name} placeholders if you wire the forms up.
- Counts the CSS depends on: services five rows and five photos (photo 2 to 5 open with row 2 to 5), fleets five grid cells, callout four steps. Plan rows may be added or removed if each keeps a `data-plan` of 1, 2 or 3, but the table keeps three plan columns.
- Colours and fonts are variables in `styles/tokens.css`; body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, form, email): real value in, attribute out; no value, remove it.
- Call 24/7 button (`Nav`), the call link in `Opening` and the large phone link in `Contact`: now tel: links to the demo number; the owner's dispatch number.
- See what we fix (`Opening`): now `#services`. Ask for a fleet quote (`Fleets`): now `#contact`; the owner's fleet enquiry page or mailto. Join Winch (`Plans`): now `#contact`; the owner's sign-up or payment page.
- Email links in `Contact` and `Footer`: the owner's mailto address.
- The forms in `Opening` (field `postcode`) and `Contact` (fields `name`, `reach`, `topic`, `message`) send nothing, as in the pure HTML and CSS version. Post `new FormData(form)` to the owner's service (Formspree or similar) from a client component, or delete them.
- The name Winch (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags in `app/layout.tsx`.
- Photos (19, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Coverage and size: "West Yorkshire", "fourteen crews", the twelve towns with postcode areas, arrival times of 28 to 52 minutes per town, an average of 38 minutes, the checker's "about {minutes} minutes" message.
- Prices: call-out £145 and £190, plans Kerbside £6, Recovery £11, Anywhere £17 a month, "free for the first three days" in the yard; plan contents, the tow and courtesy car on the top plan, "any month you like".
- Timings: minutes 0, 4, 38 and 70 of a call-out; job times of 20, 25, 30, 60 and 45 minutes.
- Claims: "Four in five call-outs end with you driving away", a person in the Leeds control room, a text with the truck's position.
- Towing terms: flatbeds up to 3.5 tonnes, motorbike cradle, three passengers and a dog, child seats, thirty garages, the locked yard in Armley; electric cars on a flatbed with a mobile charger.
- Crew: Tom Haigh, Gary Booth, Minh Tran and Adi Pratama with their years (the portraits are stock photos, their alt texts describe them).
- Six driver quotes with first names, towns and jobs; the fleet offer and its trades.
- Contact: phone 0113 000 0000, help@winch.example, "Unit 1, Example Yard, Armley, Leeds", opening hours, "within one working day".
- Company: "© 2026 Winch Recovery Ltd, registered in England." and the regulation line (remove it if it does not apply).

## Known limits
- Without scroll-driven animation support, with reduced motion or without JavaScript the page shows its finished layout without the scroll motion. The questions, hover effects and the menu overlay still work.
- The top bar turns dark only when the scroll motion runs; elsewhere it stays transparent with dark links.
- The call-out and fleet scenes use one-screen sticky stages: check them at 375 px and in windows under 600 px high.
- The sliding quote row holds on hover or focus but not on touch.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser without scroll-driven animations shows the static layout; console clean.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` #f2f45a, `on-surface` or `ink` #1a1a18, `surface` #ffffff, `neutral` #f1f1ef, `secondary` #9a9944, `field` #e5e5e2, `caption` #5b5b56, `caption-dark` #a9a9a0. Fonts: `font-matangi`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__icon`);
  - icon buttons: `.m-icon-btn`;
  - text links: `.m-link`, `.m-link-2` (inside: `.m-link__label`, `.m-link__arrow`);
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`).
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
