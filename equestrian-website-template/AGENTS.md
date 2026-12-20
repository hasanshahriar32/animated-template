# AGENTS.md: equestrian website template

One-page website for a riding school and livery yard, for riders, parents and horse owners. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, Lenis 1.3.11 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/equestrian-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/equestrian-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/equestrian-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/equestrian-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `layout`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Marram` is 6.
- Three groups depend on counts: the grounds photos and tiles are paired by position (four of each, nth-child rules and three wipe timelines), the dot in the method is keyed to five rings beside five steps, and the livery table has seven body rows, each with its own anchor name. A different count needs those rules changed too. The herd track is measured by the script, so it takes any number of cards.
- The wordmark in the footer takes its size from style="--len:6" (letters in the brand name); update it when you rename. The three headline lines of the opening are separate spans, so keep the three-line split.
- Attributes that the CSS and the 8b script read: data-8b-motion (rise, plate, rule, mark) with data-8b-enter on the grounds marks and clinic rules, data-8b-items on the lists (the item index that the method numbers and the herd colour use), data-8b-split on the statement sentence, data-8b-box on the herd viewport and track, data-8b-bar and data-8b-bar-after on the header. The opening and contact ray bursts are inline SVG lines drawn by CSS, so recolour them through the colour variables in :root rather than editing the lines.
- The livery band, the method rings and the opening plate are CSS and SVG, not images. Photos are loaded from a remote photo service in the demo: replace every src with your own files.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #1c1c17 (the darkest ground: the header bar, the herd and livery sections and the footer), `--color-2` #26251c (ink for text, rules and form field lines on the light grounds, and the hover fill of buttons), `--color-3` #efede7 (page ground of the light sections, the panel and caption laid over the opening photo, and the skip link), `--color-4` #dad6c8 (sand fill of buttons and photo plates, and the sentence words of the statement before they fill with ink), `--color-5` #6b634a (second voice on the light ground: lead paragraphs, captions, second lines of the grounds tiles and ride texts), `--color-6` #2a3220 (deep olive ground of the method and clinics sections and the livery reading band), `--color-7` #f34e30 (the only accent: the arrow in the disc of the primary button), `--color-8` #f3f3f1 (light text and lines on the dark grounds, the ray burst over the photo and the disc of the primary button), `--color-9` #a5b08f (sage secondary text on the olive method and clinics grounds), `--color-10` #a19f93 (grey secondary text on the near-black herd and livery sections and the footer base line); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, phone, email, form, social): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Book a lesson buttons in the first screen and the footer, Plan a first ride in the statement, Book an assessment ride in the method: now #contact; owner's target: your online booking page, or keep #contact once the form is connected.
- The three ride titles (The Pine Ride, The Marsh Wall, The Strand) in rides: now #contact; owner's target: a booking page for each ride, or keep #contact.
- Enquire about a clinic button in clinics and Arena hire in the footer: now #contact (Enquire about a clinic) and #clinics (Arena hire); owner's target: your clinic booking or arena hire page.
- Ask about a space button in livery and Livery enquiries in the footer: now #contact and #livery; owner's target: a livery enquiry page, if you have one.
- Instagram link in the footer: now https://www.instagram.com/ (the Instagram home page); owner's target: your Instagram profile.
- Send enquiry button in the contact form: now the form has action="#" and method="post": it sends nothing anywhere; owner's target: your form service or backend address in the form's action.
- The form in `#contact` (fields `name`, `email`, `phone`, `topic`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Marram (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (16, Unsplash: opening 1, grounds 4, method 1, herd 6, rides 3, clinics 1): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Founding and size: "began in 1987 as eight stables and a tack room", forty-two horses, ten instructors, an indoor school (opening, herd lead).
- Prices of the rides: The Pine Ride £55, The Marsh Wall £70, The Strand £95, with durations and stages (rides).
- Livery: twelve liveries, the three packages and their contents, £265, £170 and £85 a week (livery).
- Clinic dates and prices: Sat 17 October £45, Sun 1 November £60, Sat 14 November £40, Sun 29 November £55, and the instructor Hannah Reeve (clinics).
- Hire rates: indoor school £30 an hour, outdoor arena £20 an hour, beach permit day £15 a horse (clinics).
- The horses: Bramble, Admiral, Peregrine, Sorrel, Moss and Patch with breeds, heights and ages, and their traits (herd, FAQ mentions Bramble and Moss).
- Place names and measures: Thornham, Holme Point, four miles of beach, two hours either side of low water, a sixty metre indoor school, a forty by twenty metre arena (opening, grounds, rides, caption Fig. A).
- Rules and promises: groups of four or fewer, two instructors to a ride, weight limit of 15 stone, hats and body protectors lent, rides moved free of charge if the wind is over thirty miles an hour (method, FAQ).
- Booking terms: two weeks ahead for weekend lessons, a month for summer beach rides, children from five, pony club mornings on Saturdays in term time for ages seven to fourteen (FAQ).
- Hours and contact: Tuesday to Sunday, 8am to 6pm, Mondays closed; the address 1 Example Lane, Thornham, Norfolk PE36 0ZZ, phone 01485 000 000 and yard@marram.example are placeholders (contact).
- The enquiry promise: "We answer every enquiry within one working day" (the form's thank-you line, shown only in index.gsap.html).
- Company details: "Approved riding school, licensed by the local council", company name, "Registered in England No. 00000000" (footer).
- Page title and meta description: the region of the yard ("the north Norfolk dunes"), "a herd of patient schoolmasters" and "beach rides at low tide" (head).

## Known limits
- In browsers without scroll-driven animations (older than Chrome and Edge 138, Safari 26.2 or Firefox 159), with reduced motion, or with JavaScript off, the page shows its finished layout without the scroll motion and without the headline's rise on load; the smooth wheel scrolling is off. Hover transitions keep working, and on wide screens the header still hides on scroll whenever JavaScript runs.
- Without JavaScript the header does not hide on scroll down and clicking a link in the open menu does not close it. The menu button itself still works.
- The enquiry form in index.html has no script: it posts to the page itself, sends nothing and shows no thank-you or error line; only the browser's own check of the required name and email runs. The scripted check with its error line and the thank-you line work only in index.gsap.html.
- The herd band is pinned for as much scroll as its track is wider than the screen, nearly two screens on a phone, and the sticky band can be tight on short screens; check it at 375 px with your own names and photos.
- The ray bursts are thin lines at about half opacity; keep real information out of them.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Marram left only in class names.
