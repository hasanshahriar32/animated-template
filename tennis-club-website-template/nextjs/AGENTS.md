# AGENTS.md: tennis club website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of the template is the reference for how the page looks and behaves.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and every other `data-8b-*` attribute: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration). Motion runs only with no reduced-motion preference, scripting on and support for scroll-driven animations; the runtime checks the same.
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': '9' }}` = characters in that display line, spaces included: `Kiln Lane` is 9, `On red since 1962` is 17. The club name is set as display type in the opening h1 and the footer mark; update the number with a new name.
- The members section (`Voices.tsx`) keeps exactly four cards: the CSS rules of its scene address cards one to three by position. For more or fewer cards, add or remove those rules too.
- The courts and clubhouse motion read measured sizes that the runtime writes through `data-8b-box` attributes into custom properties (for example `--ct-track-w`, `--clubhouse-m1-x`). Keep those attributes on the same elements.
- The month cards (`Season.tsx`) sit in three columns by position, so keep their number a multiple of three.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #0b0b0a (page ground), `--color-2` #f5f5f3 (text on dark, light cards, contact panel), `--color-3` #df6234 (the one accent: second opening screen, members section, button fill, labels, the glow over the first photo), `--color-4` #9d9d98 (secondary text), `--color-5` #5a5a56 (labels and placeholders on light cards), `--color-6` #1b1a18 (dark fill behind photos). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata, the license header (its copyright notice is the one condition of the MIT license) and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (email, phone, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book a trial hit buttons (`Nav.tsx`, the phone menu, `Opening.tsx`): now `#contact`; the owner's booking page or court-booking app URL, or keep the contact form.
- Become a member button (`Opening.tsx`): now `#membership`; the owner's online joining form URL, or keep the price list.
- Ask about joining button (`Membership.tsx`): now `#contact`; the owner's joining or waiting-list form URL.
- The contact form in `components/sections/Contact.tsx` (fields `name`, `email`, `interest`, `message`) has `action="#contact"` and sends nothing, and the `data-sent` thank-you line is not shown. Point the action at the owner's form service (Formspree, Basin, your own) or handle the submit in a client component, or delete the form.
- Email and phone links in the contact panel: a mailto and a tel link with placeholder contacts.
- The name Kiln Lane Tennis Club (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (20, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding story and size: "fired bricks for ninety years", "the kilns went cold in 1962", "On red since 1962", "640 members from five years old to eighty-seven".
- Courts: eight crushed-brick courts and two covered acrylic courts, one practice wall, the court names, "a grass bank that seats sixty".
- Opening times: courts daily 7:00-22:00, coaching, juniors, league, social evening, floodlights until ten from September to March.
- Prices: Full adult £420, Off-peak £260, Junior £95, Family £890 a year, Winter £150 a season, "£15 off your first year", "No joining fee in April".
- Membership rules: six guest passes, off-peak hours, Winter booking fourteen days ahead, the waiting list for Full adult places.
- Booking rules: the club app "up to seven days ahead, fourteen in winter", two walk-on courts free every evening.
- Calendar: top-dressing, opening day, the summer ladder, club championships in July, the floodlit league, covered play November to February.
- Coaches: Tomasz Wierzbicki, Hana Okafor, Dev Malhotra, "four accredited coaches"; the photos are stock photos.
- Members: Gordon Pryce, Amara Lewis, Joel Brennan, Mei Tanaka and their quotes; the portraits are stock photos.
- Clubhouse: bar and kitchen hours, the terrace, shoes sold and lent.
- Trial hit: "an hour on court with a coach and a member" and the reply promise "within a working day".
- Place, address and contacts: Leeds, "1 Example Street, Leeds LS1 0ZZ", the placeholder phone and email, "run by its members".
- Footer: "© 2026 Kiln Lane Tennis Club": put in the legal name.

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout without it; the court cards then scroll sideways by hand.
- The phone menu is a native popover and the FAQ uses details elements, so both work without React; a tapped menu link scrolls the page behind the full-screen menu, which stays open until its close button is pressed. The bar's hide on scroll needs the runtime; the smooth wheel scrolling and the bar's blurred dark ground need the scroll motion.
- The programme rows are tall on purpose (about one and a quarter screens each), so on a short phone screen the section is a long scroll.
- The outline word behind the court cards is decorative and low in contrast; the fonts and photos load from external servers (Google Fonts, Unsplash), so replace the photos before launch.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than Chrome 138 shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Kiln Lane Tennis Club left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #0b0b0a, `on-surface` #f5f5f3, `primary` #df6234, `secondary` #9d9d98, `tertiary` #5a5a56, `neutral` #1b1a18. Fonts: `font-radio-canada-big`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Membership.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__bar`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
