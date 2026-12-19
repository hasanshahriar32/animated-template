# Buruko: hat shop website template (Next.js)

A one-page website for a hat maker or millinery workshop that fits each hat to the customer: first screen with five portrait columns, six house shapes, a six-step making process with stacking folders, a txapela section, occasion pieces, repairs, a workshop, customer voices, questions and a booking form.

This is the Next.js version (App Router, TypeScript, static export) of the pure HTML and CSS version. It looks and behaves the same. Scroll motion uses CSS scroll-driven animations and a small motion kit; the phone menu is a native `popover` and the questions are native `details`.

## Run
```bash
npm install
npm run dev      # development server
npm run build    # static site in out/
```

## Structure
- `app/`: `layout.tsx` (head, fonts, meta), `page.tsx` (section order), `globals.css`, `icon.svg`.
- `components/sections/`: one component per section, plain markup.
- `components/Motion.tsx`: starts `lib/motion/runtime.js` after hydration.
- `styles/`: the template CSS in the cascade layer `template`.
- `AGENTS.md`: what to keep, what to replace and what to ask the site owner.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-neutral`, `font-funnel-display`, `font-miranda-sans`, `font-playwrite-us-modern`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## License
MIT. See LICENSE and CREDITS.md (photo credits). Design: 8B.
