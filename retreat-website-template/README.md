# Free HTML retreat website template with scroll animations and no libraries

Retreat website template on one free HTML page for a meditation centre or retreat house, covering dated retreats with prices, an eleven-row daily timetable, three teachers, four rooms and an enquiry form. Pale grey grounds, hairline serif capitals and lake photography set the calm. No JavaScript library is loaded, and with AGENTS.md Claude Code or Codex can adapt it.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/retreat-website-template/)** · **[Use this template](https://github.com/new?template_name=retreat-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/retreat-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/tarn/)**

<a href="https://8bsite.github.io/retreat-website-template/"><img src="previews/desktop.png" alt="Retreat website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/retreat-website-template/"><img src="previews/phone.png" alt="Retreat website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/retreat-website-template/"><img src="previews/scroll.gif" alt="Retreat website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/retreat-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/retreat-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/retreat-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/retreat-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my retreat house: what we teach, retreats with dates and prices, daily timetable, teachers, rooms, address, how guests enquire, charity or company details>. Replace first the name, the five retreat cards, the timetable, the three teachers and the four rooms. Keep the section ids, eight practice parts, four rooms and the data-band values, and set each --len to its text's character count. Ask me for missing facts and never invent prices, dates, teachers, contacts or charity numbers.
```

Planning to vibe code the site? This retreat website template for Claude Code, or for Cursor and Grok Build, works well once the agent has been given what only your house knows: retreat names, dates, prices, timetable, teachers, rooms, address and phone. The sample house in the demo has invented all of them. Want to [create a website with Claude Code](https://8b.com/templates/for-claude-code/) from this file? Hand it AGENTS.md as well, and leave the section ids alone.

No agent? Click **[Use this template](https://github.com/new?template_name=retreat-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: fixed bar over the photo: wordmark, six section links, Book a stay button; hides on scroll down; phone menu overlay. The header with the wordmark drops out of view as you read downward and comes back on any upward scroll; once you have moved off the first screen it turns grey.
- **Tarn**: two screens: a dark doorway photo with a large wordmark, a tagline and two buttons, then a grey screen with a definition, a lake photo and a closing word. On load the photo settles and the headline rises; on scroll the doorway photo narrows to a line that tips flat and the lake opens up and down from it.
- **Sit down. Stay.**: a pinned wheel: eight parts of the practice around the heading "Sit down. Stay.". Pinned for about one screen of scrolling: eight labels travel out along drawn rays from behind the heading to a wheel while the heading shrinks.
- **A plain house, a long hall and the water at the door.**: asymmetric grid of three photos, a short intro and three house rules. The two large photos slide inside their frames against the scroll, the intro lines arrive one after another and the steps photo opens from a centre line.
- **Alone, together**: one pinned photo of a cushion hall, split in two halves that join under the words "Alone, together". Pinned for about two screens of scrolling: two halves of one photo slide together under the two words, then the picture fills the screen and the sentence fades in.
- **Retreats, 2026–27**: a horizontal track of five retreat cards with photo, kind, name, text, dates and price, after an intro. Pinned while the track of five cards slides sideways and each photo slides the other way inside its frame.
- **A day at Tarn**: timetable of eleven rows from 05:45 to 21:00 on a colour field that passes from dawn to night. A pinned colour field takes the band colour of the hour at the centre of the screen, from dawn grey through noon white to night.
- **Who sits with you**: sticky intro beside a list of three teachers, each with a black-and-white portrait, name, role and text. A hairline draws above each teacher and each portrait opens from a centre line as it arrives.
- **Where you sleep**: four rooms on one pinned screen: each photo wipes up over the last, with a caption and a marker beside its name in a list. Pinned for about three screens of scrolling: each room's photo wipes up over the last, the caption changes and a line draws beside the active name.
- **Before you come**: heading beside six questions as native details elements.
- **Come and sit.**: a misty lake band with "Come and sit.", then details (visit, call, write, arrive) beside an enquiry form. The lake photo widens from a thin vertical slit until it fills the width, and the two side words slide sideways into place at the edges.
- **Footer**: white footer: large wordmark, one line, copyright, four links.

## Design

![#e0e1e0](https://img.shields.io/badge/-%23e0e1e0-e0e1e0?style=flat-square) page ground, the opening's second screen, morning and afternoon bands of the timetable, teachers and contact grounds  
![#111212](https://img.shields.io/badge/-%23111212-111212?style=flat-square) text, the dark grounds of retreats and rooms, the door photo's ground, the night band, filled buttons  
![#575b5c](https://img.shields.io/badge/-%23575b5c-575b5c?style=flat-square) secondary text: notes, glosses, roles, field underlines, grey words under the opening  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) retreat cards, the noon band, the questions and footer grounds, text on dark grounds and photos  
![#b4b8b9](https://img.shields.io/badge/-%23b4b8b9-b4b8b9?style=flat-square) hairline rules and borders on light grounds, the evening band, the grid lines of the shared photo  
![#a0a5a6](https://img.shields.io/badge/-%23a0a5a6-a0a5a6?style=flat-square) the note about places under the retreats heading, on the dark ground  
![#c6cdd1](https://img.shields.io/badge/-%23c6cdd1-c6cdd1?style=flat-square) the dawn band of the timetable and the colour field it starts from  
![#3c4346](https://img.shields.io/badge/-%233c4346-3c4346?style=flat-square) the dusk band of the timetable and the ground behind retreat and room photos

**Kalnia**: the display voice in capitals at weights 100 to 200 and wide stretch: wordmarks, section headings, the timetable's times and the phone menu links. **Reddit Sans**: everything else: body text at 400, lead lines at 300, small tracked capital labels, buttons and form labels at 500 (Google Fonts). A twelve-column grid with wide gaps. The house section is asymmetric: three photos of different sizes around a short intro and three numbered rules. Retreats are white cards on a dark ground, the timetable is eleven wide rows with hairline times, and the teachers sit in a list beside an intro that stays put on wide screens. Headings are wide serif capitals, labels small tracked capitals. Photos are square-cornered; buttons are pills; portraits are greyscale.

## Questions

**Can I use it for a yoga retreat website or a guesthouse?**  
Yes, after a text pass. A dated programme, a daily timetable, teachers and four rooms fit a yoga, silent or wellness retreat as it stands. A venue that only sells rooms by the night is closer to [a small guesthouse](https://8b.com/templates/zaton/). The Cumbria address, prices and charity line are demo text.

**Where does the enquiry form send its messages?**  
Nowhere. In index.html the form carries no script: submitting reloads the page and the thank-you line stays out of sight. That line appears only in index.gsap.html, and neither build sends data. Point enquiries at Formspree or Netlify Forms, or swap the form for a plain email link. Weekly class sign-ups need [a wellness studio with classes by the week](https://8b.com/templates/senti/).

**Is there a way to get a retreat site like this with no code editing?**  
Yes. [8B's AI website builder](https://8b.com/) takes a line about your retreat house and lays out a fresh site rather than reusing this template. Anyone can design and restyle free of charge. Pro, at $9 monthly (billed yearly), adds SSL hosting, HTML export in full and AI edits in chat. It also works inside Claude and ChatGPT.

## Is it the right base?

Choose it for a quiet house that sells dated retreats and rooms around one fixed day, with a small team of teachers. A business that books a service at the customer's door, such as [a crew that cleans homes](https://8b.com/templates/homefolk/), needs a different structure. The honest weak spot is the enquiry form, which delivers no message until you wire it to a service of your own. No code? 8B's builder designs a new site.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, phone, email, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/retreat-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 126 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, Lenis 1.3.4 from jsDelivr, 102 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
