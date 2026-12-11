# AGENTS.md: language school website template (Next.js)

Next.js App Router project, TypeScript, static export (`npm run build` writes `out/`). The page is `app/page.tsx`; each section is a component in `components/sections/`; the CSS is in `styles/`, imported by `app/globals.css` in a fixed order (the order is the cascade: keep it). Run `npm run build` after every change: it type-checks and must pass. For a language school or evening class provider, aimed at adults who want to start or return to a language.

## Keep
- Every `id`, `className`, `data-8b-section`, `data-8b-motion`, `data-8b-items`, `data-8b-split` and `data-8b-enter`: the CSS and the motion kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion switch in `app/layout.tsx` (sets `data-8b-live` on `<html>` before the first paint, only with scroll-driven animation support and no reduced motion) and `components/Motion.tsx` (starts `lib/motion/kit.js` and `lib/motion/scenes.js` once, after hydration).
- The motion kit edits the DOM: `is-in` classes on revealed elements, letter spans in `data-8b-split` text, `--i` on `data-8b-items` children. Do not move such elements into components whose state changes their text or className.
- Selectors the scripts use:
  - `components/ui/NavigationBar.tsx` (the menu overlay, `data-scrolled`, `data-hidden`): `.nav-menu` `.nav-close` `#nav-overlay`
  - `lib/motion/scenes.js`, languages track: `.lg-viewport` `.lg-track` `.lg-panel`
  - trial pile: `.tr-pile` `.tr-piece`
  - overheard thread: `.oh-stage` `.oh-thread` `.oh-window`
- `style={{ '--len': N }}` = characters in that display line, spaces included: `¡Hola!` is 6, `Bonjour!` is 8, `Ciao!` is 5, `Hallo!` is 6, `Olá!` is 4, `Konnichiwa!` is 11, `Annyeong!` is 9, `Marhaba!` is 8. Update it when a greeting changes.
- Each level bar has `--lv-step` from 1 to 5, which sets how much of the bar is filled and how far its code rides; the CSS animates every `.lv-fill` in the meter, timed for five bars.
- The shapes (circles, scallops, rings, bars) are CSS and one SVG symbol (`components/sections/Svg.tsx`), not images: recolour them through the colour variables in the tokens file in `styles/`.
- The page has no copyright line; the credit link is added after the address line in the footer.
- Colours and fonts are variables in the tokens file: `--color-1` #ffffff (page background, the pill behind the nav bar once scrolled, level code tags, the circles holding the price shapes, text on dark panels), `--color-2` #4a231c (all main text, the menu overlay, the trial panel, the dark language panels, the Private lessons row, the C1 level bar, the button hover fill), `--color-3` #fcefe2 (the cream ground and tail of the closing speech bubble), `--color-4` #f4783a (orange panels, price row, level 3 bar, day pill and chat bubble), `--color-5` #f7c744 (the main button fill, the logo mark, the FAQ plus circle, yellow panels, pills and bubbles), `--color-6` #24804f (green panel, level 4 bar, day pill and chat bubble), `--color-7` #f49cb0 (pink panel, level 1 bar and chat bubble), `--color-8` #6fa8f2 (blue panel, price circle shape, day pill and chat bubble), `--color-9` #6e625c (small captions, level descriptions, the thread and FAQ leads, contact labels), `--color-10` #8c807a (the second half of the closing statement before it inks in), `--color-11` #e9ddd5 (hairlines between rows and questions, placeholder behind photos, the trial panel's paragraph). Body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep `generator` in the metadata and the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, phone, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`), in `app/layout.tsx` and the components.
- Book a free class buttons in the nav (`components/ui/NavigationBar.tsx`), the menu overlay and the first screen: now `#trial`; owner's target: the trial booking page, or keep `#trial`.
- Book a free class buttons in the trial and closing sections: now a `mailto:` link with the subject "Free class"; owner's target: the trial booking page or form.
- Book a place, Book a lesson and Get a pass buttons in `components/sections/Prices.tsx`: now `mailto:` links with the subjects "Group course", "Private lessons" and "Club pass"; owner's target: the checkout, booking or enrolment pages, one per option.
- Phone and email links in the contact details (`components/sections/Contact.tsx`): now a `tel:` link and a `mailto:` link with placeholder values; owner's target: the real phone number and email address.
- Instagram, Facebook and YouTube buttons in `components/sections/Footer.tsx`: now the home pages of the three sites; owner's target: the school's own profiles, or remove the ones not used.
- The name Saylo (any letter case); the favicon `app/icon.svg` (letter and colours).
- Photos (7, Unsplash: week 2, testimonials 5): `src`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- Title, meta description and Open Graph tags in `app/layout.tsx`.

