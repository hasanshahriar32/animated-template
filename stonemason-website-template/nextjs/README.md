# Bankermark: one-page site for a stonemasonry yard, in Next.js

A single-page website for a stonemasonry and restoration yard, with trades, stones, process, masons, recent work, lettering, reviews, questions and an enquiry form. It is built with Next.js (App Router), TypeScript and React 19, with no UI or animation libraries. It matches the pure HTML and CSS version of the template in looks and behaviour; the two were compared screenshot by screenshot at desktop and phone widths, and click by click for the full-screen menu and the form.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

The project is set to `output: 'export'` in `next.config.mjs`, so `npm run build` writes plain files to `out/` for any static host. For server features such as a form endpoint or API routes, remove that setting and deploy to Vercel or a Node host.

## Where things are

| Path | What |
|---|---|
| `app/layout.tsx` | Title, description, Open Graph tags, the motion switch |
| `app/page.tsx` | The sections in page order |
| `components/sections/` | One component per section (`Nav`, `Opening`, `Trades`, `Stones`, `Banker`, `Masons`, `Work`, `Lettering`, `Lime`, `Reviews`, `Faq`, `Contact`, `Footer`) |
| `components/ui/ContactForm.tsx` | The enquiry form. The full-screen menu is state inside `components/sections/Nav.tsx` |
| `styles/tokens.css` | Eight colours, two fonts, corners and spacing: the place to start a restyle |
| `styles/sections/`, `styles/scenes/` | Layout and scroll animation per section |
| `lib/motion/` | The motion kit and the scene scripts |

Copy is plain JSX inside the section components. To remove a section, delete it from `app/page.tsx` and drop its link from the menu in `Nav.tsx`.

## Motion

Scroll animation uses CSS scroll-driven animations, so it runs in browsers that support them and when the visitor has not asked for reduced motion. Everywhere else the page shows its finished static layout. The work section holds its cards on a sticky stage while the row slides sideways, and the lettering section cuts an inscription line by line as you scroll. Mouse wheel scrolling is smoothed; touch scrolling stays native.

After load, the motion kit edits the DOM: it adds `is-in` to revealed elements, splits `data-8b-split` text and numbers the children of `data-8b-items` groups. Do not render those elements from state that changes their text or class.

## Tailwind CSS

Tailwind CSS v4 is set up, without its Preflight reset (the design relies on browser defaults in places). The design itself is plain CSS in `styles/`, and the Tailwind classes you add win over it. The template's colours and fonts have Tailwind names in `styles/tailwind-theme.css` (`bg-neutral`, `font-host-grotesk`, `font-source-serif-4`...), so new sections match the page. shadcn/ui components, if you add them, take the template's colours, fonts and corners.

## Before you publish

Swap the demo business (name, Corsham address, phone, email, hours, prices, team, jobs and reviews), the 17 stock photos and the Open Graph image; `data-8b-placeholder` marks the contact details. Connect the form in `components/ui/ContactForm.tsx`: it validates and shows a thank-you line but sends nothing. AGENTS.md has the full list.

## License

MIT (see LICENSE). Photos: Unsplash License (see CREDITS.md). Fonts: Google Fonts (OFL). Design: [8B](https://8b.com/).
