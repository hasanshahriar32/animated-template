# AGENTS.md: bubble tea shop website template (Next.js)

Next.js 16 App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split`, `data-8b-enter` and `data-8b-sticky-under-nav`: the CSS and the motion kit read them.
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint; `suppressHydrationWarning` on `<html>` is there for it) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/ui/NavShell.tsx`: `.nav__bar`, `data-8b-sticky-under-nav` (the build cards; it sets their `--nav-offset`), and the `is-tucked` class on `#nav`
  - `components/ui/VisitForm.tsx`: `.visit__form`, `.visit__status`
  - scenes in `lib/motion/scenes.js`: `.build__stack` `.layer` (build); `.pearls__stage` `.pearls__frame` `.pearls__chips` `.m-badge` (pearls); `.rules__band` `.rules__hem` `.rules__card` (rules); `.drops__stage` `.drops__rail` `.drop` (drops)
- The five build cards get their colours from nth-child rules in the CSS and their stacking offset from an inline `--layer-i` number (0 to 4); a sixth card needs its own colour rule and offset.
- The four drop cards take their date colour from their own `--drop-fill` rules, and the drops scene turns the stage background through four colour steps, one per card; a fifth card needs a `--drop-fill` rule and a fifth step in that scene's CSS.
- The scalloped edges of the rules band and the bumps in the visit photo are CSS shapes. The pearls scene measures each chip's distance from the frame, so keep the chips as badges inside the list items of the chips list, and keep the bumps as five empty spans: CSS moves the first five.
- The step words Pick, Shake and Sip, and the "Chewsday replied" labels in the regulars rows, are plain text in the cards; the effects only swing or move whole cards, so you can rewrite the words freely.
- The three ordering steps and the four footer tiles take their fills (and the tiles their heights) from nth-child rules; another step or tile needs a rule of its own.
- Colours and fonts are variables in `styles/tokens.css`: `--color-1` #ffffff (page background, nav bar, FAQ, house rules and drop cards, the order form, secondary button, footer text, one chip fill), `--color-2` #02091d (text, borders and outlines, the dark footer panel, button fill on hover), `--color-3` #529dff (primary button, house rules band, first build card, second ritual step, first chat bubble, first drop colour, Menu nav pill, first footer tile, tinted pearls section), `--color-4` #ff7a33 (second build card, third ritual step, second chat bubble and second drop colour, Build nav pill), `--color-5` #53c690 (third build card, first ritual step, third chat bubble and third drop colour, Visit nav pill), `--color-6` #f6f07a (FAQ panel, fourth build card, default chip fill, footer tile hover, visit bump), `--color-7` #e3a2f8 (fifth build card, fourth chat bubble and fourth drop colour, Drops nav pill), `--color-9` #596078 (grey-blue lede lines under headings); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, map, form, social) and the Open Graph image in `app/layout.tsx`: real value in, attribute out; no value, remove it.
- Find the bar button in the first section and the Visit pill in the navigation: now `#visit`; the owner's target: keep them on the visit section, or point them to a map or booking page.
- Build your own button in the first section: now `#build`; the owner's target: keep it, or point it to the online order page.
- Reserve a cup button in the drops section: now `#visit`; the owner's target: a pre-order or reservation page, or keep it on the visit section.
- Get directions button in the visit section: now a Google Maps search for Leeds; the owner's target: the Google Maps link of the bar.
- Phone and email links in the visit section and the footer: now a tel: link and a mailto: link to placeholders; the owner's target: the shop phone in tel: form (+44...) and the email.
- Instagram and TikTok links in the footer: now the home pages instagram.com and tiktok.com; the owner's target: the profile URLs.
- The group order form (`components/ui/VisitForm.tsx`, fields `name`, `email`, `cups`, `when`, `message`) sends nothing: it checks the required fields, shows the thank-you line and clears the form. Post `new FormData(form)` to the owner's service (Formspree, Netlify Forms, a route handler on a server build) inside `submit()`, or delete the form.
- The name Chewsday (any letter case), the favicon `app/icon.svg`, title and description.
- Photos (16, Unsplash: drinks 4, build 5, pearls 1, regulars 1, drops 4, visit 1): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.

