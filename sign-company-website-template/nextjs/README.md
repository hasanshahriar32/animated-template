# Pellow Letters: sign company website template (Next.js)

A one-page website for a sign painter, glass gilder and calligrapher: first screen with a brush-opened photo, crafts, work, gilding, calligraphy prices, restoration, classes, studio, shopkeeper quotes, questions and a commission form. Built with Next.js (App Router, TypeScript, static export). It looks and behaves like the pure HTML and CSS version of the template.

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # type-checks and writes the static site to out/
```

## Where things are
- `app/page.tsx`: the page, one component per section.
- `components/sections/`: the markup of each section (nav, opening, crafts, work, gilding, calligraphy, restoration, workshops, studio, voices, faq, contact, footer).
- `styles/` and `app/globals.css`: the CSS, in a fixed order inside the cascade layer `template`. Keep the order.
- `lib/motion/`: the scroll motion kit, started once by `components/Motion.tsx`.
- `app/layout.tsx`: fonts, metadata and the motion switch. `app/icon.svg`: the favicon.

The menu is a native `popover` and the questions are native `details`, so the page needs no client components of its own.

## Make it yours
- Change the text, photos (Unsplash, see CREDITS.md), name and colours (variables in `styles/`).
- The commission form sends nothing yet: connect a form service in `components/sections/Contact.tsx`, or remove it.
- Commission buttons point at `#contact`: set them to your booking page if you have one.
- `AGENTS.md` lists what to keep, what to replace and what to ask the site owner.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-surface`, `font-besley`, `font-miranda-sans`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## License
MIT, see LICENSE. Design: 8B.
