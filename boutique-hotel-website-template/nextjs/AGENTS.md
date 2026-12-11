# AGENTS.md: boutique hotel website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). One-page site for a small boutique hotel or guesthouse that shows its rooms, its day, its table and its surroundings, and takes enquiries. The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-fixed` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are marked by `data-8b-fixed` (see Known limits).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, line and word spans in `data-8b-split` text, `--i`/`--n` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scene scripts use: `.rooms__line` `.rooms__name` `.m-text-2` `.rooms__track` (rooms), `.harbour__grid` `.harbour__tile` (harbour), `.guestbook__line` (guestbook).
- Selectors the interactive parts use: `#navigation`, `#menu`, `.nav__menu`, `.menu__close` (`components/ui/NavBar.tsx`); `.opening__drift`, `.opening__view` (`components/ui/OpeningDrift.tsx`); `.contact__status` (`StayForm`); `.footer__sent` (`NewsForm`).
- `style={{ '--len': '5' }}` on the footer wordmark = characters in it: `Ostro` is 5.
- The rooms scene moves exactly three panels, with one name in the heading line per panel in the same order: the CSS `:nth-of-type` rules, `--rooms-n: 3` and the lit-name steps in `lib/motion/scenes.js` are set for three.
- Each hours row carries its own `--hours-ground` and `--hours-ink` inline; the scroll scene repeats the same colours as steps in its keyframes, set for six rows, so change a row's colours in both places (`styles/scenes/hours.css`).
- Each guest-book line must hold two words or more, because the kit splits it into words (`data-8b-split`) and the scene slides the halves together.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #f3efea (page ground, full-screen menu, footer and the 07:00 day row), `--color-2` #191615 (text and low-opacity rules, the fill of dark buttons and of light buttons on hover, the opening's dark block, the 21:00 day row and the shade under the room names), `--color-3` #a3401a (room-kind labels, outing times, the form message, the hover fill of dark buttons and the 15:00 day row; blended into the 12:00 and 18:30 rows), `--color-4` #67625d (captions, field and fact labels, the menu head and small footer lines), `--color-5` #fbfaf7 (light buttons, the logo pill, room fact cards, outing plates, the 09:30 day row and text on dark grounds); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (phone, email, form, social) and the Open Graph image and favicon in `app/layout.tsx` and `app/icon.svg`: real value in, attribute out; no value, remove it.
- The Book a room button in the bar (`components/ui/NavBar.tsx`), the Book a room button on the first screen, the Ask for a sea room, Ask for a harbour room and Ask for the tower links, the Book a table on the mole and Ask for the harbour map buttons, and the address link in the footer: now `#contact`; owner's target: your booking engine or reservation page, or keep `#contact` once the form is connected.
- The See the rooms link on the first screen: now `#rooms`; owner's target: keep, or a page with your room list.
- The stay form (`components/ui/StayForm.tsx`, fields `arrive`, `leave`, `guests`, `room`, `name`, `email`, `message`) sends nothing: it checks the required fields and shows the thank-you line. Post `new FormData(form)` to the owner's service (Formspree, Netlify Forms, your own endpoint) in `submit()`, or link to your booking engine.
- The letter form in the footer (`components/ui/NewsForm.tsx`, field `email`) sends nothing: it checks the email and shows the thank-you line. Connect your newsletter service in `submit()`, or remove the form.
- The Instagram link in the footer: now https://www.instagram.com/; owner's target: your Instagram profile, or remove it.
- Phone and email links in the menu, the questions note, the contact lines and the footer: now `tel:` and `mailto:` placeholders; owner's target: your real phone number and email address.
- The name Hotel Ostro (any letter case), the favicon letter and colours in `app/icon.svg`, title, description and Open Graph tags.
- Photos (30, Unsplash: opening 1, house 3, rooms 3, table 3, sea 4, harbour 15, contact 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Rooms and prices: eleven rooms; sea rooms six, 24-30 m², from €240 a night; harbour rooms four, 22-26 m², from €190; the tower one suite, 48 m², from €420 (rooms, opening, title and description).
- History: a customs house of 1908, closed in 1961, restored in 2019, walls ninety centimetres thick, terracotta floors from the old roof (house).
- Location: Marina di Serra, a harbour town "four streets deep", four minutes on foot from the ferry, eight minutes from the station, the address "Example Mole 1, Marina di Serra" (opening, harbour, contact, footer).
- Season and hours: open from the middle of March to the start of November; phone any day from eight to eight; check-in from two in the afternoon (faq, footer).
- Prices outside the rooms: station car park €12 a day; dogs €20 a night in the harbour rooms (faq).
- Policies: cancellation free until fourteen days before arrival and then the first night is kept; children welcome in the harbour rooms and the tower; one step-free harbour room on the first floor with a lift (faq).
- Meals and times: breakfast 7:30 to noon, lunch from 13:00, aperitivo 18:30 on the roof, dinner 20:30 on the mole, eleven tables, one sitting, a four-course dinner (table, hours).
- Outings: the boat to the coves at 10:00 daily from May to October, the lighthouse walk at 17:00 on Tuesdays and Fridays, the market at 06:30 on Thursdays (sea).
- People and boats named on the page: Rosa Calò the cook, Davide at the desk and on the boat, Tonino with the nets, the boat Maria Grazia (hours, table, sea, harbour, faq, contact).
- Guest-book entry: the sentence and "Ines and Marco, the tower, September" (guestbook).
- Place names in the captions and alt texts: Via del Forno, Via Lunga, Arco della Dogana, the hundred steps, Monte Serra, Serra station (hours, table, harbour, contact).
- Contact placeholders: +39 0833 000 000 and stay@ostro.example; "Rosa or Davide answers within a day" and "a letter within a day" (contact, forms).
- Newsletter: "four a year" and "the next letter leaves the harbour in spring" (footer).

## Known limits
- Without JavaScript the Menu button does nothing and the page has no other navigation bar: the footer repeats Rooms, A day here, The table, The harbour and Questions, but The house and From the mole have no link.
- Both forms send nothing yet; the thank-you lines come from the components.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, the page shows its finished layout with the browser's own scrolling: the opening window stays small above the dark statement screen, the three rooms follow one another as full-screen panels, each hour row keeps its own colours and the outing plates stick without shrinking. Firefox still plays the opening load-in and photo drift.
- The CSS moves exactly three room panels, six hour rows and four outing plates (the first three shrink); more need new rules in their scene styles.
- The rooms stage is held at the screen height for two screens of scroll with the three kinds, and the room names sit as one line at its bottom over a dark gradient, so a long name or a short window can crowd the text panel.
- The nav hides on scroll down and returns on scroll up, also with reduced motion (without its slide); the scenes do not.
- The section class `table` is also a Tailwind utility; `styles/tailwind-theme.css` hands `display` back to the template. Keep that rule.
- The rooms heading line (the three room names at the bottom of the rooms stage) is measured by `lib/motion/scenes.js` once the page has loaded. The pure HTML and CSS version measures it earlier, before the web font arrives, so its line travels a little further (about 120 px at the end); here the measurement can come after the font, and the line's travel can also start late. Check this line in a browser after any change to fonts or to `Motion.tsx`.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Hotel Ostro left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `surface` #f3efea, `primary` or `on-surface` or `night` #191615, `secondary` or `accent-terracotta` #a3401a, `caption` #67625d, `surface-card` or `on-night` #fbfaf7. Fonts: `font-source-serif-4`, `font-host-grotesk`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Harbour.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`, `.m-btn-2__label`, `.m-btn-3__icon`);
  - icon buttons: `.m-icon-btn` (inside: `.m-icon-btn__bar`);
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__input`);
  - panels and cards: `.m-surface`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
