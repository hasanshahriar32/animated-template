# Free HTML hearing aid website template with scroll animations and no libraries

Hearing aid website template: one free HTML file, no libraries, for an independent hearing centre. It has a four step free test, three hearing aid levels with a pair or one-ear price switch, a comparison with a chain, four audiologists and a call-back form. An included AGENTS.md guides Cursor (Grok Build), GitHub Copilot, Claude Code and Codex.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/hearing-aid-website-template/)** · **[Use this template](https://github.com/new?template_name=hearing-aid-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/hearing-aid-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/earshot/)**

<a href="https://8bsite.github.io/hearing-aid-website-template/"><img src="previews/desktop.png" alt="Hearing aid website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/hearing-aid-website-template/"><img src="previews/phone.png" alt="Hearing aid website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/hearing-aid-website-template/"><img src="previews/scroll.gif" alt="Hearing aid website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/hearing-aid-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/hearing-aid-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/hearing-aid-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/hearing-aid-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my hearing practice: name, address, hours, services, test steps and lengths, aid levels with pair and one-ear prices, trial and aftercare terms, audiologists and registrations, real reviews, how to book>. Replace first the brand name, prices, staff, reviews and address. Keep the section ids, the data-8b attributes AGENTS.md lists, seven sounds with seven photos and four test steps with four photos. Ask me for missing facts; never invent prices, registrations, reviews or contacts.
```

If you vibe code the clinic's site, this hearing aid website template for Claude Code is also set up for Codex and Cursor (Grok Build), and the agent goes furthest with what only the practice knows: aid prices, test timings, registrations, opening hours, patient reviews and each audiologist's name. The demo invents every one and the portraits are stock photos. Change the wordmark in the bar, the menu, the comparison and the footer in one pass. Teams on React can take the [Next.js template for vibe coding](https://8b.com/templates/nextjs-for-ai-agents/) version in the package.

No agent? Click **[Use this template](https://github.com/new?template_name=hearing-aid-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed bar: wordmark with an ear mark, five section links, phone number and Book a test button; hides on scroll down; popover menu on phones. The bar hides on scroll down after 160px and returns on scroll up, and with scroll motion on it turns from light text over a dark fade to white with dark text once the first sheet arrives.
- **Hear every voice at the table again.**: full-height photo first screen with headline, two buttons, three facts and a review card, then a white sheet with a statement, a note and a photo. When the page loads, the first photo eases in from a slight zoom while the copy lifts and three thin white rings spread on a loop; on scroll the photo shrinks and darkens under a veil, the copy drifts up, the white sheet docks flat and the statement's quiet consonants fill in one by one.
- **The sounds worth coming back for.**: heading and lead, then a held stage where one giant line of seven everyday sounds slides sideways while seven photos rise around it. The stage is pinned for about 2.6 screens (2.2 on phones) while the line of seven sounds slides sideways, the word at the middle turns from steel to ink and six of the seven photos rise as their words arrive.
- **One free hour, four unhurried steps.**: four numbered steps of the free test beside a sticky photo frame whose picture changes with each step. Four photos stack in a sticky frame; as each step passes 64 percent of the screen it lights up while the others fade to a third, and the photos of steps two to four sweep in over the last in four bands from the left.
- **A busy room is the hardest place to hear.**: full-screen photo of a busy restaurant held on screen while a sharp rounded window widens over a blurred copy. The photo is held for about 1.3 screens while a sharp rounded window widens to the full picture and a blurred copy fades out over the last fifth.
- **Hearing aids at one honest price.**: sticky heading with a pair or one-ear price switch and a list of what is included, beside three hearing aid levels with photos and prices. The six included items wipe in one after another and the three photos open from a slit; the pair or one-ear price switch works in CSS alone.
- **Independent, not a chain.**: comparison table of the centre against a typical chain, eight rows, with the centre's column drawn in navy. The navy column is drawn down the table cell by cell, each tick scaling in as the band reaches its row.
- **Audiologists, not salespeople.**: list of four audiologists with name, role, one line of text and a small portrait. Names rise out of a mask while their colour comes up from steel, and each portrait opens from a slit.
- **What our patients hear now.**: dark section with six patient quotes in two columns that drift against each other. The two columns of quotes drift in opposite directions and rest when the section is centred, and the quote nearest the middle lights up white while the others stay steel.
- **Questions before you book.**: six questions as native details elements beside a sticky heading with a phone link. The six questions wipe in one after another and open as native details elements.
- **Book a free hearing test.**: full-bleed photo with spreading rings, contact details and a call-back form on a white card. Here the photo grows out of a rounded inset until it fills the section, settling from a slight zoom as rings spread behind the form card.
- **Footer**: dark footer: large wordmark, a line about the centre, four columns of address, contacts and links, registration line. The four columns of address, contacts and links wipe in one after another.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page ground, cards, the first-screen button, the thin spreading rings and text on the dark grounds  
![#0b0c0f](https://img.shields.io/badge/-%230b0c0f-0b0c0f?style=flat-square) ink, the veil over the first photo, and the dark grounds of the quotes, the contact section, the footer and the phone menu  
![#f1f2f1](https://img.shields.io/badge/-%23f1f2f1-f1f2f1?style=flat-square) grey grounds of the test, comparison and questions sections, the hearing aid rows and the photo frames  
![#1f2a44](https://img.shields.io/badge/-%231f2a44-1f2a44?style=flat-square) navy: the main buttons, the centre's comparison column, the selected price switch, the review stars and initials  
![#7791a5](https://img.shields.io/badge/-%237791a5-7791a5?style=flat-square) steel for quiet marks: the sounds not yet heard, quotes not yet lit, patient names, rules, field borders, the chain's crosses and the starting colour of rising headings  
![#4f5560](https://img.shields.io/badge/-%234f5560-4f5560?style=flat-square) secondary text on light grounds: lead lines, step timings, field labels and the chain's column

**Matangi**: the only family, variable weight 400 to 700: medium headings with tight tracking, semibold step and question titles, body text at 500, and 650 weight uppercase labels and buttons (Google Fonts). A white sheet with rounded top corners rises over a full-height photo first screen that carries three facts and, above phone width, a review card. Section heads put the heading left and the lead right, above hairline-ruled steps and people. Aids are rounded grey rows with photo, price and trial link beside a sticky side column. The comparison is a three column table with the centre's column in navy; questions are rounded white cards on grey.

## Questions

**Is this hearing aid website template free, and can another clinic use it?**  
Yes, any clinic may use it. The MIT license covers the one index.html, about 116 KB with no libraries; the index.gsap.html build, about 99 KB, pulls in GSAP, ScrollTrigger, SplitText and Lenis from jsDelivr. A practice that tests eyesight could also start from [a template for a practice that tests eyesight](https://8b.com/templates/tessel-opticians/).

**Where do the call-back form's messages go?**  
Nowhere yet. The form asks for name and phone, both required, a choice of four visit options and a note. Neither a sending code nor a thank-you line ships in index.html; the confirmation text exists only in index.gsap.html. For delivery, wire in Formspree or Netlify Forms and write the wording a caller should see.

**How do I set an agent to work on it, and is there a hearing aid website design prompt?**  
Put AGENTS.md and index.html together in an empty folder, let the agent read AGENTS.md first, and then paste this page's prompt with the practice's facts. Cursor (Grok Build), Claude Code, Codex and GitHub Copilot all work from it. With Lovable, v0 or Bolt, use the design prompt below. A speech clinic may prefer [a template for speech and language therapy](https://8b.com/templates/pipit/).

## Is it the right base?

Choose this when the practice offers a free first appointment and tiered aids, and wants calm navy on white with large photos. A care service that visits people at home suits [a template for care at home](https://8b.com/templates/linnet/) better. The weak spot is length: the pinned line of sounds holds the screen for about 2.6 screens, 2.2 on phones. Without writing code, the 8B builder can design a different hearing site from a single sentence.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/hearing-aid-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 116 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.11 from jsDelivr, 99 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
