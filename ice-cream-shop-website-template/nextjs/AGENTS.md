# AGENTS.md: ice cream shop website template (Next.js)

One-page website for an ice cream parlour, gelateria or dessert shop with flavours, prices, workshops and a monthly subscription. Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-off`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` only with scroll-driven animation support and no reduced motion, before the first paint) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/ui/NavBar.tsx`: `.nav__menu` `.nav__overlay` `.nav__close`, and `data-scrolled` / `data-hidden` on the header
  - `components/ui/VisitForm.tsx`: `.visit__form` `.visit__status` `data-sent`
  - scene `cross`: `.reviews__band--a` `.reviews__track` `.reviews__band--b` `.reviews__band`
  - scene `peel`: `.q` `.q__card` `.q__phrase`
  - scene `fan`: `.plan`
- `style={{ '--len': ... }}` = characters in that display line, spaces included: `melty.` is 6.
- The footer wordmark gets its size from `--len` 6, the number of characters in melty. including the period: update it when the name changes. The kit splits the wordmark into letters (`data-8b-split="chars"`) for the melt.
- The stickers, the ink outlines, hard shadows and highlight boxes are CSS: recolour them through the colour variables in `:root`.
- Colours and fonts are variables (`styles/`, the tokens file): `--color-1` #fff48d (lemon page ground, the first screen, the logo pill, plan price pills, the end of the visit gradient), `--color-2` #1d1c1c (text, every 1.5px outline, the hard shadows (except under the dark button) and the dark button), `--color-3` #ffffff (white cards, nav bar, buttons, form fields, badges and the first review ribbon), `--color-4` #fd74fd (pink: button hover wipe, second highlight style, second question card, second review ribbon, shadow of the dark button), `--color-5` #83f582 (green: first highlight style, first question card, odd price pills, nav link hover, ribbon dots, gradient), `--color-6` #7af7f7 (cyan: third highlight style, third question card, even price pills, gradient), `--color-7` #ff6a8d (coral: start of the menu overlay and visit section gradients), `--color-8` #ffb38a (peach: middle of those gradients and start of the flavour card gradient), `--color-9` #b06cf8 (violet: end of the Pint Club sheet gradient and of the green card gradient); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Order a pint button in the nav (`components/ui/NavBar.tsx`): now #club; owner's target: your online ordering page, or keep #club for the Pint Club.
- Join solo, Join as a duo and Fill my freezer buttons in the Pint Club (`components/sections/Club.tsx`): now #visit; owner's target: the sign-up or checkout page for each plan.
- Book a Saturday button in the churn school (`School.tsx`): now #visit; owner's target: your workshop booking page.
- Cups, cones and pints link in the flavours section, and the birthday booking link in the questions: now #prices and #visit; owner's target: keep them, or point the birthday link at your booking page.
- Instagram and TikTok icons and the email icon in the footer: now the Instagram and TikTok home pages, and a mailto link; owner's target: your own profiles and email.
- The form in `components/ui/VisitForm.tsx` (fields `name`, `email`, `topic`, `date`, `guests`, `note`) sends nothing: `submit()` only checks the fields and shows the `data-sent` line. Formspree: post `new FormData(form)` to `https://formspree.io/f/<id>` in `submit()`. Or delete the form.
- The name Melty (any letter case); the favicon `app/icon.svg`, title and description in `app/layout.tsx`.
- Photos (18, Unsplash: opening 1, flavours 5, morning 3, questions 3, prices 1, neighbours 2, school 1, club 1, visit 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Shop profile: a twelve-seat small-batch ice cream parlour with a brand line, "Open daily from noon", twelve flavours a day, a flavour gone when its tub is empty, "Melty Ice Cream Ltd" (title, meta description, opening, footer).
- Flavours: names, descriptions, ingredient sources and tags (dairy-free, nuts, gluten, "every week", "new this week") for five flavours, and "five of them new this week" (`Flavours.tsx`).
- Production claims: shopping at the market at six, twelve runs of six litres before eleven, two hours resting at minus fourteen (`Morning.tsx`).
- Allergen and diet claims: "at least four" dairy-free flavours, sorbets of fruit, sugar and water only, an oat-milk chocolate churned separately on Tuesdays and Fridays (`Questions.tsx`).
- Takeaway claims: pints kept firm for forty minutes in a lined bag, free dry ice at the till (`Questions.tsx`).
- Party terms: up to twenty guests on weekday afternoons, a tasting flight of six, book a week ahead (`Questions.tsx`).
- Prices: £3.20, £5.40, £7.20, £9.50 and £17 rows, toppings at 80p, free tasting spoons (`Prices.tsx`).
- Suppliers: eight named local producers and what each provides (`Neighbours.tsx`); all invented.
- Workshop: Saturdays 9 to 11, six people aged eight and up, £45 with a pint included (`School.tsx`, `Visit.tsx`).
- Pint Club: Solo £11, Duo £20, Freezer full £36 a month, collection or cycle delivery, skip any month (`Club.tsx`).
- Reviews: eight invented quotes and names (`Reviews.tsx`).
- Address, hours (12:00 to 21:00 Monday to Thursday, to 22:00 Friday and Saturday, to 20:00 Sunday), the walk from the station, twelve seats, a bench and a hatch, the placeholder phone 020 0000 0000 and email hello@melty.example (`Visit.tsx`, `Footer.tsx`, `NavBar.tsx` overlay).
- Booking promise: "We’ll write back within a day" (`VisitForm.tsx`).

## Known limits
- Without JavaScript the phone menu button cannot open the overlay and the booking form posts back to the page itself and sends nothing; the flavours show as a tilted column and the reviews as wrapped rows.
- The motion CSS fixes several counts. The flavour deck is written for five cards (`--count: 5` and one scroll range per card; the third card is picked by its `m-surface` class and the second, fourth and fifth by position). Each review ribbon holds four reviews: the loop script clones exactly four per ribbon, so a fifth would break the seamless run. The Pint Club has three plans, the middle one picked by its `m-surface-3` class, and the questions three. Prices, steps and neighbours can change in number.
- The flavour deck holds the page for about three screens, which can feel long on short phone screens.
- With motion on, the review bands scroll sideways on their own and pause only when off screen, not on hover or focus. Without CSS scroll-driven animation support (Firefox today), without JavaScript or with reduced motion, the scroll scenes, the entrances, the review loop and the smooth wheel are off: the flavours show as a tilted column, the reviews as wrapped rows and the question cards fully coloured. Firefox still plays the opening load-in; the bottom bar still hides on scroll and hover effects keep running.
- The questions are headings and answers in cards, not native details elements, so they are always open.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Melty left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` #fff48d, `primary` or `on-surface` #1d1c1c, `surface` #ffffff, `secondary` #fd74fd, `tertiary` #83f582, `accent-cyan` #7af7f7, `accent-coral` #ff6a8d, `accent-peach` #ffb38a, `accent-violet` #b06cf8. Fonts: `font-gabarito`, `font-google-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Opening.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2` (inside: `.m-btn__label`, `.m-btn__icon`, `.m-btn-2__label`);
  - icon buttons: `.m-icon-btn`;
  - text links: `.m-link`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`, `.m-surface-2`, `.m-surface-3`;
  - badges and tags: `.m-chip`, `.m-badge`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
