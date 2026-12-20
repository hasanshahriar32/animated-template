# AGENTS.md: kids clothing website template

One-page website for a children's clothing shop or small kidswear label that sells online and from a shop. One file, `index.html`, with inline CSS and scripts, no JavaScript libraries: the scroll motion is CSS scroll-driven animations plus a small inline motion kit; no build step, and none is needed for copy, colour or photo edits. A GSAP build of the same page is `index.gsap.html` (GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr): edit one of the two, not both.

## Files
Edit these files, not a page fetched by URL (that arrives as a summary).
```bash
curl -LO https://raw.githubusercontent.com/8bsite/kids-clothing-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/kids-clothing-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/kids-clothing-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/kids-clothing-website-template/main/CREDITS.md
```
Upload `index.html`, LICENSE and CREDITS.md; not this file, README.md, `previews/` or `nextjs/`. `nextjs/` is the same page as a Next.js project with Tailwind CSS v4 set up, for a React app or an AI builder such as Lovable, v0 or Bolt; it has its own README.md and AGENTS.md. Work in one of the two.

## Keep
- Every `id`, `data-8b-section`, `data-8b-motion` and `data-8b-part` (`section:<id>` styles, `scene:<id>` animation).
- The parts `tokens`, `base`, `system`, `layers`, `motion` and the `8b` style and script (motion runs only inside `@media (prefers-reduced-motion: no-preference) and (scripting: enabled)` and `@supports (animation-timeline: view()) and (order: sibling-index())`, and the script checks the same), and every other `data-8b-*` attribute (`data-8b-items` groups, `data-8b-off`, `data-8b-enter`): the CSS and the kit read them. Items ordered by `--i` follow their group; counts the CSS fixes are listed under Known limits (`data-8b-fixed` marks such a group).
- `style="--len:N"` = characters in that display line, spaces included: `Tumbli` is 6, `Bundles` is 7, `Say hello` is 9.
- The giant words are sized from the inline --len, the number of characters of the text: --len:6 on the name in the opening, --len:7 on "Bundles" and --len:9 on "Say hello". Change the number whenever you change one of those words. The small name next to the logo mark is plain text, and the mark is three SVG capsules coloured by --color-4.
- Several animations are written for fixed counts: eight pieces in the opening heap (placed by nth-child rules for wide screens and phones), five sizes (each carries inline --size-h, --size-focus and --sizes-div-size-bar-clippath-from, and phones use nth-of-type rules), five review cards (each carries an inline rotate-from, with a keyframe per card), three bundle cards and three coat names. Add or remove one of these and its animation CSS needs a matching rule; the four days of the drop, the parade and the three mending steps follow their lists.
- The script reads data-8b-motion (capsuleIn, roll, inkFill), data-8b-split (words, chars), data-8b-copies (the parade and the footer band are cloned, and the clones are hidden from screen readers), data-8b-box (measured sizes the drop, coat and bundle animations use) and data-8b-bar with data-8b-bar-after (the bar hide); the CSS reads data-8b-items to number the items of each list. Edit the text and photos in the originals, never in the clones, and keep these attributes on the elements that carry them.
- The capsule photo frames are CSS shapes (m-capsule and m-capsule-2) and the red bands, marker and line and the white dashed ring in the size, coat and mending sections are empty spans: recolour them through the --color variables, not by editing the animation CSS.
- Colours and fonts are variables in `:root` (`data-8b-part="tokens"`): `--color-1` #ffffff (page ground, lettering over the red and dark panels, white fact pills and the round badge), `--color-2` #141414 (text, primary buttons, the dark bundles panel, ink fact pills, step discs and the dark review cards), `--color-3` #5e5e5e (secondary text: intro lines, leads, form labels, review places and the grey start of the coat names), `--color-4` #dd3019 (the one accent: the opening's red panel, button chips, fold-down bands, markers, the mending line, the most chosen bundle card, the logo mark and focus rings), `--color-5` #f2f2f2 (quiet surfaces: review cards, the contact form, chips, fact pills, photo placeholders and the footer ground), `--color-6` #e2e2e2 (hairlines and rules, the menu button outline, and the pale start of text that fills with ink), `--color-7` #a8a8a8 (secondary text on the dark panel and on the dark review cards); body text needs 4.5:1 contrast.
- With reduced motion the page must read in full.
- Keep the header comment (its copyright notice is the one condition of the MIT license) and `<meta name="generator">`. Keep the "Design: 8B" footer link unless the site owner asks to remove it.

