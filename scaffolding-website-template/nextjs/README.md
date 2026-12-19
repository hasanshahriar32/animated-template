# Baylift: scaffolding website template (Next.js)

A one-page website for a scaffolding contractor who works for builders, roofers, housing associations and homeowners. This is the Next.js version (App Router, TypeScript, static export) of the Baylift pure HTML and CSS version. It looks and behaves the same as that version.

## Run it

```bash
npm install
npm run dev      # development server
npm run build    # static site in out/
```

## Where things are

- `app/page.tsx` puts the sections in order; `app/layout.tsx` holds the title, description, Open Graph tags and fonts; `app/icon.svg` is the favicon.
- `components/sections/*.tsx`: one file per section (Navigation, Opening, Services, Process, Projects, Inspections, Crew, Street, Clients, Reviews, Contact, Footer).
- `styles/` and `app/globals.css`: the original CSS in its original order, inside the cascade layer `template`. Colours and fonts are variables in `styles/tokens.css`.
- `lib/motion/`: the motion kit and the scene scripts, started by `components/Motion.tsx` after hydration.
- `CREDITS.md` and `LICENSE`: photo credits and the MIT license. Keep the copyright notice.

The menu is a native `popover`, so this version has no client components of its own beyond the motion starter.

## Make it yours

1. Replace the name Baylift Scaffolding, the title and the description in `app/layout.tsx`.
2. Replace the demo text (clients, jobs, reviews, address, phone, email, hours) with real facts. Do not invent any.
3. Replace the ten Unsplash photos and update `CREDITS.md`.
4. Connect the contact form in `components/sections/Contact.tsx`: it sends nothing and posts to `#`.

See `AGENTS.md` for the full list of what to keep, replace and ask the owner.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-neutral`, `font-stack-sans-headline`, `font-stack-sans-text`, `font-stack-sans-notch`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.
