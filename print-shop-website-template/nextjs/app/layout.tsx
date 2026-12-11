import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Shortrun — print and copy shop, Narborough Road, Leicester",
  description: "Shortrun is a walk-in print and copy shop in Leicester: copies, posters to A0, zines, cards, stickers and finishing, proofed on the real paper and ready the same day.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Shortrun — print and copy shop, Narborough Road, Leicester",
    description: "Shortrun is a walk-in print and copy shop in Leicester: copies, posters to A0, zines, cards, stickers and finishing, proofed on the real paper and ready the same day.",
    // Placeholder: put your own 1200x630 preview here (or add app/opengraph-image.png).
    images: ["https://your-domain.example/preview.png"]
  },
  twitter: { card: "summary_large_image" }
};

// Runs before the first paint, as in the HTML version: scroll motion is switched on only where the browser has
// CSS scroll-driven animations and the visitor has not asked for reduced motion. The CSS reads html[data-8b-live].
const motionGate = "if (matchMedia('(prefers-reduced-motion: no-preference)').matches && CSS.supports('animation-timeline: view()')) document.documentElement.setAttribute('data-8b-live', '');";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <script dangerouslySetInnerHTML={{ __html: motionGate }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
