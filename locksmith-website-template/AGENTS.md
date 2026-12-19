# AGENTS.md: locksmith website template

One-page website for a family locksmith or key and security business, with services, a night call-out line and a contact form. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/locksmith-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/locksmith-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/locksmith-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/locksmith-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- The motion is CSS scroll-driven animation in style blocks marked data-8b-part="motion" and data-8b-part="scene:<id>", each limited to browsers that support it and to visitors without reduced motion and with JavaScript on. The one script marked data-8b-part="8b" at the end of the body measures the elements marked data-8b-box (opening-s2, rules-pin, rules-track, rules-plate), adds is-in to the elements marked data-8b-motion, hides the bar (data-8b-bar) and smooths the wheel. Keep the style blocks and that script together.
- Counts the CSS depends on: the opening stage and the row of work photos are five columns each (a grid of five and nth-child rules for the offsets), and the contact photo is five columns in the same way. Keep the same number in both screens of the opening, and keep each column's work photo matched with the photo in the same position of the row. The family list has three people (nth-child rules offset the 2nd and 3rd). The CSS numbers the items of every list marked data-8b-items (the opening columns, the services, the contact columns and others) to stagger their motion, so keep that attribute on each list.
- Per-item values live in inline custom properties: --services-depth on each service line, --rules-depth on each rules plate, --opening-depth, --opening-zoom and --opening-origin on each opening column, --contact-div-ct-col-img-translate-from-2 on each contact column, and data-side on each rekey case. Copy them with a new item.
- The yellow accent is --color-3 and the ink is --color-2 on :root, and the cut corners of the plates, the text buttons and the portraits come from --space-3 (the menu button, the logo plates and the small octagons use their own fixed cuts). Recolour through the variables and keep --color-2 text readable on --color-3.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (page ground, white text on ink and photos, the logo plate and the contact panel), `--color-2` #0f0f0d (ink: text, the call-out and footer grounds, the menu overlay, rules between service lines and the hover fill of buttons), `--color-3` #f4ec74 (the one accent: button plates, the family ground, question bars, ticks, the shear line, the call-out phone number and focus rings on dark grounds), `--color-4` #e6e6e3 (quiet plates and the form fields), `--color-5` #6b645c (the four step plates of the call-out and one dark muted plate among the house rules), `--color-6` #b9965d (the warm metal plate among the house rules); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Call button in the opening, the large phone number in the night call-out panel, the call line in the phone menu and the phone link in the contact details: now tel: links to the placeholder phone number; owner's target: your own tel: link and number.
- Book a visit link in the opening and Book a visit button in the promises section: now #contact; owner's target: your booking page, or keep #contact.
- Meet the family link in the opening, and the service links (Book a lockout, Ask for a quote, Talk to Lucia, Plan a set-up): now #family or #contact on the same page; owner's target: keep them, or point them to your own pages or a booking form.
- Email link in the contact details: now a mailto link to the placeholder address; owner's target: your own mailto link.
- Contact form and its Send it button: now a plain form with action="#" and method post, no endpoint; owner's target: your form service or endpoint (only index.gsap.html shows the thank-you line, and it sends nothing either).
- Instagram and Facebook links in the footer: now the home pages of those sites; owner's target: your own profiles.
- Privacy link in the footer: now #contact; owner's target: your privacy policy page.
- The form in `#contact` (fields `name`, `phone`, `email`, `suburb`, `service`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Bow & Bit Locksmiths (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (16, Unsplash: opening 6, quote 1, rules 5, family 3, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and story: "since 1996", Gino Marchetti cutting his first key behind a hardware counter in Hindmarsh, "thirty years on" (title, meta description, opening, family).
- People: Gino Marchetti (founder), Lucia (safes and access control), Dom (lockouts and the night shift), Kieran Walsh (apprentice, third year), with roles and bios; the portraits are stock photos of other people and their alt texts name the demo people (opening, quote, family).
- Prices: rekey from $95 for the first lock and $35 for each after, replace from $180 fitted, "no call-out fee", after-hours work costs more (rekey, FAQ, callout).
- Response and hours: "about forty minutes" across metro Adelaide, any hour, "Monday to Saturday, 8 to 5" at the workshop (callout, FAQ, contact).
- Reviews: "5.0 from 212 reviews" and eight quotes with first names and suburbs (reviews).
- Promises: twelve-month guarantee on parts and labour, a South Australian licence for every locksmith, police checks, insurance-rated locks, a text with a photo of who is coming (promises, callout).
- House rules: quote before touching, pick before drilling, ID or proof of address before opening a home, key codes kept in a safe (rules, opening).
- Service area and details: metro Adelaide, "from the beach to the hills", the Australian standard for locks, cafés in Norwood, restricted keys cut only in the workshop, set-price rekeying for landlords and agents (opening, services, family, FAQ).
- Contact: the phone 08 0000 0000, the email and the workshop address are placeholders (callout, contact, menu, footer).
- Form messages: "One of us will call you back within the hour." and the invalid line (contact).
- Copyright line "© 2026 Bow & Bit Locksmiths. Family owned in Adelaide." and the footer sub line "Locksmiths · Adelaide" (footer).

## Known limits
- Scroll-driven animations need Chrome or Edge 138, Safari 26.2 or Firefox 159 or later, with reduced motion off and JavaScript on. Elsewhere the page shows its finished layout: the opening stays a dark photo and a row of photos, the rules track scrolls sideways by hand, the reviews wrap into a grid, and the elements that enter on scroll show at once. The top bar also never turns white there: it stays clear all the way down, so on wide screens its four white links disappear over the white sections (the logo plate stays readable). With reduced motion the bar still hides on scroll and the CSS hover transitions keep running.
- Without JavaScript the bar does not hide on scroll and the elements that enter on scroll show at once. The menu is a native popover and the FAQ is native details, so both open and close, but a link tapped in the phone menu scrolls the page behind it and leaves the menu open until its close button is pressed.
- In index.html the contact form posts to # with no script and shows no message. In index.gsap.html a script shows the thank-you line and clears the form; the browser's required-field check runs first, so the error line rarely appears. Neither sends mail until you connect an endpoint.
- The opening stage is held for about one screen of scrolling and the rules row for as long as its track overflows the screen (about one to two screens). The rules stage is exactly one screen tall and clips what overflows, so on short laptop screens the bottom of the plates can be cut off while it is held.
- Fonts load from Google Fonts and every photo is hotlinked from Unsplash, so the page needs a connection to look as designed; host your own files for production.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Bow & Bit Locksmiths left only in class names.
