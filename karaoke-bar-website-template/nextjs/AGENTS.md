# AGENTS.md: karaoke bar website (Next.js)

One-page website for a karaoke bar with private rooms, a main stage and a drinks menu, for groups, parties and regulars. Next.js (App Router, TypeScript, static export). The scroll motion is CSS scroll-driven animations plus a small motion kit in `lib/motion/`. The only script is `lib/motion/runtime.js`, started by `components/Motion.tsx` after hydration. The phone menu is a native `popover` and the questions are native `details`, so no section needs client state. The pure HTML and CSS version of the same page is the reference for how it must look and behave.

## Files
- `app/layout.tsx`, `app/page.tsx`: page shell, metadata and the section order.
- `components/sections/*.tsx`: one server component per section (Nav, Opening, Rooms, Climb, Chart, Stage, Bar, Parties, Reviews, Key, Faq, Contact, Footer).
- `lib/motion/runtime.js`: the motion kit and scene scripts.
- `styles/` and `app/globals.css`: the CSS, in its original order inside the cascade layer `template`. New CSS goes inside `@layer template.sections { ... }`.
- `public/`: photos and icons.
- Build with `npm run build`; the static site is written to `out/`.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part`: the styles and the animation read them.
- Every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`, `data-8b-split`). The motion runs only with motion allowed and scripting on, and the script checks the same. Items ordered by `--i` follow their group. Do not render these elements from state that changes their text or `className`: the kit rewrites them.
- `style={{ "--len": N }}` is the number of characters in that display line, spaces included: `Key Change` is 10. Change it with the name, in the first screen and the footer.
- The staff (7 lines) and the climb (4 steps) are tied to their styles: keep those counts or edit the scene together with the markup. The songbook rows can be added or removed.
- The three contact photo columns carry inline custom properties that set how far each column opens at each beat. The headings carry `data-8b-split="words"` and `data-sing-from`; the level photos, the chart marks and the hidden mark in the nav (it turns the bar white) carry `data-8b-motion` and `data-8b-enter`.
- The red, black, white and greys come from the six colour variables in `styles/` (`--color-1` white, `--color-2` #0b0b0b, `--color-3` #ec0000, `--color-4` #8a8a8a, `--color-5` #5a5a5a, `--color-6` #efefef). Recolour through those, not in single rules. Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `CREDITS.md`, `LICENSE` (its copyright notice is the one condition of the MIT license) and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row.
- Book a room buttons (`Nav.tsx`, `Opening.tsx`, `Footer.tsx`): now `#contact`; use the owner's booking page or keep `#contact`.
- Ask for the full songbook link (`Chart.tsx`): now `#contact`; use a PDF or page with the song list.
- Plan a birthday, Plan a send-off and Plan the party links (`Parties.tsx`): now `#contact`.
- Booking form (`Contact.tsx`) and subscribe form (`Footer.tsx`): `action="#"`, they send nothing. Connect them to a form service or booking endpoint; fields are `name`, `email`, `phone`, `date`, `time`, `room`, `notes` and, in the footer, `email`.
- The name Key Change (any letter case), the favicon in `app/icon.svg`, the title, meta description and og tags in `app/layout.tsx`.
- Photos (21: opening 4, rooms 4, climb 4, stage 1, bar 2, parties 3, contact 3): `src`, `width`/`height` to the ratio, `alt`, and `CREDITS.md`.

## Ask the owner for
All demo text, never to be invented:
- Location and hours: "1 Example Street, Leeds LS1 0ZZ"; open "Mon to Thu 5pm to 1am, Fri and Sat 3pm to 3am, Sun 3pm to midnight" (contact, footer; the phone menu says open from 5pm every day).
- Rooms: four rooms with sizes and prices (The Booth, The Velvet, The Neon, The Ballroom). The first screen and the title say eight private rooms, which does not match the four shown.
- Song library: "sixty thousand songs", "three hundred songs the band knows by heart", remotes that change the key by three semitones.
- Weekly programme: seven nights with names and times, a live band on Thursday at 9pm, "requests till three" on Saturday.
- Songbook: eight song titles, artists and play counts, and which four have a key change. These are invented figures.
- Prices: drinks and food, and party packages from £26, £32 and £38 a head with inclusions.
- Booking terms: hour and half-hour steps, confirmation within the hour, the room held for fifteen minutes, a playlist sent up to a day before.
- Age rules, food and drink promises, room equipment (faq, rooms, bar, footer).
- Reviews: five invented quotes that must be replaced with real ones.
- Company and contacts: "© 2026 Key Change Leeds Ltd.", the phone 0113 000 0000 and the two example email addresses.
- Newsletter promise: "New songs land every Monday".

## Known limits
- Both forms send nothing and show no thank-you or error line. With `action="#"` a submit reloads the page.
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers and reduced motion show the finished layout with the opening, climb and key sections as plain stacked blocks. The questions and the Menu and Close buttons keep working. The top bar then stays transparent.
- The hide-on-scroll bar and closing the phone menu when a link is tapped need JavaScript; smooth wheel scrolling runs only with a mouse and the scroll motion.
- While heading words are still grey in the sing effect, the grey has about 3.4 to 1 contrast on white; check it if you change sizes.
- The climb and key sections hold a 100svh stage in tracks of 330svh and 250svh. Test both in landscape on a phone.

## Check
`npm run build` passes; 375 and 1440 px, reduced motion on, console clean; `data-8b-placeholder` and Key Change left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `secondary` or `on-surface` or `night` #0b0b0b, `primary` #ec0000, `tertiary` or `unsung` #8a8a8a, `caption` #5a5a5a, `neutral` #efefef. Fonts: `font-bricolage-grotesque`, `font-radio-canada-big`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3`;
  - text links: `.m-link`, `.m-link-2`, `.m-link-3`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
