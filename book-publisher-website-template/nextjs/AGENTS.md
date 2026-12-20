# AGENTS.md: book publisher website template (Next.js)

One-page website for an independent book publisher and its readers and writers. Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a server component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. There are no client components for the page itself: the phone menu is a native `popover`, the questions are `details` and the plan switch is CSS and radio buttons.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-part`, `data-8b-items`, `data-8b-split`, `data-8b-off` and `data-8b-enter`: the CSS and the motion kit read them. The motion kit runs only with motion allowed and scroll-driven animation supported, and the script checks the same.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/runtime.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, word and line spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- `style={{ '--len': '7' }}` = characters in that display line, spaces included: `Octavo®` is 7, `The Salt Year` is 13, `Small Hours` is 11, `A Field Guide to Leaving` is 24, `Paper Moons` is 11, `Sewn.` is 5, `Uncoated.` is 9, `Lent.` is 5, `Kept.` is 5. The opening's h1, the footer wordmark, each book title and each giant word carry their own; update them when you change a title.
- Structure the CSS depends on: the spring list effect needs the photos in fixed-position windows inside bands clipped with `clip-path`, so no ancestor of a band may get a transform. The ribbon in the subscription section must stay the first child of the plan row, because the plan numbering starts after it.
- Counts read by the CSS: the five opening leaves, the four giant words (the pinned scroll is timed for four) and the twelve months of the chart, where each phase sets `--path-from` and `--path-to` inline. Change them together with the markup. The spring list books alternate sides by odd and even order, so books can be added or removed.
- Text effects (`data-8b-split` with rise, ink and gather): keep the attributes on the elements you edit and keep the text in plain nodes so the split works.
- Colours and fonts are variables in the tokens CSS in `styles/`: `--color-1` #ffffff (page ground, the field around the knocked-out giant words, the phone menu panel, the bar once it turns white), `--color-2` #0e0e0e (text, buttons, rules, active switch option, field underline), `--color-3` #ececec (chips, switch track, photo placeholders, question icons, unread kind labels), `--color-4` #5e5e5e (secondary text, captions, placeholders), `--color-5` #ff5a1f (the one accent: chosen plan, phase bars, read kind labels, an open question's icon, hover fills, selection), `--color-6` #c6c6c6 (hairlines, and the pale ink that words start from). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the copyright notice in LICENSE, `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, form, social) in `app/layout.tsx` and the section components: real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Pre-order links under each of the four books in `components/sections/List.tsx`: now `#contact`; owner's target: the shop or distributor page for that book, or keep `#contact` once the form is connected.
- Choose half list, Choose full list and Become a patron buttons in `components/sections/Subscribe.tsx`: now `#contact`; owner's target: your subscription checkout for each plan.
- Write to the editors button in `components/sections/Editors.tsx`: now `#contact`; owner's target: keep `#contact` once the form is connected, or a mailto link.
- Send the letter button in the contact form (`components/sections/Contact.tsx`, fields `name`, `email`, `topic`, `message`): the form posts to `#` and nothing is sent. Point `action` at your form service (Formspree: `https://formspree.io/f/<id>`, or a `fetch` POST of `new FormData(form)`), or use a mailto link, or delete the form.
- Sign up button in the footer form (`components/sections/Footer.tsx`, field `email`): same, nothing is sent; use your newsletter provider's form action.
- The Manuscripts and Everything else addresses and the telephone number in the contact section: mailto: and tel: links with placeholder values; use your real ones.
- The name Octavo (any letter case); the favicon `app/icon.svg`; title, description and Open Graph tags in `app/layout.tsx`.
- Photos (13, Unsplash: opening 5, spring list 4, made to keep 1, editors 2, stockists 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Founding and place: "Sheffield, UK, since 2013", the founders' story with a borrowed van and eleven bookshops, the former cutlery works in Kelham Island.
- Team: four people, the editors Ruth Calloway and Sam Akhtar and their roles, about two thousand manuscripts read a year; the portraits are stock photos of real people.
- Output and print: six books a year, runs of two thousand, a family press in Otley, thread-sewn sections, cream uncoated paper, a lending page.
- Spring list: four titles with authors, translators, page counts, prices (£14.99, £12.99, £14.99, £10.99) and dates (12 March, 9 April, 7 May, 4 June), and the offer that pre-orders are posted a week before the shops.
- Prizes: seven awards with titles, results and years from 2021 to 2025, and "half of our list are debuts, and two of them have won prizes".
- Stockists: more than 140 independent bookshops across the UK and Ireland and eight named shops with their cities.
- Submissions: windows on 1 March and 1 September for four weeks, the first fifty pages and a letter, a reply within twelve weeks, modest advances with royalties, translator fees and covers.
- Plans: Half list £3.50 a month or £36 a year, Full list £6 or £64, Patron £13 or £140, free UK postage, 20% off the backlist, launch invitations, signed first editions and names in the colophon.
- Languages and kinds: Finnish, Catalan, Yoruba and Korean translation, and tags such as Novellas and Bilingual editions.
- Promises: "every letter gets an answer", a reply to every letter within a fortnight, "no book goes out of print while we are here to reprint it".
- Contacts: pages@octavo.example, hello@octavo.example, 0114 000 0000 and the Sheffield office address are placeholders.
- Company: "Octavo Books Ltd, registered in England and Wales, no. 00000000" and "© 2026" in the footer.

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers and reduced motion show the finished layout without it; the pinned manifesto and the pinned words stay in the layout.
- Both forms post to `#` and send nothing, and no thank-you line appears. Connect a form service for the contact letter and the footer sign-up before you publish. The plan buttons link to the contact section.
- The bar turns white only while the scroll motion runs, so in older browsers and with reduced motion it stays transparent over the page.
- The font and the photos load from remote servers: the page needs a connection to look as designed, and the photos should be replaced with your own files.
- The words of the manifesto and the statements start in a pale grey on white while they scroll in; they reach full ink before the middle of the screen.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; a browser older than Chrome 138, Safari 26.2 or Firefox 159 shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Octavo left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `surface` #ffffff, `primary` or `on-surface` #0e0e0e, `neutral` #ececec, `secondary` or `caption` #5e5e5e, `tertiary` or `accent-orange` #ff5a1f, `hairline` #c6c6c6. Fonts: `font-asta-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__icon`);
  - text links: `.m-link`, `.m-link-2`;
  - form fields: `.m-field`;
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
