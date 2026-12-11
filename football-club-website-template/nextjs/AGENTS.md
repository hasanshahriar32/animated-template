# AGENTS.md: football club website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`), for a volunteer-run youth football club. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-fixed`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js`, `scenes.js` and `runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Interactive parts: `components/sections/Nav.tsx` (phone menu with `.nav__menu` and `.menu__close`, Escape, the bar's `is-hidden` class on scroll) and `components/ui/ContactForm.tsx` (`.contact__form`, `.contact__status`). Keep their ids, classes and `aria-*` attributes.
- Selectors the scene scripts use in `lib/motion/scenes.js`:
  - squads: `.squads__deck` `.squads__card`
  - week: `.week__stage` `.week__rail` `.week__big` `.week__day`
  - coaches: `.coaches__row` `.coaches__name` `.coaches__first` `.coaches__last`
  - join: `.join__steps` `.join__step` `.join__num`
  - contact: `.contact__row` `.contact__text` `aria-hidden`
- `style={{ '--len': 'N' }}` = characters in that display line, spaces included: `Everybody plays.` is 16, `No trials under 13.` is 19, `First kit is free.` is 18, `Coaches who stay.` is 17, `Come and play.` is 14, `First session free.` is 19, `See you Saturday.` is 17, `Kilnfield` is 9. The promise lines, the three contact rows and the footer wordmark are sized from it, so update N when you change the words.
- Each week day holds its own huge day name (`.week__big`, aria-hidden) and each join step its own `.join__num`, so copy a whole item to add a day or step. The week scene measures the rail, so more days lengthen the pin; the join steps sit in a 4-column grid (2 columns up to 1080 px), so a fifth step starts a new row.
- The fees section is three coloured columns: its scene scales the black middle field (`.fees__field--2`) and slides the text of the outer columns; the orange and cream fields stay put, and all three colours come from the CSS variables.
- Each fixture's `time` element has a `dateTime` attribute; update it together with the visible text.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #141414 (text on light pages and on orange, the black sections, the dark squad and quote cards, button marks), `--color-2` #ff4d1f (signal orange: nav mark, main button, promises and join sections, one squad card, two quote cards, first fee column, first contact row, week day labels, form status line), `--color-3` #ece6d8 (cream: text on black sections, the questions section, third squad card, third fee column, button hover text), `--color-4` #f6f3ec (page background, nav bar, hover sweep on the dark button), `--color-5` #5c5a55 (intro paragraphs, table heads, the tone behind photos before they load), `--color-6` #a7a194 (quieter text on black sections and the underline of form fields). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, form, phone, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`). The Open Graph image and metadata are in `app/layout.tsx`.
- "Free session" button in the nav: now `#contact`; owner's target: your session booking page, or keep `#contact` once the form is connected.
- "Find your squad" button and "Read our four promises" link in the opening: now `#squads` and `#promises`; owner's target: keep as they are.
- "Ask about a bursary" button in the fees section: now `mailto:` with a placeholder address; owner's target: your own email, or a page with a bursary form.
- Instagram, Facebook and YouTube links in the footer: now the home pages of the networks; owner's target: your club's profile pages, or remove what you do not have.
- "Volunteer with us", "Safeguarding" and "Privacy" links in the footer: now `#contact`, `#faq` and `#contact`; owner's target: your volunteer page, safeguarding policy and privacy policy.
- Phone and email links in the contact section (`components/sections/Contact.tsx`): placeholders; owner's target: your real number and address.
- The booking form (`components/ui/ContactForm.tsx`, fields `child`, `squad`, `email`, `phone`) sends nothing: `submit()` only checks the fields and shows the thank-you line. Post `new FormData(form)` to your service (Formspree, Netlify Forms) there before showing the line, or delete the form.
- The name Kilnfield Colts FC (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (16, Unsplash: opening 1, squads 4, week 7, coaches 4): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Club identity: name, Armley in Leeds, founded 1987, 480 boys and girls aged five to eighteen, "nobody is cut", "run by volunteers since 1987" (opening, promises, footer, meta description).
- Squads: names, age ranges, training days and times, formats (4 v 4, 7 v 7 to 9 v 9, 11 v 11), six girls-only teams, two levels in the youth section (squads, week, FAQ).
- Weekly programme: floodlights six nights a week, Girls' night until nine, Keeper school for under 9s up, forty minis on four pitches, Thursday boot swap, Friday futsal for under 13s and up, fourteen home games on Saturdays from nine till two (week).
- Promises: equal minutes up to under 12 and at least half a match after, no trials under 13, free first kit of shirt, shorts and socks, coaches staying at least two seasons (promises, squads, FAQ).
- Fixtures: the dates 11 and 12 October, eight teams, opponents (Stanningley Wasps, Gotts Park Rangers, Wyther Vale and others), kick-off times, pitches, the ground and the league app mention (fixtures).
- Coaches: names, roles, licences (UEFA C, UEFA B, FA Introduction to Coaching, FA Level 2 goalkeeping), years coaching, the quotes, thirty-two volunteers, FA badges, safeguarding certificates, DBS checks, two adults at every session (coaches, FAQ). The portraits are stock photos of real people and their alt texts name them.
- Joining: first session free, no forms or fee, about two weeks to the first match, loaned boots, bibs and shin pads (squads, join, FAQ).
- Fees: £12, £18 and £22 a month, what each includes, "nothing is added on top", one in five on a bursary (fees).
- Parent and volunteer quotes with names and roles, and the claim of a daughter captaining the under 11 girls in two seasons (voices).
- Ground and hours: Kilnfield Recreation Ground, Example Lane, Armley, Leeds LS0 0AA (street and postcode are placeholders), clubhouse hours on weekdays, Saturday and Sunday, tea hatch opening at nine, a covered stand (contact, FAQ).
- Contact: reply within a day with a time and the coach's name; phone, email and bursary email are placeholders (contact, fees).

## Known limits
- Without JavaScript the menu button cannot open the overlay on narrow screens, the quote row does not loop and the form sends nothing; the FAQ still opens.
- Without scroll-driven animation support (Firefox today) and with reduced motion on, the page shows its finished static layout: no opening load-in, no pins, the week and the quotes as plain grids, ordinary scrolling. The nav bar still slides away on scroll and hover transitions still run.
- The booking form sends nothing; connect a form service before publishing.
- The week track pins the section and the deck and the join steps pin from 1081 px; each pin adds scroll length, so the page is long on desktop.
- The four promise lines each have their own scroll timeline in CSS `:nth-of-type` rules; a fifth line would not sweep unless those rules get a fifth entry. The week days and coach rows are also marked `data-8b-fixed`, but their motion is measured per item, so days or coaches can be added.
- The huge day names in the week track are decorative and hidden from assistive technology; the day label in each card carries the information.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Kilnfield Colts FC left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `primary` or `on-surface` #141414, `tertiary` #ff4d1f, `neutral` #ece6d8, `surface` #f6f3ec, `secondary` #5c5a55, `stone` #a7a194. Fonts: `font-pliant`, `font-reddit-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Fees.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__mark`, `.m-btn-2__mark`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - badges and tags: `.m-tag`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