## Ask the owner for
All demo text, never to be invented:
- Business: a bubble tea bar in Leeds, "open till 10pm"; the street address, postcode, phone and email are placeholders (first section, visit, footer).
- Menu and prices: Brown Sugar Tiger £4.90, Sunset Thai £4.60, Matcha Cloud £5.20, Pink Milk £4.80; extras such as oat milk +30p, popping strawberry and coconut jelly +60p, taro paste +80p (drinks, build).
- Ingredient and process claims: loose-leaf tea brewed in small pots every two hours, fresh whole milk from Wharfedale, fruit pressed or puréed each morning, pearls cooked in batches of forty and binned at two hours, simmered twenty-five minutes, first batch at 10:30 (build, pearls, rules).
- Service details: free tasters, a ten-second hand shake, hot drinks from October to March, 50p off any clean cup up to 700 ml, a free first refill on the bar's glass cups (ritual, build, rules, FAQ).
- Allergen and diet claims: all teas, oat milk, fruit bases and brown-sugar pearls vegan; fresh milk, cheese foam and taro paste not; popping pearls contain seaweed extract; taro paste contains milk; an allergen sheet on the counter and the order screen (FAQ). Check these against the real menu.
- Caffeine claim: a regular jasmine or Assam cup has about as much as a small coffee (FAQ).
- Weekly drops: four drinks with dates Tue 13 Oct, 20 Oct, 27 Oct and 3 Nov at 11am until sold out (drops). The dates carry no year in the text and need updating.
- Opening hours: Mon to Thu 11:00 to 21:00, Fri and Sat 11:00 to 22:00, Sunday 12:00 to 20:00 (visit); the "open till 10pm" line must match them.
- Ordering: call to order ahead, a group order form for ten cups or more with confirmation "within a day", a counter order screen; "we answer within the hour while we are open" (FAQ, visit).
- Customer messages: four named regulars (Priya R., Tom O., Ama A., Jess L.) and the bar's replies; the photo is a stock picture (regulars). Replace with real, permitted messages.
- Name puns: "Tuesday, sorry, Chewsday" in the drops lede, "Chewsday replied" in four replies and the visit title "Come chew it over"; they must change if the bar is renamed.
- Footer: "© 2026 Chewsday Tea Bar Ltd, Leeds": put in the legal name.

## Known limits
- The page has no full-screen hero: it opens on a heading, two buttons and the signature menu, so the first view is dense on short phones.
- The group order form sends nothing until a service is connected (see Replace).
- The build cards are sticky under the navigation bar, and with scroll motion on the drops section is held for as much scroll as its rail (intro and four cards) is wider than the screen; both ask for long scrolling and are worth checking on short laptop screens.
- Without CSS scroll-driven animation support (Firefox today) or with reduced motion on, the scroll scenes and the smooth wheel are off: the cups, chips, bubbles and bumps show at rest, the drops section is a normal block with its cards in a grid, and the build cards still stick and stack without scaling. The nav bar tucks away on scroll in both cases.
- The pearls scene times its eight chips one by one through CSS `:nth-of-type` rules; a ninth chip needs a rule of its own or it flies out on a different timing.
- The Instagram and TikTok links point to the sites' home pages until changed.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Chewsday left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `neutral` or `surface` #ffffff, `primary` or `on-surface` #02091d, `accent-blue` #529dff, `accent-orange` #ff7a33, `accent-green` #53c690, `accent-yellow` #f6f07a, `accent-lilac` #e3a2f8, `secondary` or `caption` #596078. Fonts: `font-bricolage-grotesque`, `font-radio-canada-big`, `font-playpen-sans`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Drinks.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3`;
  - text links: `.m-link`;
  - form fields: `.m-field` (inside: `.m-field__label`, `.m-field__control`);
  - panels and cards: `.m-surface`;
  - badges and tags: `.m-badge`, `.m-badge-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
