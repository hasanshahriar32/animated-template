import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Ductus — School of Drawing & Lettering, Glasgow",
  description: "Evening and weekend drawing and calligraphy classes for adults in Glasgow: observation drawing, broad-nib Italic, pointed-pen Copperplate, brush and ink, line and wash. Eight to a table, kit included.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Ductus — School of Drawing & Lettering, Glasgow",
    description: "Evening and weekend drawing and calligraphy classes for adults in Glasgow: observation drawing, broad-nib Italic, pointed-pen Copperplate, brush and ink, line and wash. Eight to a table, kit included.",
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
        <link rel="preload" href="https://fonts.gstatic.com/s/kalnia/v6/11hdGpPCwUbbYwZZP0RBuDY62BQZhjvO4N8XQQ.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/mirandasans/v3/aFTT7Pt8ZWk4XsiWhk7Rb_edb435.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="m-text">{children}</body>
    </html>
  );
}
