# Free HTML mortgage broker website template with scroll animations and no libraries

Mortgage broker website template: this free HTML file suits an adviser who compares the whole market and books free calls. It holds an example agreement in principle, a chart of 94 lenders, a fee ledger, adviser portraits and a call-back form, in white and zinc with an amber glow. The motion is CSS, no JavaScript libraries, 27 KB gzipped.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/mortgage-broker-website-template/)** · **[Use this template](https://github.com/new?template_name=mortgage-broker-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/mortgage-broker-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/keylight/)**

<a href="https://8bsite.github.io/mortgage-broker-website-template/"><img src="previews/desktop.png" alt="Mortgage broker website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/mortgage-broker-website-template/"><img src="previews/phone.png" alt="Mortgage broker website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/mortgage-broker-website-template/"><img src="previews/scroll.gif" alt="Mortgage broker website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/mortgage-broker-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/mortgage-broker-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/mortgage-broker-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/mortgage-broker-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my brokerage: name, city, regulator wording, fee model and amounts, lender count, advisers, client stories, rates to show, hours, booking>. Replace first the firm name, the fees, the advisers and the stories. Motion is CSS plus the inline kit: keep the gate script, section ids, data-8b attributes and four method steps with four photos and four dots; add no library. Ask before changing the lender count. Never invent rates, fees, reviews, regulatory claims or contacts.
```

Working with Claude Code, Cursor or Codex, this mortgage broker website template moves quickest once the agent is given what only the firm knows: fee model, regulator wording, lender count, rates, advisers and stories. The demo made up every one, the 4.9 rating included. The lender count is the costly edit: the script draws one line per lender, but the chart's CSS times 94 lines around the bank's line, so a new count means new rules. The Claude Code steps, laid out in the guide to a [Claude Code landing page](https://8b.com/templates/for-claude-code/), cover folder setup and a first prompt.

No agent? Click **[Use this template](https://github.com/new?template_name=mortgage-broker-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: four links, a wordmark with a round mark, the phone, a Book a free call button and a Menu button; a menu overlay with five links. Scroll down and the nav bar lifts away; scroll back up and it returns, reduced motion or not.
- **Know your number before you fall for a house.**: a heading, a paragraph and two actions beside a card showing an example agreement in principle. On load the heading block rises in three beats and the agreement card follows a moment later.
- **Your bank shows you one shelf. We show you the whole market.**: a chart of 94 thin lines, your bank as one dark line, which light up and grow outward as you scroll, above three lender kinds. Scrubbed with the scroll, every line except the bank's grows from a fifth of its height to full and turns from pale grey to ember, outward from the dark line.
- **How it works**: four steps at the left; a held photo frame at the right wipes from one photo to the next with status chips. The photo frame is held by CSS while the steps scroll past; each new photo wipes up over the last, which shifts up and darkens, and the index dot moves on, all tied to the scroll.
- **Brokers can charge up to £995. Our fee is £0.**: a headline about the fee and a ledger of nine included services. The headline climbs out of a mask one line at a time, then the nine ledger rows light up in sequence, once.
- **The adviser on your first call is the one who hands you the keys.**: four adviser portraits on a dark ground, each opening from a narrow pill to a full frame. Every adviser portrait widens from a thin pill into its whole frame as the photo brightens, staggered along the row, and the text lifts into place.
- **Bought, moved, switched.**: three client stories with a photo, a quote, names and a result. The heading climbs one line at a time, and each client photo comes up from dim and slightly zoomed as it scrolls into view.
- **A fixed rate ends. We're already watching.**: a held section where a rate-switch timeline of four panels runs sideways while the ground warms from white to amber. Held on screen: the intro and four panels run sideways for about 1,300 px of scrolling on a 1440 px screen, a line fills under them, each dot pops as it is reached and the ground warms from white to amber.
- **Start with a free mortgage review.**: a photo with a glass panel comparing two monthly payments beside the free review offer. The photo settles from a zoom, the glass panel rises from below and the payment line draws left to right.
- **Questions people ask before the first call**: six questions and answers (native details) with a phone line. The heading rises, then the six rows light up in turn, once; open a question and its plus becomes a minus.
- **The keys are closer than they look.**: a glowing disc behind a house photo, the contact details and a call-back form on a dark ground. The glow disc rises and swells behind the photo while the photo settles from a zoom.
- **Footer**: a white card on the near-black ground with the logo, a tagline, a button, two link columns and a regulatory text with the copyright.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page ground, the nav bar, the footer card and the call-back form card, text on the dark sections  
![#18181b](https://img.shields.io/badge/-%2318181b-18181b?style=flat-square) body text, the dark buttons, the advisers section ground, the bank's line in the chart, the switch dots and fill line  
![#62626b](https://img.shields.io/badge/-%2362626b-62626b?style=flat-square) secondary small text and the descriptions in the fee ledger  
![#f4f4f5](https://img.shields.io/badge/-%23f4f4f5-f4f4f5?style=flat-square) alternate ledger rows, the FAQ section ground, the form fields  
![#ffb547](https://img.shields.io/badge/-%23ffb547-ffb547?style=flat-square) amber: the middle of the glow gradient, the switch section's final ground, adviser specialities, the method index dots, the line in the offer panel's chart  
![#fc5f2b](https://img.shields.io/badge/-%23fc5f2b-fc5f2b?style=flat-square) ember: the chart lines other than the bank's, bullets and step markers, the round badge icon behind the white tick, the link underline on hover, the end of the glow  
![#120d0a](https://img.shields.io/badge/-%23120d0a-120d0a?style=flat-square) warm near black: the contact section and footer ground, the backing of the photo frames, the dark photo chips and the offer panel  
![#a1a1aa](https://img.shields.io/badge/-%23a1a1aa-a1a1aa?style=flat-square) muted small text, such as the one-line adviser notes and the photo chip subtitles  
![#e4e4e7](https://img.shields.io/badge/-%23e4e4e7-e4e4e7?style=flat-square) hairlines, field borders, the pale start of the chart lines and the dimmed ledger and FAQ rows before they light up  
![#ffe3b3](https://img.shields.io/badge/-%23ffe3b3-ffe3b3?style=flat-square) the cream centre of every glow: the first screen, the button hover, the logo mark and the contact disc

**Host Grotesk**: the only typeface, loaded as one variable file for weights 400 to 600: regular headings with tight tracking, medium labels and buttons, a semibold wordmark (Google Fonts). Two-column grids carry most sections, heads mostly split 7 to 5, content mostly 6 to 5. A photo frame stays held beside four scrolling steps, the fee is a nine-row ledger with zinc stripes on alternate rows, advisers sit four across on a dark ground, and the stories swap photo sides. Small ember dots repeat as bullets and markers, and a glowing dot is the logo mark. Grounds run glow, white, dark zinc, white, amber, white, light zinc, near black.

## Questions

**Does it include regulatory wording for a UK or US broker?**  
It includes demo wording only. The footer says the firm is authorised and regulated by the Financial Conduct Authority and carries a repossession warning, and the prices are in pounds. Replace them with the wording your regulator and compliance officer require; the page shows no firm reference number.

**Does the call-back form send anything?**  
No. The script validates the required fields, wipes the form and displays a thank-you line; no call request leaves the page. Requests could go to Formspree or Netlify Forms, or the Book a free call buttons could open a Calendly or Cal.com link. Replace the contact script then: it clears the fields before a plain post could send them.

**Is GSAP required here, and what appears in older browsers or with reduced motion?**  
No. The movement is done by CSS scroll-driven animation with one small inline script, 27 KB gzipped where the GSAP build is 74 KB. older browsers, and reduced motion, get no scroll motion or smooth wheel: the chart stands lit, the method frame keeps its first photo and the switch panels sit in a grid. The load-in still plays there.

## Is it the right base?

As a mortgage company website template it fits a small advice firm that sells a free call and explains a process. A practice with fixed monthly fee plans suits the [accountancy](https://8b.com/templates/evenkeel/) template better. This is the lighter build, which keeps the look and the scroll behaviour but drops the animation library: 27 KB gzipped, where the GSAP version is 74 KB. Booking is where it falls short: submitting the call-back form posts nowhere, and there is no rate calculator. 8B's builder needs no code.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/mortgage-broker-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 115 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 91 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
