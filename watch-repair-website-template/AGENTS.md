# AGENTS.md: watch repair website template

One-page website for a watch repair and restoration workshop that takes walk-in and mail-in work. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/watch-repair-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/watch-repair-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/watch-repair-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/watch-repair-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Main` is 4, `spring` is 6.
- The wordmark is split into two lines ("Main" and "spring") whose sizes read style="--len:N", the number of letters in each half (4 and 6). The same two numbers sit on the closing wordmark in the contact section. If you rename the brand, split it again and update all four values.
- Counts the CSS is written for: the seven steps (the runway is calc((7 - 1) * 64vh)), the seven service rows and their seven photos (paired by order, with fourteen mark elements in the rows), and the three bench columns of two cards. Add or remove items only together with the matching CSS and marks.
- The open slots are shown by two inline custom properties, --open and --total, on the ticks element, and again as text in the data element beside it. Change both. Only index.gsap.html updates the ticks from the data element.
- The page script marked data-8b-part="8b" is the same on every template: keep it, and keep the data-8b-box, data-8b-motion and data-8b-split attributes in the HTML, since the motion rules and the script read them.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #070707 (page ground, the solid bar and menu overlay, and the tint of the veil over the opening photo), `--color-2` #f2f2ef (lit text, the primary button fill, the active plan switch option and the fill of the second button on hover), `--color-3` #a3a3a3 (the quiet half of two-tone text, secondary copy, menu links at rest and the lower wordmark half), `--color-4` #000000 (black card and panel surfaces, badges, the opening photo's backing and text on the light button), `--color-5` #272727 (hairlines between sections, the two side rails, card, button and field borders), `--color-6` #c4efa2 (the one accent: open bench slots, button hover fill, focus rings, selection, the Most chosen tag, step labels and the form's status line), `--color-7` #7a7a7a (words a statement has not yet lit, service rows that are not at the reading line and the closed ticks of the slot meter), `--color-8` #151515 (form fields at rest, photo backgrounds and the hover tone of the price line on the opening card); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a bench slot button on the opening card and in the Single service care plan: now #contact; owner's target: your online booking page, or keep #contact once the ticket form is connected.
- Full service from price line on the opening card: now #services; owner's target: keep, or a page with your full price list.
- Ask for a postal kit link in the mail-in section: now #contact; owner's target: a postal kit request page or form.
- Start a plan and Ask for a quote buttons in the care plans: now #contact; owner's target: a sign-up or enquiry page for each plan.
- Call the bench button in the care plans and the phone link under the questions: now a tel: link to the placeholder phone number; owner's target: your own tel: link.
- Email link in the contact details: now a mailto: link to the placeholder address; owner's target: your own mailto: link.
- Repair ticket form in the contact section: now posts to #contact and sends nothing; owner's target: your form service or backend address (set the action and method).
- Privacy and Terms of repair links in the footer: now #contact; owner's target: your privacy policy and your terms of repair pages.
- The form in `#contact` (fields `name`, `email`, `watch`, `fault`, `route`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Mainspring (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (31, Unsplash: opening 2, bench 6, steps 7, services 7, team 3, post 4, plans 1, contact 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and size: "since 1987", "One bench, three watchmakers, no counter staff", "Pinned above every bench since 1987" (opening, rules, team).
- Prices: full service from £240, quartz from £45, crystal and dial from £60, water test from £35, case and bracelet from £90, vintage restoration from £450, pocket watches and clocks from £280 (services); plans £240 or £340, £520 or £680 a year, £450 to start (plans, opening).
- Turnaround: three to five weeks for a full service, 2 to 5 days, 1 to 2 weeks, 4 to 8 weeks, "while you wait", "a quote in 48 hours", "started within a week" (steps, services, post, plans, faq).
- Staff: Ines Calder, Kwame Mensah and Arthur Lindqvist with roles, specialties and quotes (opening, team, plans, contact thank-you line); the portraits are stock photos and their alt texts name the people.
- Ratings and reviews: 4.9 out of 5, 640 reviews, 3,100 watches back on wrists, six named quotes with watch ages and rates such as "+4 s a day" (opening, reviews).
- Guarantee and terms: two years after a full service, one year after a repair, what it excludes, 72 hours of timing, a pressure test to the rated depth, old parts returned in a labelled bag (rules, steps, faq, plans).
- Postal terms: Special Delivery, insured up to £2,500, courier above that, a postal kit with a padded case and a prepaid label, the next working day delivery (post, faq).
- Bench log: six watches with ages, faults and results, including timing rates and the 20 bar test (bench).
- Capacity: "3 of 8 slots open this week" with its ticks (opening); "Collector's care" for up to six watches a year with insured collection in Edinburgh (plans).
- Location and hours: Edinburgh, the address, Tuesday to Friday 10:00 to 17:30, Saturday 10:00 to 14:00, longcase clock visits within Edinburgh and the Lothians (nav, menu, faq, contact); the phone and email are placeholders.
- Walk-in rules: batteries, straps and water tests without booking, services by bench slot (faq).
- Company line: "© 2026 Mainspring Watch Workshop Ltd, Edinburgh" and the Privacy and Terms of repair links (footer).

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout: the steps as a list, the mail-in route as a grid, the columns in place. The opening photo then stays full screen and still behind both opening screens, its round window is an empty space, and the menu bar keeps no solid ground, so it stays see-through over the page.
- In index.html the repair ticket form sends nothing and the thank-you line stays hidden, and the clock in the bar stays on 10:42. Only index.gsap.html shows the thank-you line after the required fields pass and keeps the clock live.
- Without JavaScript the menu still opens, but choosing a link leaves it open until you close it, and the bar does not hide on scroll. The care plan switch, the questions and the footer work without scripts.
- The seven steps and the mail-in route are long pinned stretches: the steps need about six times 64vh of scrolling, and on a short screen the open step has little room for its text.
- The unlit words of the statements are grey (a dimmer tone than the lit text) until the scroll reaches them, and the service rows that are not lit use the same grey, so check contrast if you lighten the page.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Mainspring left only in class names.
