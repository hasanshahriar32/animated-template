# AGENTS.md: sauna website template (Next.js)

One-page website for a sauna and bathing house or day spa with a lake, timed passes and a booking request form, as a Next.js 16 project: App Router, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-fixed`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use:
  - `arrival`: `.op-first`
  - `day-light`: `.dy-hours`
  - `house-slats`: `.m-photo`
  - `passes-hours`: `.ps-board` `.ps-axis` `.ps-pass` `data-from` `data-to`
- Selectors the interactive parts use: `.hd-menu`, `#menu`, `.mn-close` (`components/ui/SiteHeader.tsx`), `.op-veil` (`components/ui/ArrivalSection.tsx`), `.vs-form` with `.vs-status`, `data-ok` and `data-error` (`components/ui/RequestForm.tsx`).
- `style={{ '--len': '5' }}` = characters in that display line, spaces included: `Water on the stones.` is 20, `A breath of heat` is 16, `rolls off the ceiling` is 21, `and the room` is 12, `goes quiet.` is 11, `Brume` is 5.
- Each sauna row's line has two lengths, both written as inline custom properties in `components/sections/Saunas.tsx`: `--cut` is 100 minus the temperature's `value` in percent (the line at rest), and `--saunas-span-sa-line-clippath-to-2` is the same number (the line while the motion plays). Change both, keep values between 0 and 100, and keep the visible text in step.
- The passes read `data-from` and `data-to` (hours on a 24-hour clock, axis 08 to 22) for the marker scene, and `--from` and `--to` in `components/sections/Passes.tsx` (those hours minus 8) for the bands. The axis labels are separate text.
- The rest, round and day photos are stacked layers (heat over cold over rest; morning under night) moved by their scenes, so replace them with photos of the same shape and keep the order. The three small photos on the second screen rise by distances written in the arrival scene styles; their `data-depth` attributes are not read.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #0b0906 (page ground, the menu overlay, the solid header), `--color-2` #dcd8d1 (body and heading text, button borders and hover fills, focus outlines, fog patches), `--color-3` #9a948a (section rails, field labels, captions, small notes), `--color-4` #2b2620 (hairlines, borders of the form panel and menu button), `--color-5` #d0703f (copper for heat: hot readings, step meta, line ends, the lit hour, open pass bands, the pass marker), `--color-6` #8fb2b8 (lake blue for cold readings and the start of the temperature lines), `--color-7` #15120e (the request form panel, photo placeholders, dropdown option backgrounds), `--color-8` #091114 (cold end of the sauna section's ground), `--color-9` #1b0d07 (hot end of the sauna section's ground); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove the row.
- Book a day buttons in the bar, the opening and the footer, the Come and see it link in the house section, and the pass links Book a morning, Book a full day and Book an evening: now the `#visit` anchor (the request form); owner's target: the online booking page, or keep `#visit` once the form is connected.
- The form (`components/ui/RequestForm.tsx`, fields `date`, `guests`, `pass`, `name`, `email`, `note`) sends nothing: it checks the required fields, shows the thank-you or error line and resets. Post `new FormData(form)` to the owner's service (Formspree, Netlify Forms, your own endpoint) in `submit()`, link to a booking system, or delete it.
- Instagram link in the footer: now https://instagram.com/; owner's target: the Instagram profile, or remove it.
- Phone and email links in the contact details and the footer: now `tel:` and `mailto:` placeholders; owner's target: the real phone number and email address.
- The name Brume (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (20, Unsplash: opening 5, ritual 3, rooms 4, statement 1, lake 1, schedule 2, kitchen 3, house 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Passes and prices: Morning 08:00-12:00 £38, Full day 08:00-22:00 £64 including lunch, Evening 17:00-22:00 £42 (passes, form options); every pass includes a robe, towels, all four saunas, the lake and tea.
- Menu prices: soup £9, smoked trout £14, rye and butter £5, birch-leaf tea £3, sea-buckthorn tonic £4 (`Table.tsx`).
- Temperatures and capacities: lake 4-16 °C, herb steam 48 °C with 10 seats, window sauna 80 °C with 14 seats, smoke sauna 95 °C with 8 seats; the readings Sauna 86° and Lake 7° (opening, footer, rooms). The hero and the passes say four saunas, while the rooms list three heated rooms and the jetty: make them agree.
- Hours and closures: daily 08:00-22:00, smoke sauna Thursday to Sunday from 15:00 heated for six hours, closed 24-25 December; the day's timetable (opening, rooms, schedule, contact, footer).
- The lake: Ellery Water, springs-fed, ladder depth 3.5 m, a 64-metre boardwalk, an ice channel from December to March, a lifeguard at weekends.
- Getting there: forty minutes by train from the city to Holm, a shuttle of six minutes or a shore path of twenty-five, parking for twelve cars.
- Address: "Example Lane 1, Holm, on Ellery Water" (contact, footer, menu overlay); the phone +44 20 0000 0000 and hello@brume.example are placeholders.
- Rules and policies: no phones past the changing room, mixed bathing except women-only Tuesday evenings, under-16s free with an adult on weekend mornings, gift cards valid for a year.
- Hosted rounds: a host walks first-timers through the round at ten and at three; the sauna masters pour every twenty minutes with birch, mint or tar.
- Health advice: pregnancy and heart conditions should ask a doctor first (`Questions.tsx`).
- Company facts: "Ten years on", the Brume Baths name in the copyright, and charred larch, alder and aspen, wood from the owner's forest.
- Food sources: a smokehouse, a baker in the village who sends bread at seven, pickles from the cellar.

## Known limits
- Counts fixed in CSS: the round has three steps and three photos (`data-8b-fixed`), the passes board three passes (`data-8b-fixed`), and the statement's five lines are each timed by their own `:nth-of-type` rule in the steam-wave scene, so a sixth line would not swell.
- The form does not send anything yet.
- While the motion runs, the opening, the round and the day use held stages (CSS sticky) with layers tied to the scroll (fog, photos, tints) and a 100vh stage, so on very short windows the held frame can crop its photo.
- Without scroll-driven animation support (Firefox today) the scroll scenes, the reveals and the smooth wheel are off and each section shows its finished layout: the round as a triptych, the lines at their temperatures, no pass lit, the closing name as one word. The opening load-in and the fog drift are plain CSS and still play. With reduced motion on, nothing moves on its own; the header hide-on-scroll and the hover states keep working.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Brume left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` #0b0906, `neutral` or `on-surface` #dcd8d1, `secondary` #9a948a, `hairline` #2b2620, `tertiary` #d0703f, `lake-blue` #8fb2b8, `surface` #15120e, `ground-cold` #091114, `ground-hot` #1b0d07. Fonts: `font-source-serif-4`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Arrival.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn` (inside: `.m-btn__label`);
  - text links: `.m-link`, `.m-link-2` (inside: `.m-link__label`);
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
