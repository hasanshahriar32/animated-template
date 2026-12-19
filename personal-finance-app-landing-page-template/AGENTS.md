# AGENTS.md: personal finance app landing page template

One-page website for a personal finance or budgeting app, with rules, savings goals and a download section. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/personal-finance-app-landing-page-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/personal-finance-app-landing-page-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/personal-finance-app-landing-page-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/personal-finance-app-landing-page-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `allot` is 5.
- The lane bars, goal progress lines and income bars are CSS, not images. Each lane reads its share from an inline --share, each goal its saved fraction from --fill, and each month bar its height from --v against the plot's --a (the average); both are shares of the plot height, which stands for $7,200 in the demo, not of the tallest bar. Change the numbers and these together.
- The wordmark in the footer is sized from style="--len:5", the number of letters of the name; update it with the name. The sweep scene needs the charge--idle class on the rows that get struck and the data-8b-box attributes on the list and each row, which the 8b script measures.
- The weekday strips of the check-in are built by the 8b script from the single strip in the markup (data-8b-copies="6 children"); the seven weekday labels match the seven strips, so keep both at seven. The opening has four lane bands and the contact section four bars, and the scene styles address them by position.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #040706 (near-black ground of the first screen, the steady pay, privacy and footer sections, text on light grounds, lane fills, lane chips and idle flags), `--color-2` #ffffff (text on dark grounds, the rules, reviews and questions sections, the sweep ledger and the main buttons on dark grounds), `--color-3` #eef1ef (page background, the second screen of lane bands and the sweep and Sunday sections), `--color-4` #0d2520 (deep green ground of the budgeting for two, goals and download sections), `--color-5` #6bff9e (the one bright accent: scan line, progress lines, chart line, shortfall fills, button hover band and form field focus outlines, plus the dots on lane chips and idle flags, the logo stroke and three of the four closing bars), `--color-6` #565e59 (secondary text on light grounds, such as lane descriptions, usage lines and captions), `--color-7` #1c7a4a (the quieter green: the Free lane fill and the outline of amount chips in the rules); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, form, email): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Start free button in the first screen, the Get the app link in the navigation and the phone menu: now #contact; owner's target: your sign-up page or the app store page, or keep #contact.
- Download for iPhone button in the contact section: now https://apps.apple.com/; owner's target: your App Store page.
- Get it on Android button in the contact section: now https://play.google.com/store; owner's target: your Google Play page.
- Send message button of the question form in the contact section: now the form posts to #contact and sends nothing; owner's target: your form endpoint or support inbox.
- Write to us link in the questions section and the email link under the form: now #contact and a mailto link to a placeholder address; owner's target: your support address.
- The form in `#contact` (fields `email`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Allot (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (11, Unsplash: opening 3, together 1, reviews 3, goals 3, weekly-check-in 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Prices: "Plus is $4 a month" (opening, contact) and "$4 a month or $36 a year" (faq); "Free on iPhone and Android" (opening); lanes and rules stay free (faq, contact).
- Lane example: a $3,240 paycheck split into Bills 48% $1,555, Everyday 27% $875, Goals 15% $486 and Free 10% $324 (opening).
- Safe to spend: "$46.80", "9 days to payday", "Shared with Maya", "Rent paid in full" and the October chart days (opening card).
- Rules: $1,555 to Bills, a Friday top-up to $220, round-ups of about $38 a month, "Fridays at 6 am" (rules).
- Subscriptions: nine named charges with prices and usage lines (Flick+, Tunebox, Northside Fitness, Driftbox 2 TB, Parla, Keyring, The Daily Ledger, PhoneCare, Lumen Pro), "flags the ones you haven't touched in 60 days", "$863 a year", totals $118.93 and $46.95 (sweep).
- Income chart: twelve monthly amounts from $1.6k to $6.8k, $48,000 in a year, $4,000 paid out on the first of every month (steady-pay).
- Reviews: Theo Marsh (sound engineer, Chicago, "on Allot since 2024"), Amara Jones (teacher, Atlanta), Lena Kowalski (illustrator, Portland) and their quotes, "We haven't argued about money since March" (reviews). The portraits are stock photos of real people.
- Goals: Lisbon in May $1,240 of $1,800, a road bike $760 of $900, three months of rent $6,300 of $9,000 (goals).
- Privacy claims: read-only bank access that can be revoked, no ads and no data brokers, account data deleted within 30 days, backups included (privacy, faq).
- Coverage: "More than 11,000 banks and credit unions in the US" (faq).
- Support and company: a person answers "within a day" (faq, contact); "made in Chicago" and "Allot Money, Inc." (footer); the address hello@allot.example is a placeholder.
- Plus features: steady pay, the subscription sweep, shared lanes for two and unlimited goals (faq).

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout without it; hover effects and the FAQ keep working.
- Without JavaScript the smooth wheel scrolling, the bar that hides on scroll, the word splitting and the weekday strips stop; the phone menu is a native popover and still opens in current browsers, but tapping one of its links no longer closes it.
- The question form sends nothing in either page. The thank-you line works only in index.gsap.html; in index.html the status line stays hidden until you connect your own handler.
- In the sweep section the stage holds for 110vh on screens at least 901 px wide and 700 px tall; on shorter screens the scan runs while the list crosses the screen.
- The four bars at the bottom of the download section and the large footer wordmark are decorative and hidden from screen readers, so the name must stay in the copyright line.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Allot left only in class names.
