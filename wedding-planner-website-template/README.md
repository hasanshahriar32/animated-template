# Free HTML wedding planner website template with scroll animations and no libraries

Wedding planner website template: a single free HTML page made for a studio that plans garden weddings, with three priced packages, a four-season flower scroll, a timed wedding day, four weddings and an enquiry form. Of the free wedding planner website templates, it suits a studio selling fixed packages. CSS scroll motion, no libraries, about 30 KB gzipped.

[![License: MIT](https://img.shields.io/badge/license-MIT-blue)](LICENSE) ![one HTML file: no build](https://img.shields.io/badge/one%20HTML%20file-no%20build-orange) ![dependencies: none](https://img.shields.io/badge/dependencies-none-brightgreen)

**[Live demo](https://8bsite.github.io/wedding-planner-website-template/)** · **[Use this template](https://github.com/new?template_name=wedding-planner-website-template&template_owner=8bsite)** · **[Download ZIP](https://github.com/8bsite/wedding-planner-website-template/archive/refs/heads/main.zip)** · **[Template page on 8b.com](https://8b.com/templates/aubade/)**

<a href="https://8bsite.github.io/wedding-planner-website-template/"><img src="previews/desktop.png" alt="Wedding planner website template: first screen on a desktop" width="76.1%"></a> <a href="https://8bsite.github.io/wedding-planner-website-template/"><img src="previews/phone.png" alt="Wedding planner website template: first screen on a phone" width="21.9%"></a>

<p align="center"><a href="https://8bsite.github.io/wedding-planner-website-template/"><img src="previews/scroll.gif" alt="Wedding planner website template: scrolling through the first sections" width="40%"></a><br><sub>Scroll animation</sub></p>

## Use it with Claude Code, Codex, GitHub Copilot or Cursor (Grok Build)

Download the four files into your project folder (`curl.exe` in Windows PowerShell):

```bash
curl -LO https://raw.githubusercontent.com/8bsite/wedding-planner-website-template/main/index.html
curl -LO https://raw.githubusercontent.com/8bsite/wedding-planner-website-template/main/AGENTS.md
curl -LO https://raw.githubusercontent.com/8bsite/wedding-planner-website-template/main/LICENSE
curl -LO https://raw.githubusercontent.com/8bsite/wedding-planner-website-template/main/CREDITS.md
```

Then fill in the angle brackets and give your agent this prompt:

```text
Read AGENTS.md, then edit index.html. Make this the site for <my studio: name, area I cover, packages with prices and lead times, team, real weddings, quotes, reply time, how people enquire>. Replace first the studio name, the logo SVG, the packages, the timed day and the weddings. Motion is CSS scroll-driven animation plus the inline kit: keep the gate script, section ids, data-8b attributes, the --len numbers and the classes AGENTS.md lists, and add no library. Ask me for missing facts; never invent prices, weddings, quotes or contacts.
```

A vibe-coding session in Cursor, Codex or Claude Code begins with details only the studio knows: package names, prices and lead times, the team, venues, real weddings, quotes and a reply time. The demo invents all of them, plus a Bath address and three journal posts. Swap the name, the logo SVG and the prices first. Keep the section ids, the listed classes and each --len number, and update --len when a name changes. Opening the files in Claude Code is covered step by step where we build a [Claude Code landing page](https://8b.com/templates/for-claude-code/).

No agent? Click **[Use this template](https://github.com/new?template_name=wedding-planner-website-template&template_owner=8bsite)**, edit `index.html` on GitHub and turn on **Settings > Pages**.

## Sections and motion

- **Navigation**: top bar with the logo, a Check your date button and a dot-grid menu button; full-screen menu with ten links, email and phone. Scrolling down tucks the header bar away and scrolling up brings it back, while the nine dots of the menu button shift on hover.
- **Two planners, eighteen weddings a year, and every one of them started before the sun was up.**: orange colour field with the h1, a booking button, a tall couple photo and three facts. On load the heading, paragraph, buttons and facts rise in turn, and the couple photo eases in from a slight zoom.
- **Three ways to plan a garden wedding**: three planning packages as rows with price, inclusions and timing. Each line of the heading rises in turn, and a hairline above every package row draws across as that row arrives.
- **Every wedding starts with a flower in season**: four colour fields in a horizontal track, one per season, with a flower photo and a giant season word. Held on screen: the four season fields slide left as a track for three screen widths of scroll; from the second field on, each photo opens from a narrow strip to full width while the giant season word slides against the track.
- **Hand it over**: a heap of ten task labels carried into an ordered list, beside what stays with the couple. Held on screen on wide screens: ten task labels start scattered and tilted over the couple's half and are carried one by one into the list on the right; on phones each label slides in as it rises.
- **From first light to the last song**: a wedding day hour by hour beside a sticky frame of eight photos that change with the hour. Each hour's time swells to display size while its row crosses the screen, and the sticky photo frame slides the previous photo up to uncover the next.
- **Weddings we have planned**: four weddings as a mosaic of colour cards and photos. In each pair the colour card and the photo start swapped and slide past each other into the mosaic as they rise.
- **Two planners, both on the day**: two portraits and short bios of the planners. The heading rises and each portrait is revealed in four stair steps.
- **In their words**: four couples' notes as colour cards that stack like a deck. The four quote cards stick at stepped offsets, and each covered card shrinks slightly as the next slides over it.
- **Questions couples ask first**: six questions in native &lt;details&gt; with hairline rules. The heading lifts into place, and above every question a hairline is drawn across.
- **Journal**: three journal notes with a photo, date, title and link, rising onto one line. On wide screens the three journal notes begin at uneven heights, then settle onto one line as the section crosses the screen, their photos easing out of a close crop; on phones each note rises on its own.
- **Tell us the date and the garden**: an enquiry form beside the studio's email, phone, address and a gazebo photo. The heading rises and the gazebo photo is revealed in stair steps.
- **Footer**: wordmark, studio address, contact links and the copyright with the Design: 8B credit.

## Design

![#efefef](https://img.shields.io/badge/-%23efefef-efefef?style=flat-square) page ground and the grounds of the packages, weddings, quotes and contact sections, the spring field  
![#1c1c1c](https://img.shields.io/badge/-%231c1c1c-1c1c1c?style=flat-square) text, buttons, rules, the black day and journal sections, the winter field, one wedding card and one quote card  
![#8c8c8c](https://img.shields.io/badge/-%238c8c8c-8c8c8c?style=flat-square) the handover and footer grounds, the summer field, one wedding card, the grey quote card  
![#f0925c](https://img.shields.io/badge/-%23f0925c-f0925c?style=flat-square) the opening field, the autumn field, the logo chip, button hover fills, question markers, hour times on black, one wedding card and the orange quote  
![#ffffff](https://img.shields.io/badge/-%23ffffff-ffffff?style=flat-square) text on black and grey, the planners and questions grounds, the handover labels, one wedding card and one quote card, the footer wordmark  
![#5c5c5c](https://img.shields.io/badge/-%235c5c5c-5c5c5c?style=flat-square) secondary paragraphs and captions on light grounds  
![#a3a3a3](https://img.shields.io/badge/-%23a3a3a3-a3a3a3?style=flat-square) secondary text on the black sections and in the menu overlay

**Google Sans**: the only typeface, loaded as a variable font from weight 400 to 700 for every heading, label, paragraph and button, with an Arial based fallback (Google Fonts). A four-column grid with wide side margins. The opening puts three facts on the left, a tall couple photo next, and the heading in the right half, all on one flat orange field. Later sections swap flat grounds: pale grey, white, mid grey and black. Each heading sits left with a short paragraph in the right half, and hairline rules open the package rows and the questions. The season words and the footer wordmark are sized by their character count.

## Questions

**Is GSAP needed here, and how do the seasons and the packages look in older browsers or with reduced motion?**  
No. Movement comes from CSS scroll-driven animations and one small inline script, about 30 KB gzipped, where the GSAP version is 77 KB plus four extra requests. Older browsers, like any visitor on reduced motion, gets every section shown finished and the four seasons stack; the opening still plays on load in older browsers, and the header hides on scroll.

**Does the enquiry form send anything?**  
No. A script validates the required fields, empties the enquiry form and displays a thank-you line, but no couple's details ever leave the page. Hook it up to Netlify Forms or Formspree, or write a handler yourself. The Check your date and Tell us your date buttons only jump to the form.

**Can I use it as a portfolio of the weddings I have planned?**  
It works as a one-page portfolio: four weddings, four couples' quotes, a team section and a timed day carry the proof. The weddings are cards with a short line each, not full galleries, so add photos or pages if your work needs them. With new copy it also suits an event planning template for parties.

## Is it the right base?

As a wedding planning website it fits a small studio that sells fixed packages and wants an editorial feel. A party business with a lineup and ticket passes is closer to the [festival and event](https://8b.com/templates/ondo/) template. Here you get the light build, which keeps the seasons look and the scroll scenes of the demo without any animation library; it weighs about 30 KB gzipped, where the GSAP version weighs 77 KB. The weak spots: the journal links lead nowhere and the enquiry form sends nothing.

## Before you publish

- Replace what is marked `data-8b-placeholder` (social preview image, favicon, email, phone, form, social) and the invented demo facts; [AGENTS.md](AGENTS.md) lists them.
- The form sends nothing yet: connect it to Formspree or Netlify Forms, or remove it.

## Next.js version

The same page as a Next.js 16 project (React 19, TypeScript, Tailwind CSS v4 set up, static export) is in [`nextjs/`](nextjs/), with its own README.md and AGENTS.md:

```bash
npx degit 8bsite/wedding-planner-website-template/nextjs my-site
cd my-site && npm install && npm run dev
```

## Tech

No JavaScript libraries: CSS scroll-driven animations and a small inline motion script with its own smooth wheel scrolling, 136 KB, no build step. Chrome and Edge 108+, Safari 15.4+, Firefox 121+ (it uses :has(), cascade layers, small/dynamic viewport units). The scroll motion plays in Chrome and Edge 138+, Safari 26.2+ and Firefox 159+; in older browsers the scroll motion and the smooth wheel are off and each section shows its finished layout (a load-in or a loop may still play); with "reduce motion" on, the page is complete and nothing moves on its own (hover effects stay).

A GSAP build of the same page is [`index.gsap.html`](index.gsap.html): GSAP 3.13.0, ScrollTrigger, SplitText, Lenis 1.3.27 from jsDelivr, 108 KB; its scroll motion also plays in older browsers. Use one of the two files.

## License

MIT: use it for anything, personal or client work. The only condition: keep the notice in the HTML header (the comment at the top of `index.html`). Photos, fonts and libraries keep their own licences: [CREDITS.md](CREDITS.md). More free templates: [8b.com/templates](https://8b.com/templates/) · [github.com/8bsite](https://github.com/8bsite).
