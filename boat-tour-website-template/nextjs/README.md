# Pierhead: boat tour website template (Next.js)

A one-page website for a boat trip and charter operator that sells seats from a pier kiosk. Next.js 16 (App Router, TypeScript, static export) with the design, copy and scroll motion of the pure HTML and CSS version.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-checks and writes the static site to out/
```

Upload the contents of `out/` to any static host.

## Where things are

- `app/page.tsx` puts the sections in order; `app/layout.tsx` holds the title, description and the motion switch.
- `components/sections/` has one component per section: Nav, Opening, Trips, Route, Fleet, Onboard, Crew, Charter, Reviews, Faq, Contact, Footer.
- `components/ui/` has the interactive parts: `NavBar.tsx` (phone menu and the bar that hides on scroll down) and `AwaySection.tsx` (marks the opening when it leaves the screen).
- `styles/` is the template's CSS; colours and fonts are variables in `styles/tokens.css`.
- `lib/motion/` is the scroll motion: `kit.js`, `scenes.js` and `runtime.js`, started by `components/Motion.tsx`.

## Make it yours

Replace the name, text, photos (see CREDITS.md) and the booking links, and connect the sailing news form to a service. `AGENTS.md` lists what to keep, what to replace and what to ask the owner for.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-neutral`, `font-national-park`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## License

See LICENSE. Photos are from Unsplash: see CREDITS.md.
