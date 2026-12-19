# Free HTML group fitness website template with scroll animations and no libraries

Group fitness website template as a free HTML file for a class and pass studio: seven classes, a fifty-minute class arc, four coach cards, a weekly timetable, a monthly roller night and a free-class form. Retro 80s pastels, striped suns and spinning stickers. CSS drives the scroll effects with no JavaScript libraries, while Claude Code or Cursor can follow AGENTS.md.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/group-fitness-website-template/)** · **[Use this template](https://github.com/new?template_name=group-fitness-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/group-fitness-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/highkick/)**

<a href="https://8bsite.github.io/group-fitness-website-template/"><img src="previews/desktop.png" alt="Group fitness website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/group-fitness-website-template/"><img src="previews/phone.png" alt="Group fitness website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/group-fitness-website-template/"><img src="previews/scroll.gif" alt="Group fitness website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/group-fitness-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/group-fitness-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/group-fitness-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/group-fitness-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my studio: name, city, address, classes with lengths and levels, weekly timetable with coaches, pass prices and rules, a monthly event, desk hours, how members book>. Replace the brand name, classes, timetable, passes, coaches and quotes first. Motion is CSS scroll-driven animation plus the inline motion kit: keep the gate script, ids, data-8b-* attributes and the classes AGENTS.md lists; set --len on the event word and footer wordmark; add no animation library. Never invent prices or hours; ask me.
```

Before Claude Code, Cursor or Codex touches this group fitness website template, it needs the facts: class names and lengths, the weekly timetable, pass prices, coach names, desk hours, address and how members book. Swap those in along with the brand name, then set --len on the event word and the footer wordmark. The timetable line says twenty-four classes while the columns hold 22, so correct the line. If you vibe code it, never invent prices or dates. The nextjs folder holds the page as a [React design template](https://8b.com/templates/react/), one component per section, and it takes the same facts.

No agent? Click **[Use this template](https://github.com/new?template_name=group-fitness-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: wordmark, five links in a pill, a free-class button; a round menu button and full-screen menu on small screens. The bar slides away on a downward scroll past 120px and returns on any upward scroll.
- **Sweat like it’s 1986**: two screens: a jumping photo between the halves of the h1 "Sweat like it's 1986" with stickers, then a sunset floor with a three-line promise and two snapshots. On load the headline halves slide in, the photo tilts into place and the stickers pop in and then bob; over about one screen of scrolling, without a hold, the halves part, the photo sinks and turns until it sets behind the sunset floor, the striped sun rises and the promise lines and snapshots slide in.
- **Seven classes. Pick your noise.**: seven classes as a list of big names where the row in the middle of the screen is lit with a lime band, a photo and details. The class row closest to the centre of the screen lights up: a lime band wipes in behind its name, the photo pops up at a tilt and the details slide across.
- **The fifty-minute arc**: a held screen where an orange sun rides an intensity curve while four phases light up. The arc stays pinned while about one and a half screens scroll past: the lime curve draws itself, the orange dot rides along it and the four phase blocks light up in turn.
- **One big loud room**: facts about the studio room beside a pile of five tilted photos. The five photos fly in from alternating sides, tilted, and settle into a pile as it scrolls toward the middle.
- **Your coaches**: a held screen where four coach cards roll past sideways with striped suns. Held while the heading and four coach cards slide sideways; each striped sun rolls round and each portrait swings into place as its card arrives.
- **This week on the floor**: a seven-day timetable of class slots with times and coaches. Each day's slots stamp in one after another with a small overshoot and tilt as the column comes into view.
- **Rewind Fridays**: the monthly Rewind Friday night: a wordmark that glides in with colour ghosts and rewinds away, two photos and the event facts. The Rewind word glides in from the right with coloured ghosts trailing it, settles with a pink offset, then slides off to the left while the two photos drift in opposite directions.
- **Pay your way**: three passes drawn as tickets with a stub, a price, a description and a button, and a first-class-free note. The three tickets stamp in one after another, the heading rises and two stickers turn as they scroll past.
- **The regulars**: five member quotes on cards that stand up from a flat board. The quote board stands up from a steep backward tilt while the five cards pop up one after another.
- **Your first class is on us**: free-class form on the left, three info cards on the right. The three info cards stamp in a single time when they enter the bottom of the screen.
- **Footer**: a giant wordmark, three columns and a base line. One sticker turns and drifts while the footer scrolls past.

## Design

![#f3f3f2](https://img.shields.io/badge/-%23f3f3f2-f3f3f2?style=flat-square) page background, upper half of the opening, the gridded timetable ground and the contact section  
![#111014](https://img.shields.io/badge/-%23111014-111014?style=flat-square) text, every border and offset shadow, and the near-black ground of the arc and Rewind sections  
![#e7d9ea](https://img.shields.io/badge/-%23e7d9ea-e7d9ea?style=flat-square) lilac ground of the classes, coaches and passes sections, the quote board and the second opening screen's dusk  
![#eda2cf](https://img.shields.io/badge/-%23eda2cf-eda2cf?style=flat-square) pink ground of the room, quotes and footer, the opening floor, the phone menu and the button hover stripes  
![#f2913e](https://img.shields.io/badge/-%23f2913e-f2913e?style=flat-square) orange in the striped suns, the dot that rides the arc, three disc and arc stickers, the triangle sticker's gradient and a ghost behind the Rewind word  
![#d8df3d](https://img.shields.io/badge/-%23d8df3d-d8df3d?style=flat-square) lime: default button fill, class band, badges, highlighted cards, the curve and the headings on near-black grounds  
![#84ade0](https://img.shields.io/badge/-%2384ade0-84ade0?style=flat-square) blue cards, two arc stickers, the footer wordmark's second shadow and a ghost behind the Rewind word  
![#0b8f6c](https://img.shields.io/badge/-%230b8f6c-0b8f6c?style=flat-square) green, the fill of the zigzag sticker in the passes section  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) nav pill, photo frames, form fields, white cards and text on the near-black sections

**Mozilla Headline**: weight 700 at 75% width, uppercase: the h1, section headings, class names, day names and menu links. **Pliant**: weight 900 italic at 125% width, uppercase: the nav wordmark, the Rewind word, pass prices and the footer wordmark. **Onest**: body text at 400, lead paragraphs at 500, and tracked uppercase labels and buttons at 600 and 700 (Google Fonts). A centred headline splits around a tilted portrait on the first screen. Grounds then alternate between lilac, pink and pale grey, with two near-black sections. Uppercase display type runs up to 170px. Content sits in rows and grids: seven class rows with the name in the middle, seven day columns on wide screens, three tilted pass tickets and a six-column quote board. Photos and cards tilt a few degrees, and inline SVG stickers repeat in the margins.

## Questions

**Does the class timetable take bookings?**  
No. The 22 timetable slots sit in seven day columns, and every Book button scrolls to the free-class form, which only displays a thank-you line and sends nothing. To take sign-ups, attach the free-class form to Netlify Forms or Formspree, or aim the Book buttons at your own system, such as Mindbody, Glofox or Momence.

**What does the page do on a phone, in an older browser or when motion is reduced?**  
Under 960px the nav links collapse into a round menu button. Browsers that cannot run CSS scroll-driven animations (older browsers), and visitors on reduced motion, get everything in its final layout with ordinary scrolling: the arc fully drawn, the coaches as a grid, no lime class band. In older browsers the opening load-in and bobbing stickers still play.

**Is there a way to get a studio site like this without editing code?**  
Yes. Tell [8B's AI website builder](https://8b.com/) about the studio in a sentence and it designs a fresh site of its own, not this one. Designing and restyling stay free, and the Pro plan, $9 a month on yearly billing, brings AI edits in chat, hosting with SSL for publishing and a full HTML export. It runs in Claude and ChatGPT.

## Is it the right base?

Pick it for a studio with a loud personality and a short list of classes. A gym after a calm, measured look is closer to the [training club](https://8b.com/templates/arcline/) template, and a personal trainer website template wants one coach and no timetable. This page is the light build, with the studio's look and motion intact and no script pulled from a CDN, and it ships in one file of roughly 29 KB gzipped, while the GSAP version weighs 83 KB and adds four requests.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, form, phone, email, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/group-fitness-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 126 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 121+ (it uses color-mix(), :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, MotionPathPlugin, Lenis 1.3.27 from jsDelivr, 101 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
