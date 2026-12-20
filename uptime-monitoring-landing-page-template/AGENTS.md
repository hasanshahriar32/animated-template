# AGENTS.md: uptime monitoring landing page template

One-page website for an uptime monitoring and on-call service that works for small software teams. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/uptime-monitoring-landing-page-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/uptime-monitoring-landing-page-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/uptime-monitoring-landing-page-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/uptime-monitoring-landing-page-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Quietpage` is 9.
- The 16 cities sit on the ring by their inline --i and the ring's --rg-n:16; keep --rg-n equal to the number of cities and renumber --i from 0. The red cities in the scroll motion are the 4th and 5th items, set by position (nth-of-type 4 and 5) in the scene:regions CSS, so changing which cities fail means changing those two rules, not only the markup.
- The footer wordmark depends on two numbers that repeat the length of the logo word: style="--len:9" on the word and --footer-len: 9 in the scene:footer CSS. Change both when the name changes. The monitor index is built from the five card names (data-8b-copies), so keep one name element per card. The setup cards stack by their inline --su-i (0 to 2).
- The 90 day strips are CSS gradients that cut the bar into 90 cells; a red or amber day is a mark placed by its inline --day (0 to 89), and its note uses the same --day; the zoom centres on the mark that carries data-8b-box="status-mark@section", so move that attribute with the red day. The opening panel steps and log rows light by position and stage, and the sheet marks carry data-op-stage values the CSS reads: keep five steps after the rail and five log rows, or adjust the scene:opening CSS.
- The logo mark, the ring, the strips, the graph and the rota bars are drawn with CSS and inline SVG, not images. Recolour them through the --color variables, keeping the status colours (up, down, warning) distinct.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #0a0a0b (ink: first screen, region card, status, alert and pricing grounds, footer, text on light grounds, the dark button), `--color-2` #ffffff (paper: page ground, the white sheet under the first screen, light text on dark grounds, field backgrounds), `--color-3` #8c8c8c (quiet grey: pending steps, secondary text and labels on dark grounds, field borders, the dimmed start of the three display words), `--color-4` #595959 (secondary text on light grounds: leads, FAQ answers, roles, captions), `--color-5` #ffe500 (the one accent: primary buttons, the live step, the Now bar, the Team plan card, the second setup card, the ticks, the footer wordmark), `--color-6` #e6e6e6 (grey grounds: the on-call and FAQ sections, the third setup card, the story cards), `--color-7` #161617 (raised dark panels: replay, monitor cards, alert tiles, plan cards), `--color-8` #2c2c2e (hairlines and borders on dark grounds, idle region dots, the step rail), `--color-9` #22d37a (status up: healthy regions, done steps, passing rows, the websites marker, the status page strips and bar), `--color-10` #ff5a47 (status down: the failing pill, the outage spike, the two failing regions, the red day), `--color-11` #ffaa2b (status warning: the certificate row, the degraded day, the SSL and domains marker), `--color-12` #3d6df2 (focus rings and the APIs marker), `--color-13` #b48cff (the cron jobs marker), `--color-14` #d0d0d0 (hairlines on light grounds, the rota grid, the rail of the monitor index, the empty photo frame), `--color-15` #ff7ad9 (the ports and ping marker); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, email, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Start free button in the navigation bar and Start monitoring free button in the first screen: now #pricing; owner's target: your sign-up or free trial URL.
- Create a free account, Try Team for 14 days and Talk to us buttons in the plan cards: now #contact; owner's target: your sign-up URL for each plan, and a sales or booking link for the last one.
- The email link in the contact section: now a mailto link to the placeholder address; owner's target: your support or sales address.
- Privacy, Terms and Data processing links at the bottom of the footer: now #contact; owner's target: the URLs of your legal pages.
- Contact form: now posts to # and sends nothing; owner's target: your form endpoint, or your own handler.
- The form in `#contact` (fields `name`, `email`, `team`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Quietpage (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (5, Unsplash: oncall 1, stories 4): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Service claims: "16 cities every 30 seconds", "confirms each failure from a second region", "Set up in four minutes", "Free for your first ten monitors" (opening, regions, setup, meta description).
- The replay: checkout-api, incident 214, "POST /v2/checkout returns 502 in Frankfurt and Paris", times from 02:14:06 to 02:17:18 and "resolved in 3 min 12 s", on-call Priya Dalgaard (opening).
- Region list: 16 airport codes and cities from IAD (Virginia) to GRU (Sao Paulo), with Paris and Frankfurt as the failing pair (regions).
- Monitor details: intervals (every 30 s, daily, twice a day, every minute), sample requests, readout values such as 412 ms and 23 days left, "30, 14 and 3 days ahead", the example domain renewal "14 Jan 2027" (monitors).
- On-call: names Maya, Jonas, Priya, Tom and Ana, the weekly rota and the ladder times 0, 5, 10, 15 and 25 minutes (oncall, setup).
- Status page sample: brand "Ledgerly", uptime figures 99.99, 99.97, 99.98 and 100 percent, the "14 Mar · partial outage, 11 min" note (status).
- Customers: Lena Halvorsen (Tallybook), Thandi Mokoena (Routewise), Mira Lindqvist (Pollen Health), Daniel Asante (Brightfold), their quotes and facts such as "Paged three times this year", "Two thirds fewer tickets", "failed silently for nine days"; the photos are stock (stories).
- Alert channels: "Twelve ways", "SMS in 40+ countries", the 12 named channels and what each does (integrations, FAQ).
- Prices and limits: Free $0 with 10 monitors and 3 minute checks, Team $24 per month with 50 monitors and 30 second checks, Business $79 per month with 200 monitors and 15 second checks, "14 days" trial, "cancel in two clicks" (pricing).
- FAQ promises: a private probe as "a single 8 MB binary", data stored "in Frankfurt and Stockholm", results kept "for 13 months", "Nothing breaks" when over the limit (faq).
- Place and hours: "Copenhagen time", replies "within one working day", the office address and company name (contact, footer).
- Footer: "© 2026 Quietpage ApS" and the line "software teams of two to twenty"; put in your legal name, address and team size.

## Known limits
- The contact form sends nothing. In index.html the browser checks the two required fields, then the form posts to # with no thank-you line; index.gsap.html stops the post and shows the thank-you text from data-sent, but sends nothing either. Connect a form service in either file.
- Older browsers, reduced motion and switched-off JavaScript show the static layout without the load and scroll motion: the replay panel stays on its start (red pill, Confirmed step, two lit log rows), the regions ring is still, the monitor index is not made, the stories sit in a grid, the setup cards stack and the footer has no wordmark. The phone menu is a native popover that opens and closes without JavaScript where popover is supported, but without JavaScript following a link in it leaves it open until the close button.
- The regions ring, the stories track and the setup cards are held by CSS sticky stages; on short screens (under 640 px tall) the first screen is not held, and the other stages leave less room around the content.
- The photos load from Unsplash and the fonts from Google Fonts at view time; replace the photos with your own files and host the fonts if you need no third party requests.
- The second sentence of each heading is dimmed to about 58 percent of its colour, and the grey step and region labels are small, so check contrast when you change the palette.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Quietpage left only in class names.