## Ask the owner for
All demo text, never to be invented:
- Location and contacts: 1 Example Street, Leeds LS1 0AA, "two minutes from the station", phone 0113 000 0000, hello@saylo.example (title and meta description, contact, footer).
- Languages and timetable: eight languages with days, times and level ranges, for example Spanish Mon and Wed at 18:30 and 20:00, A1 to C1, online too (languages).
- Courses and levels: five levels, about ten weeks each, ninety-minute classes twice a week at 18:30 and 20:00, groups of six at most (levels, week, prices, faq).
- Prices: Group course £260 a course, Private lessons £38 an hour, Club pass £45 a term, "Prices include materials" (prices).
- Clubs and walks: Friday conversation clubs from six at a named café on Call Lane, a Saturday market walk from ten till twelve at Kirkgate Market (week).
- Hours: front desk Mon to Thu 10:00 to 21:30, Fri 10:00 to 18:00, Sat 10:00 to 13:00 (contact).
- Promises and policy: a free class before paying, every class streams online, missed classes can be made up in another group, "nobody corrects you unless you ask" (trial, week, faq).
- Teachers: people who grew up speaking the language, trained by the school, most have lived in Leeds for years (faq). No teacher is named.
- Students and quotes: Hannah, Tom, Priya, Daniel and Sam with their sayings, languages and stages; the portraits are stock photos of real people (testimonials).
- Company courses: courses for teams in the client's office or the school's (faq).
- School and city: "Saylo Language School" and Leeds (title, meta description, footer).

## Known limits
- Without JavaScript the menu button does nothing on phones, so the section links are not reachable there except through the footer, which repeats the same four.
- Without scroll-driven animation support (Firefox today), with reduced motion on and without JavaScript, the page shows its finished layout with ordinary scrolling: the language panels sit in a grid (four, two or one across), the level bars are full, the shapes rest in the pile and the chat thread is a plain list. The nav bar's hide on scroll and the hover fills still run.
- The chat thread pops in exactly five lines through CSS `:nth-of-type` rules; a sixth line would stand still unless those rules get a sixth entry.
- The held language track and the held chat thread are long on a phone: the track is the full width of eight panels and the thread holds for 2.5 screens.
- The five student portraits are stock photos of real people with first names as alt texts: replace them with the school's own students' photos, with their consent.

## Check
`npm run build` passes; 375 and 1440 px; reduced motion on; Firefox shows the finished static layout; console clean (no hydration warnings in `npm run dev`); `data-8b-placeholder` and Saylo left only in class names.

## Tailwind CSS

- Tailwind CSS v4 is installed. The template's own CSS stays in `styles/`; use Tailwind classes for new parts and changes.
- This design's colours as Tailwind names, for `bg-`, `text-`, `border-` and the rest: `on-primary` or `surface` #ffffff, `primary` #4a231c, `surface-cream` #fcefe2, `accent-orange` #f4783a, `accent-yellow` #f7c744, `accent-green` #24804f, `accent-pink` #f49cb0, `accent-blue` #6fa8f2, `caption` #6e625c, `caption-light` #8c807a, `hairline` #e9ddd5. Fonts: `font-tiktok-sans`, `font-gabarito`; `font-sans` is the body font. They are defined in `styles/tailwind-theme.css`. Use them instead of Tailwind's stock colours (`blue-500` and so on), so new parts match the page.
- Keep the first lines of `app/globals.css` (`@layer theme, base, template, components, utilities;` and the Tailwind imports). They put the template before Tailwind's utilities, so a Tailwind class always wins over the template's rules. Without them, classes lose wherever the template sets the same property.
- Tailwind's Preflight reset is off on purpose: the page relies on browser defaults in places (link underlines, heading sizes, button padding), and Preflight would change them. So new elements start with browser defaults too: set what you need with classes (`font-normal`, `no-underline`, `border-0`, `p-0`, `list-none`). Do not switch Preflight on.
- New CSS for the template's own classes goes inside `@layer template.sections { ... }`, not unlayered: unlayered CSS beats every Tailwind class.

## UI components

- Build new buttons, links, form fields, panels and badges from the template's own classes, as the existing ones are (the buttons in `components/sections/Contact.tsx`, for example). They carry the page's hover motion and focus styles, which a UI kit's components do not have:
  - buttons: `.m-btn`, `.m-btn-2`, `.m-btn-3` (inside: `.m-btn__label`, `.m-btn__icon`);
  - icon buttons: `.m-icon-btn`;
  - text links: `.m-link`, `.m-link-2`;
  - badges and tags: `.m-tag`, `.m-tag-2`.
- A UI kit such as shadcn/ui, if your builder adds one, is for what the template does not have: dialogs, menus, tabs, date pickers, toasts. Its colour names (`background`, `foreground`, `primary`, `muted`, `accent`, `border`, `input`, `ring`...) and corner radius already point at this template's palette in `styles/tailwind-theme.css`, and a reset in the same file clears browser defaults inside its components only (they carry `data-slot`). Do not paste a UI kit's own colour variables over them.
