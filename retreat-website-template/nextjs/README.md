# Tarn: retreat house website template for Next.js

A one-page website for a meditation or retreat house, with dated retreats, a daily timetable, teachers, rooms and an enquiry form, as a Next.js project: App Router, TypeScript, React 19, no UI or animation libraries. The scroll motion is CSS scroll-driven animations plus a small motion kit. It looks and behaves like the pure HTML and CSS version of the template: the two were compared screenshot by screenshot at desktop and phone widths, and the menu, the questions and the form were compared step by step.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

`next.config.mjs` sets `output: 'export'`, so the build is plain HTML, CSS and JS in `out/`: upload it to any static host or deploy the project to Vercel. To add server features (a form handler, API routes), remove `output: 'export'` and deploy to a Node host or Vercel.

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Title, description, Open Graph, fonts, the motion switch |
| `app/page.tsx` | The page: sections in order |
| `components/sections/` | One component per section: `Nav`, `Opening`, `Practice`, `House`, `Together`, `Retreats`, `Day`, `Teachers`, `Rooms`, `Faq`, `Contact`, `Footer` |
| `styles/tokens.css` | Colours and fonts: start here to restyle |
| `styles/sections/`, `styles/scenes/` | Each section's layout and its scroll animation |
| `lib/motion/runtime.js` | The motion kit and the scene scripts, started by `components/Motion.tsx` |

This template has no section scripts to port: the phone menu is a native `popover`, the questions are native `details`, and the form is plain HTML. Text lives in the section components as JSX: edit it there. To drop a section, remove it from `app/page.tsx` (and its link in `Nav`).

## Motion

Scroll motion runs where the browser supports CSS scroll-driven animations and the visitor has not asked for reduced motion; elsewhere the page shows its finished static layout. The motion kit changes the DOM after the page loads: it adds `is-in` to revealed elements and numbers `data-8b-items` groups. Keep those elements in server components or in parts that do not re-render their text.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-neutral`, `font-kalnia`, `font-reddit-sans`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Replace the demo facts (place, dates, prices, teachers, timetable, rooms), the contact details and the Open Graph image (`data-8b-placeholder` marks them), and connect the enquiry form in `components/sections/Contact.tsx` (it sends nothing). See AGENTS.md for the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Design: [8B](https://8b.com/).
