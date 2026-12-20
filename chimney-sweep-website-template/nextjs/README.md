# Updraft: chimney sweep website template (Next.js)

A one-page website for a chimney sweeping company: opening screen, services, how a visit works, a written report, crew, reviews, rooftops, questions, a request form and a footer. Next.js 16 (App Router, TypeScript, static export) version of the pure HTML and CSS version of the template. It looks and behaves the same.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type check and static export to out/
```
Upload the contents of `out/` to any static host.

## Structure
- `app/page.tsx` puts the sections in order; `app/layout.tsx` holds the metadata and the motion switch.
- `components/sections/` has one component per section (`Nav`, `Opening`, `Services`, `Visit`, `Report`, `Crew`, `Reviews`, `Rooftops`, `Signs`, `Faq`, `Contact`, `Footer`).
- `styles/` is the template CSS, imported by `app/globals.css` in a fixed order (the order is the cascade).
- `lib/motion/runtime.js` is the motion script, started once by `components/Motion.tsx` after hydration. The menu is a native `popover` and the questions are `details`, so no other script is needed.

## Make it yours
1. Replace the name, phone, email, address, hours, prices, reviews and photos with the real ones (`AGENTS.md` lists every demo fact to ask the owner for).
2. Connect the request form in `components/sections/Contact.tsx` to a form service, or remove it.
3. Point the Book a sweep, See prices, Privacy and Terms links to real pages.
4. Add photo credits to `CREDITS.md`.

Details on what to keep and what to replace are in `AGENTS.md`.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-soot`, `font-national-park`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## License
MIT, see `LICENSE`. Photo credits in `CREDITS.md`.
