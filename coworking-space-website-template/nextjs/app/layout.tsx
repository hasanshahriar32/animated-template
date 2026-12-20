import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Mezzo — a coworking house between home and the office, Ancoats",
  description: "Mezzo is a coworking house on four floors of an old cotton mill in Ancoats, Manchester: open desks, a quiet floor, phone booths, meeting rooms and lockable studios. Day passes from £18.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Mezzo — a coworking house between home and the office, Ancoats",
    description: "Mezzo is a coworking house on four floors of an old cotton mill in Ancoats, Manchester: open desks, a quiet floor, phone booths, meeting rooms and lockable studios. Day passes from £18.",
    // Placeholder: put your own 1200x630 preview here (or add app/opengraph-image.png).
    images: ["https://your-domain.example/preview.png"]
  },
  twitter: { card: "summary_large_image" }
};

// Runs before the first paint, as in the HTML version: scroll motion is switched on only where the browser has
// CSS scroll-driven animations and the visitor has not asked for reduced motion. The CSS reads html[data-8b-live].
// (This page switches its scroll motion on in CSS, with @supports: no head script.)

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
