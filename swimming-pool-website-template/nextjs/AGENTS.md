# AGENTS.md: swimming pool website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). It is the Next.js version of a one-page website for an outdoor swimming pool, lido or swim club with sessions, lessons, a kiosk and ticket prices. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. The pure HTML and CSS version of the same page is a separate project: edit one, not both.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint, only with scroll-driven animation support and no reduced motion; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts in `lib/motion/scenes.js` use:
  - sessions: `.ss-pin` `.ss-lane` `.ss-track` `.ss-swimmer`
  - club: `.cl-steps` `.cl-step` `.cl-photo`
  - deck: `.dk-room` `.dk-stage` `.dk-letters` `.dk-window` `.c`
  - kiosk: `.ks-wrap` `.ks-feature__photo` `.ks-chain`
  - visit: `.vs-board` `.vs-tile`
- The nav (`components/sections/Nav.tsx`) uses `data-hidden` on the header, `.nav-menu`, `.nav-close` and the `#menu` overlay. The form (`components/ui/VisitForm.tsx`) uses `.vs-status`, `data-error` and `data-sent`.
- `style={{ '--len': N }}` = characters in that display line, spaces included: `Lounge` is 6. The big LOUNGE word and the footer wordmark take their size from it: update it when you change those words. The O of the footer wordmark is a CSS disc, not a letter.
- The sessions, club and kiosk motion measures the lanes, steps and chain photos from their lists, so it works with other counts, but the CSS is set for these: the club steps have nth-child heights and a 4-column grid for four, the kiosk chain items are 27% wide, sized for four photos, and the five lane paces repeat after five.
- The deck section's visible title is the large word; the real h2 text sits in a visually hidden span, so change both. The word carries `data-8b-split="chars"`: keep the attribute and keep the word plain text.
- The tiles, discs and stickers are CSS: recolour them through the colour variables in `styles/tokens.css`.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #e6e9e5 (page ground, price pills, dividers), `--color-2` #ffffff (white tiles, nav pill, form fields), `--color-3` #15181b (text, black buttons, events ground, menu overlay, footer rule), `--color-4` #84c6e8 (pool blue), `--color-5` #fcb64d (sunny yellow), `--color-6` #f6874b (orange), `--color-7` #0f5a40 (deep green), `--color-8` #50565d (secondary grey text). Body text needs 4.5:1 contrast. With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form): real value in, attribute out; no value, remove it.
- Book a swim buttons in the nav, the phone menu, the first screen and the prices section: now `#prices` (the prices section's own button goes to `#visit`); owner's target: the online booking page for sessions.
- See today's sessions link on the first screen: now `#sessions`; owner's target: keep it, or a live timetable page.
- Book a trial lesson button in the swim club: now `#visit`; owner's target: the lesson sign-up page.
- Join the cold club button in the winter section: now `#prices`; owner's target: the cold club sign-up page.
- Ask about tickets links under the three evening events: now `#visit`; owner's target: the ticket page for each event.
- Newsletter link in the footer: now a mailto link with the subject Newsletter; owner's target: the mailing-list sign-up page.
- The form in `components/sections/Visit.tsx` (fields `name`, `email`, `message`) sends nothing: its logic is in `components/ui/VisitForm.tsx`. Post `new FormData(form)` to the owner's service (Formspree or similar) inside `submit()`, or delete the form.
- The name Splosh (any letter case), the favicon `app/icon.svg`, title, meta description and Open Graph tags in `app/layout.tsx`.
- Photos (25, Unsplash: opening 1, sessions 5, club 4, cold 2, deck 4, kiosk 5, story 2, nights 1, visit 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Lido profile: Hartfield Lido, Hartfield Common, "Splosh", run by the Friends of Hartfield Lido, a registered charity, with a charity number in the footer (title, meta description, story, footer).
- Heating and season: solar panels since 2019 keep the water at 24 degrees from May to September, winter water between 4 and 12 degrees.
- Pool details: fifty metres long, dug by hand in 1936, eight lanes in three speeds, a 90 cm shallow end, a diving pit open on Saturday afternoons, lifeguards on every session.
- Sessions and times: Early lengths 6:30 to 9:00, Lunch laps 12:00 to 13:30, Family splash 13:30 to 17:00, Quiet hour 17:00 to 18:30, Sunset swim 19:00 to 21:00, kiosk opens at seven.
- Prices: £4.50, £2.50 child, £3.20 concession, £12 family, £40 ten swims, £150 and £70 summer passes, £60 cold club, £8 dip and sauna, £6 sunset swim, £9 a lesson, deckchair £2, a pound for lockers.
- Swim club: levels, ages, groups of six, weekend mornings, 30 minutes, a free first lesson, badges.
- Winter swimming: October to April, wood-fired sauna Thursday to Sunday 7:00 to 19:00.
- History: opened 1936 with a brass band, closed 1989 when the boiler failed, reopened 2004 by the Friends, solar roof 2019.
- Events with dates: Lido cinema 15 August, Glow swim 28 August for 12 to 16 year olds, Full moon swim 26 September.
- Kiosk menu and prices, oat milk at no extra cost, tea always a pound.
- Policies: a third of each session kept for walk-ups, under-threes free, children alone from age eight if they can swim 25 metres, one adult for two younger children, carers swim free, concessions without proof, glass banned on the lawn.
- Access and facilities: step-free access, a pool hoist, an accessible changing room, lockers, showers, family cubicles.
- Getting here: buses 12 and 38, forty bike racks, no car park, free street parking after 10:00, the green gate opens fifteen minutes early.
- Opening hours (6:30 to 21:00 summer, 7:00 to 18:00 winter, Christmas Day dip 8:00 to 11:00), the address, the phone 01632 000000 and hello@splosh.example, which are placeholders.

## Known limits
- The message form sends nothing, with or without JavaScript.
- The six questions are native `details` elements and open without JavaScript.
- The sessions hold only runs on large screens (1000 px wide and 680 px tall or more); smaller screens run each lane as it scrolls by.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion, the scroll scenes, the entrances and the smooth wheel are off and every section shows its final state (lanes filled, steps up, kiosk chain in place, events on night ink, visit board assembled). Firefox still plays the first-screen pop on load; the nav hide on scroll and hover effects keep running in every case.
- The five lane photos are decorative circles with no alt text, and small stickers sit over photos, so check contrast and text size when you replace them.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Splosh left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #e6e9e5, `surface` #ffffff, `primary` or `on-surface` #15181b, `pool-blue` #84c6e8, `tertiary` #fcb64d, `sun-orange` #f6874b, `deep-green` #0f5a40, `secondary` #50565d. Fonts: `font-savate`, `font-google-sans`, `font-playpen-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Club.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn-2__label`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`, `.m-surface-4`, `.m-surface-5`;
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
