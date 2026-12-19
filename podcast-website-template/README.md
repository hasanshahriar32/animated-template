# Free HTML podcast website template with scroll animations and no libraries

Podcast website template, free, as one plain HTML file for a podcast network: a paid shelf, a featured episode, a row of eight shows, an author grid, a free studio and live dates, on orange, yellow and lavender tiles. Among the free podcast website templates it fits a network more than one show. AGENTS.md briefs Claude Code, Cursor or Codex.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/podcast-website-template/)** · **[Use this template](https://github.com/new?template_name=podcast-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/podcast-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/gabble/)**

<a href="https://8bsite.github.io/podcast-website-template/"><img src="previews/desktop.png" alt="Podcast website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/podcast-website-template/"><img src="previews/phone.png" alt="Podcast website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/podcast-website-template/"><img src="previews/scroll.gif" alt="Podcast website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/podcast-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/podcast-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/podcast-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/podcast-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my podcast network or studio: name, shows and hosts, author count, paid tier and price, featured episode, studio, live dates, pilot submissions, contacts>. Keep the gate script in the head, the motion kit, the section ids, the data-8b-section, data-8b-motion and data-8b-items attributes, the classes AGENTS.md lists and three submission steps; add no animation library. Set the footer wordmark's --len to the new name's length. Never invent prices, payouts, dates or contacts; ask me.
```

When you vibe code this podcast website template inside Claude Code, Cursor or Codex, start by giving the agent whatever only your network knows: the author count, the Plus price, show names and hosts, the studio address and opening hours, live dates and venues, and how pilots are submitted. The demo made all of those up, and the guest and the transcript as well. Faces have named alt texts, so change names and photos together. Your agent can also start from the nextjs folder, where this page is a [free Tailwind template](https://8b.com/templates/tailwind/) for Next.js 16 with Tailwind CSS v4 included.

No agent? Click **[Use this template](https://github.com/new?template_name=podcast-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: sticky top bar: wordmark, search field, author count with three faces, Log in, Join, a menu button; hides on scroll down; menu overlay with search and ten links. The navigation bar hides itself after a brief scroll downward and reappears as soon as you scroll up; reduced motion leaves this running.
- **Curious how things get made?**: the first screen: a full orange field with the headline, a paragraph about the paid Plus shelf, a button and three Plus series rows. On load a white loop draws itself while the heading block and the three series rows fade in, sliding from the right in turn.
- **This week: the bridge that sings**: a featured episode: sticky player card beside a six-line transcript whose words light up as you scroll. Tied to scroll: transcript words go from faint to full ink in reading order while the orange waveform fills left to right, and the heading rises line by line.
- **Shows for every odd curiosity**: eight show tiles in a row that scrolls sideways while the section is pinned, with colour trails behind the tiles. The shows stage stays pinned while the eight tiles in the row travel sideways, each tile dragging three colour copies in proportion to scroll speed that fold back when scrolling stops.
- **1,200 authors, one rule: be curious out loud**: grid of six author cards with round photos plus a count card, "+1,194 authors and a chair for you". The six faces and the count circle begin as a single fanned stack and glide into their grid positions while it scrolls into view, then names and bios fade up.
- **A booth with a red floor, free for our authors**: a free recording studio for authors: heading, text, button, two photos and four fact tiles. The heading rises, and the four fact tiles slide in from the left trailed by two colour copies each.
- **Add your podcast in three steps**: three numbered steps along a looped line; an orange chevron disc rides the line as you scroll. An orange chevron disc rides the looped line, or a vertical rail on phones, and each numbered disc fills with colour as it arrives.
- **Gabble Live: shows with an audience that laughs back**: four live show dates in a list beside a photo of an audience. The heading rises, then every one of the four live date rows slides in from the left with colour copies trailing it.
- **Ask a show anything**: a pinned chat of three voice notes from listeners and three replies from shows. Held in place for about 1.3 screens of scroll: the first of the six chat messages is already there and the other five pop in from their own sides while the thread slides up.
- **Questions people ask before they press play**: five questions as native details rows. Question rows slide in from the left with colour copies, and the plus icon turns into a cross as a row opens.
- **Say hello**: three colour bands: Write (email), Call (phone), Visit (address). Tied to scroll: the three bands slide in from alternating sides trailing colour copies, and each value follows a beat later.
- **Footer**: footer: seven links, two social links, a drawn loop with a large wordmark, copyright with the Design: 8B credit and a privacy link. The loop line at the top right of the wordmark draws itself once its top reaches 88% of the screen height.

## Design

![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) page ground, listener chat bubbles, live date rows, two studio fact tiles, FAQ rows, text on the ink sections  
![#1e1c22](https://img.shields.io/badge/-%231e1c22-1e1c22?style=flat-square) text, the shows, live and footer grounds, dark buttons, favicon letter  
![#ff6b1f](https://img.shields.io/badge/-%23ff6b1f-ff6b1f?style=flat-square) the opening field, main buttons, show replies in the chat, the author count circle, the submission marker, the footer loop  
![#f9e38c](https://img.shields.io/badge/-%23f9e38c-f9e38c?style=flat-square) studio ground, yellow show and contact tiles, live date blocks, the first step's fill  
![#cdbbf8](https://img.shields.io/badge/-%23cdbbf8-cdbbf8?style=flat-square) letters ground, player card, lavender tiles, light text on the ink sections  
![#f1f0f3](https://img.shields.io/badge/-%23f1f0f3-f1f0f3?style=flat-square) FAQ ground, grey pills such as search and Log in, the FAQ icon discs and the menu button  
![#646069](https://img.shields.io/badge/-%23646069-646069?style=flat-square) secondary text, captions, search placeholder  
![#a98af2](https://img.shields.io/badge/-%23a98af2-a98af2?style=flat-square) submission loop line, step ring borders and phone rail, the voice note waveform marks  
![#b8860a](https://img.shields.io/badge/-%23b8860a-b8860a?style=flat-square) only in leftover rules for a first screen that is no longer in the page, nothing visible uses it  
![#6a45d6](https://img.shields.io/badge/-%236a45d6-6a45d6?style=flat-square) show names on the author cards

**Funnel Display**: section headings, the logo and footer wordmark, the large menu links, transcript quotes and step titles, at regular weight except the medium logo and wordmark. **Google Sans**: body text, buttons, badges, labels and the card and show titles, at regular and medium weight (Google Fonts). Big rounded tiles carry the page. The opening is a full-height orange field with a drawn white loop, the heading and three paid series rows. A sticky player card runs beside a six-line transcript, the shows are tall photo tiles in one sideways row, and authors are round faces in a wrapped grid. A looped line with three numbered discs links the submission steps. The footer wordmark fills the width.

## Questions

**Does it have an audio player or an RSS feed?**  
No. The waveform and the timestamps are decoration, and Listen to episode 41 only jumps to the shows section. Link that button to your episode page or embed your host's player, and make the apps answer in the questions describe your real feed. The page neither reads nor builds a feed.

**Does it work in older browsers, on phones and with reduced motion?**  
Yes, with less motion. Reduced motion switches CSS scroll-driven animations off, and older browsers have no support for them, so this podcast template appears laid out and scrolls normally: shows in a four by two grid, the full chat thread, transcript in full ink, every step filled. Hover effects stay, and the navigation bar still hides on scroll down.

**What do I have to connect before launch?**  
The search fields send people to /search, which does not exist, so build that page or delete the fields. The pilot button opens a mailto link, and the tickets, Plus, voice note, Log in and listen buttons point to placeholder paths or anchors. There is no contact form. Without JavaScript the menu overlay cannot open.

## Is it the right base?

As a podcast site template, choose it for a network, collective or studio that wants a bright, friendly front door with a paid shelf and live nights. The look and motion are the same in this version, which loads nothing from a CDN: one file of 31 KB gzipped, where the GSAP version weighs 78 KB and adds four requests. A [membership community](https://8b.com/templates/softlife/) with its own sign-in suits another template. The page has no audio player. 8B also has an AI website builder.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, form, email, phone, map, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/podcast-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 126 KB, no build step. Chrome and Edge 111+, Safari 16.2+, Firefox 113+ (it uses color-mix(), container query units, cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 110 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
