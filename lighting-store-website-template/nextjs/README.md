# Glim: lighting store website template (Next.js)

A one-page website for a lighting shop and showroom: a dark first screen, lighting by room, a lamp list, lighting plans, a weekend lamp loan, repairs, workshops, late Thursdays, questions and a contact form. Built with Next.js (App Router, TypeScript, static export). It looks and behaves like the pure HTML and CSS version of the template.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-checks and writes the static site to out/
```
Upload the contents of `out/` to any static host.

## Where things are
- `app/page.tsx` puts the sections in order; `app/layout.tsx` holds the metadata, fonts and the motion switch.
- `components/sections/` has one component per section. `Nav.tsx` (menu overlay, bar that hides on scroll) and `Contact.tsx` (form) are client components; the rest are server components.
- `styles/` holds the CSS (colours and fonts in `styles/tokens.css`), imported by `app/globals.css`.
- `lib/motion/` holds the scroll motion kit and the scene scripts, started by `components/Motion.tsx`.

## Make it yours
- Change the text, prices, hours and address in the section components; the list of what to ask the shop owner is in `AGENTS.md`.
- Replace the name Glim, the favicon (`app/icon.svg`), the photos (see `CREDITS.md`) and the metadata in `app/layout.tsx`.
- The contact form sends nothing yet: connect it to your form service in `components/sections/Contact.tsx`.

Licence: see `LICENSE`. Design: 8B.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-neutral`, `font-geist`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.
