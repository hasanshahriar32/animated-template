import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Pellbridge Rooms — Auctioneers & Valuers, Norwich",
  description: "Pellbridge Rooms sells furniture, silver, pictures, books and jewellery every Thursday from the Corn Hall in Norwich. Free valuations every Tuesday morning.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Pellbridge Rooms — Auctioneers & Valuers, Norwich",
    description: "Pellbridge Rooms sells furniture, silver, pictures, books and jewellery every Thursday from the Corn Hall in Norwich. Free valuations every Tuesday morning.",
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
        <link rel="preload" href="https://fonts.gstatic.com/s/robotoserif/v17/R70mjywflP6FLr3gZx7K8UyuXDs9zVwDmXCb8lxYgmuimXPEWoRldX68gvjL4_HUPM_kB_qXlkP5KSh0.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
