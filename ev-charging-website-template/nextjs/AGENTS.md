# AGENTS.md: EV charging website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for an electric vehicle charging network. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of this template is the reference for how the page looks and behaves.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-enter`, `data-8b-off` and `data-8b-fixed`: the CSS and the motion runtime read them. Items ordered by `--i` follow their group.
- `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration) and the motion switch in `app/layout.tsx`. Motion runs only where CSS scroll-driven animations are supported and reduced motion is off.
- The runtime edits the DOM: `is-in` classes, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children, copies of the bay dot. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': ... }}` = characters in that display line, spaces included: `Plug in.` is 8, `plug—stop` is 9. The wordmark is split by a long dash in `Nav` (plug and stop) and in the footer (`.ft__mark`, `--len` 9, the character count of the whole word, sizes it to fill the tile); the contact heading "Plug in." has `--len` 8 for the same reason. Update the numbers when you change the words.
- The bay matrices are one dot that the runtime copies (`data-8b-copies`: 39 in the hubs tile, 239 in the network). The count is the number of dots minus one; keep the aria-label count in step, and the `--cols` and `--rows` of the matrix in the section CSS (5 by 8 in hubs, 16 by 15 in the network, 12 by 20 on phones). `--share` and `--seed` in hubs set how many dots light and in what order.
- The network loads come only from the network-load keyframes in the scene CSS, one stop per hour. Change a load or add an hour there.
- The driver tabs are radio inputs `dr-t1` to `dr-t4` with quotes `dr-p1` to `dr-p4`, switched by one CSS rule per pair. A fifth driver needs a new pair and a new rule. The hosts photo slats take their heights from six `nth-of-type` rules in the scene CSS; the photo count of six matches them.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #161719 (page ground, dark text on orange, secondary buttons, the Most chosen badge), `--color-2` #212225 (module panels, nav bar, footer tiles), `--color-3` #2c2c2f (raised fields: inputs, badges, meter track, FAQ plus boxes), `--color-4` #e3dbd8 (main text on the dark grounds), `--color-5` #fa6e43 (the one accent), `--color-6` #a19fa8 (secondary text, captions, placeholders), `--color-7` #4a4a52 (unlit dots, hairlines, field outlines). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata, the license header notice and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, phone, email): real value in, attribute out; no value, remove it (no image: drop `og:image` in `app/layout.tsx`, set `twitter:card` to `summary`).
- Find a hub buttons (`Nav`, `Opening`): now `#towns`; the owner's live charger map or hub finder URL.
- Join Plus, Talk to us (`Plans`): now `#contact`; the membership sign-up page or app store link, the fleet sales page or booking calendar, or keep the contact form.
- Book a site survey (`Hosts`): now `#contact`; the survey booking calendar, or keep the form.
- Search every hub link (`Network`): now `#towns`; the live availability map.
- Privacy and Terms links (`Footer`): now `#footer`; the owner's policy and terms pages.
- The three forms (`Towns` field `q`, `Contact` fields `name`, `email`, `topic`, `message`, `Footer` field `email`) send nothing. Add an `action` to a form service (Formspree or similar) and post `new FormData(form)` first, or delete the form.
- The name Plugstop (any letter case), the favicon `app/icon.svg`, title, description and Open Graph tags.
- Photos (13, Unsplash: opening 2, hubs 4, how 1, hosts 1, drivers 4, footer 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and size: "Founded in Leeds, 2021", "38 towns, 412 bays, one price per kWh", "412 rapid bays", "four more by spring", the meta description.
- Charging claims: "Up to 300 kW", "About 100 miles back in ten minutes", "Tap to pay", "No app, no account"; charge times of eighteen to thirty-five minutes at 150 kW, CCS and CHAdeMO connectors, Type 2 on kerbside posts.
- Hub types: bay counts and power for Forecourt, Kerbside, Depot and Destination.
- Tariffs: Pay as you go 69p per kWh, Plus 52p and 7 pounds a month, Fleet 47p and 4 pounds a month per vehicle; "Prices include VAT"; the idle fee of 20p a minute after fifteen minutes at 100%.
- Network figures: the six hourly loads and descriptions, reporting every thirty seconds, a fault off the map within a minute, an engineer inside four hours.
- Live availability: five hubs with free bay counts and the new Kirkstall hub card.
- Host terms: the fifteen-year lease, who pays for grid connection, build, insurance and upkeep, the share of every kWh paid monthly, the free site survey, dwell time of twenty to forty minutes.
- Bookings and safety: bookable kerbside and depot bays, first come first served forecourt bays, lighting, cameras and the help button.
- Reviews and rating: the four driver quotes with names and jobs, "Rated 4.8 out of 5 by 3,100 drivers".
- Places: the 20 towns in the four rows, the example postcode LS5 0ZZ, the hub names, the head office address.
- Contacts: help line, hello and sites email addresses, the reply time and the form thank-you lines.
- Footer: the copyright line with the legal name and registration number, "one email a month when new hubs open".

## Known limits
- The three forms have no handler and show no status line: the browser checks the required fields and email format, then reloads the page with the entries in the address bar and sends nothing.
- Without scroll-driven animation support, with reduced motion or with JavaScript off, the page shows its finished layout: the opening stays a held screen then an accent screen, the bay matrices show unlit dots, and the town rows wrap as text. With reduced motion the nav still hides on scroll and hover transitions run. Without JavaScript the nav does not hide, and the Menu overlay stays open after a link is tapped until Menu or Esc closes it; the FAQ and driver tabs work.
- Some counts are fixed by the CSS: the hubs bento places four hub tiles and the accent tile by named grid areas, and the how section lays out four steps in four columns with the bar marked in quarters.
- The opening holds one screen with a photo behind the text and the second screen rises over it; on screens shorter than 600 px it keeps a 600 px minimum height, and the new-hub card is hidden below 1024 px.
- The orange accent text on the dark grounds reads well, but the outline of the contact heading is thin until the scroll fill covers it, and the grey secondary text is smaller on phones.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser without scroll-driven animations shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Plugstop left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #161719, `surface-module` #212225, `neutral` #2c2c2f, `on-surface` #e3dbd8, `primary` or `accent-orange` #fa6e43, `secondary` or `caption` #a19fa8, `tertiary` or `hairline` #4a4a52. Fonts: `font-national-park`, `font-mozilla-text`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`;
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`, `.m-surface-2`;
  - badges and tags: `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
