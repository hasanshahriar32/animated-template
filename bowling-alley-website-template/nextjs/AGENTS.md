# AGENTS.md: bowling alley website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page website for a bowling alley or entertainment venue with leagues, a kitchen and bar, glow nights and party bookings. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The original is the pure HTML and CSS version of this template; this project looks and behaves like it.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use: `.nv-bar` `.nv-menu` `.nv-close` (`components/sections/Nav.tsx`), `.ct-form` `.ct-status` (`components/ui/ContactForm.tsx`), `.pt-track` (parties scene), `.ft-word` (footer scene).
- `style={{ '--len': '7' }}` on the footer wordmark = characters in it: `Pinfall` is 7. The footer scene splits the word into letters from its text, so change the word in `components/sections/Footer.tsx` and the letters follow.
- The leaderboard's sort is fixed in CSS keyframes for six rows of the current height (by `:nth-of-type`): each row's starting offset is in pixels. Changing names and scores is safe; a seventh row or a different starting order needs new keyframes.
- The kitchen scene pairs photos 2 to 4 with menu groups 2 to 4 through `:nth-of-type` rules (photo 1 shows from the start); keep four `.kt-photo` images and four `.kt-group` blocks, or add matching rules.
- The glow section is driven by one registered custom property, `--gl-night`; the balls, stamp, icons, brush scribbles (SVG filter `#brush`, paths with `pathLength` 1), the dashed ring and the colour washes are CSS and SVG, not images: recolour them through the variables in `styles/` and keep the filter and `pathLength`.
- Colours and fonts are variables in the tokens file in `styles/` (`--color-1` to `--color-12`); body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (email, phone, form) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Book a lane (top bar, opening, menu overlay), Gift cards, Join a league, Plan a party, Book a glow lane, Book rookie hour and the Book now stamp in the footer: now `#contact`; the owner's booking, gift card, league or party URL, or keep them on the form.
- Menu items (the lane-side kitchen): text only, no links; link a menu PDF or ordering page if wanted.
- The form (`components/ui/ContactForm.tsx`, fields `name`, `email`, `date`, `group`, `message`) sends nothing: it checks the fields, shows the thank-you line and resets. Post `new FormData(form)` to the owner's service (Formspree or similar) in its `onSubmit`, or delete the form.
- The name Pinfall Lanes (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (14, Unsplash): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Venue size and prices: "Sixteen lanes, eight with bumpers", "From £6.50 a game, shoes included", Glow Fridays "£9 a game".
- Opening hours: the kitchen "until 11pm, every day" and the bar "until 1am Friday and Saturday" in the opening tiles, against the hours in the contact section.
- Leagues: Monday Rookies (Amara Okoye), Wednesday Hooks (Callum Reid), Saturday Juniors (Frank Mallory), with times and ages; the portraits are stock photos.
- Menu: twelve dishes with names, prices and notes, "Furnace pale ale" from "the brewery two streets away", ordering from the lane screen.
- Glow Fridays: 9pm to 1am, DJ Kwame, over-18s.
- Leaderboard: six names, scores, lanes and days, and the perfect 300 promise.
- Party packages: Kids' parties from £14.50 a child, Office socials from £28 a head, Big birthdays from £24 a head, Lane takeover from £1,900 a night.
- Rookie hour: Sundays at 11am, forty minutes with a coach, two games, £8 with shoes.
- FAQ promises: shoe sizes, under-18s until 9pm, locker £30 a season, step-free access and wheelchair ramps.
- Booking terms: "We hold every booked lane for fifteen minutes", "The desk replies within a day".
- Contact: email, phone, "1 Example Street, Sheffield S1 0ZZ".
- Footer: "© 2026 Pinfall Lanes"; put in the legal name.

## Known limits
- Without CSS scroll-driven animation support (Firefox today) and with reduced motion, nothing animates and smooth wheel scrolling is off: headings and tile words show at rest, the glow section stays dark, the leaderboard shows rank order and the party panels sit in a grid. The top bar still hides on scroll down, and hover fills still run.
- The four dish photos are stacked in one disc, so whenever the motion is off only the cocktail shows.
- The contact form is a demo and sends nothing.
- The parties section holds the screen for as far as its row of panels overflows the screen width, which feels long on a phone.
- The opening hours in the tiles and in the contact section do not agree; make them match your times.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Pinfall Lanes left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` or `on-primary` #15130c, `primary` #ffd23f, `accent-red` #c8381f, `on-surface` #fffdf5, `secondary` #b9a2f5, `sky` #8ccbe6, `tertiary` #f28a2e, `wash-purple` #8a55e0, `wash-green` #23a26b, `wash-blue` #3d7be0, `surface-raised` #211e15, `outline` #3d3828. Fonts: `font-bricolage-grotesque`, `font-radio-canada-big`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`, `.m-btn-2__label`, `.m-btn-3__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - badges and tags: `.m-badge`, `.m-pill`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