## Replace
- `data-8b-placeholder` (og-image, favicon, map, phone, email, social, form): real value in, attribute out; no value, remove the row (no image: drop `og:image`, set `twitter:card` to `summary`).
- Shop the drop button in the first screen: now #drop, the autumn drop section on the page; owner's target: your online shop or new-arrivals collection URL.
- The four Shop links under the autumn drop days (Shop puddle days, Shop climbing days, Shop party days, Shop sleepover nights): now #contact; owner's target: the collection page of each kind of day in your shop.
- The three Choose buttons on the bundle cards (Choose First steps, Choose Nursery kit, Choose Big school): now #contact; owner's target: the product or checkout page of each bundle.
- Get directions link in the shop section: now a Google Maps search for Brighton; owner's target: the Google Maps link of your shop.
- Instagram link in the contact details: now https://www.instagram.com/ (the visible handle is a placeholder); owner's target: the URL of your Instagram profile, and the handle shown next to it.
- Delivery and returns, Gift cards and Free repairs links in the footer Help column: now the FAQ and mending sections on the page; owner's target: your delivery policy, gift card and repair pages if you have them as separate pages.
- The form in `#contact` (fields `name`, `email`, `age`, `message`) sends nothing. Formspree: `action="https://formspree.io/f/<id>"` and `fetch` POST `new FormData(form)` first. Netlify: `data-netlify="true"` and a hidden `form-name`. Or delete it.
- The name Tumbli (any letter case); the favicon letter and colours in `<link rel="icon">`.
- Photos (32, Unsplash: opening 11, season-edits 4, size-lineup 5, hand-me-down 3, materials 4, free-mending 2, the-shop 1, footer 2): `src`, no `srcset`/`sizes`, `width`/`height` to the ratio, `alt`, CREDITS.md.
- `<title>`, meta description, og tags.

## Ask the owner for
All demo text, never to be invented:
- Place and shop: "Brighton", "The shop on Example Street", a yellow shop in the North Laine with a fitting room and a height chart (meta description, shop, footer, FAQ): put in your own town and shop.
- Ages and sizes: "ages one to ten" and five size bands with heights from 80 cm to 140 cm (opening, size line-up).
- Autumn drop: new pieces landing "on the third of October" and twelve priced pieces from £8 to £44 (autumn drop).
- Bundles: First steps £58 for seven pieces, Nursery kit £96 for ten, Big school £128 for twelve, with their contents; "Swap any size free within sixty days" (bundles, FAQ).
- Fold-down hems: "four extra centimetres" held by one loose stitch, "most pieces last two summers" (size line-up, FAQ).
- Mending promise: free for life on anything with the label, "within a week", posted home at no cost, £5 credit for clothes brought back, and the Brighton baby bank (mending, FAQ).
- Delivery and gift cards: orders before two leave the same day, free tracked delivery over £40, next-day for £5, gift cards from £10 that never expire (FAQ).
- Materials: organic cotton jersey washed at sixty degrees, needle cord, a shell "spun from used bottles" with taped seams, lambswool "knitted in the Scottish Borders" (materials, opening, meta description).
- The coat story: Isla, Arlo and Wren with their winters, "Preston Park" and "a label for three names" (hand-me-down, opening).
- Opening hours: Monday to Friday 9:30 to 17:30, Saturday 9:00 to 18:00 with "story morning at half past ten, with juice", Sunday 11:00 to 16:00 (the shop).
- Reviews: Hannah (Hove), Tom (Lewes), Priya (Kemptown), Jo (Worthing) and Callum (Brighton) with their children's names and quotes (parent reviews).
- Address, phone, email and Instagram handle of the demo shop (the shop, contact): replace with your own contacts.
- Legal name: "Tumbli Ltd" in the footer and the copyright line: put in your own registered name.
- Promise of a reply: "we answer within a day" and the thank-you line "We will write back within a day" (contact).

## Known limits
- The scroll motion plays in Chrome and Edge 138, Safari 26.2 and Firefox 159 or later. Older browsers, reduced motion and switched-off JavaScript show the finished layout without it: the days sit in a grid, the sizes and bundles at rest, the review cards tilted in a row (two columns under 1024px, one under 600px). The parade, the footer band and the turning logo mark stand still too. With motion allowed in an older browser or without JavaScript, the two dividers of the opening band stay hidden under their white cover from 760px up.
- Without JavaScript the bar does not hide on scroll and the parade and footer band are not cloned; the phone menu opens but stays open after a link is tapped until the button or Escape closes it, and the FAQ and page links work. In index.html the menu button keeps the label "Open the menu" while open. With reduced motion the bar still hides on scroll. The wheel smoothing runs only with a mouse or trackpad, motion on and a browser that plays the scroll motion.
- The message form sends nothing: it posts to #contact and needs your form service. The thank-you line is shown by the script of index.gsap.html only; the main index.html has no script for it.
- The scroll animations keep their counts (eight heap pieces, five sizes, five reviews, three bundles, three coat names), so a different number needs matching rules in the animation CSS.
- The autumn drop, the coat stage and, from 760px, the mending stage are pinned and take the full screen height, and the pale grey start of the inkFill text is low contrast until it fills; check both on short landscape phone screens.

## Check
375 and 1440 px, reduced motion on, a browser older than Chrome 138, Safari 26.2 or Firefox 159 (the finished static layout), console clean; `data-8b-placeholder` and Tumbli left only in class names.
