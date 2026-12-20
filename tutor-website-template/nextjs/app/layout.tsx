import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Tandem — one-to-one tutoring in Manchester and online",
  description: "Tandem pairs each student with one tutor for the whole school year: GCSE, A-level, 11+ and university admissions, at home in Manchester or online.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Tandem — one-to-one tutoring in Manchester and online",
    description: "Tandem pairs each student with one tutor for the whole school year: GCSE, A-level, 11+ and university admissions, at home in Manchester or online.",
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
        <link rel="preload" href="https://fonts.gstatic.com/s/matangi/v5/kmK9ZqE2FhDIeX2QlDpl0g.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
