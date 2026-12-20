import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Velmont — premium car rental in Geneva, delivered to you",
  description: "Velmont rents a small fleet of grand tourers, open tops, electric cars and all-terrain cars in Geneva, delivered to the airport, your hotel or your door and collected where the trip ends.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Velmont — premium car rental in Geneva, delivered to you",
    description: "Velmont rents a small fleet of grand tourers, open tops, electric cars and all-terrain cars in Geneva, delivered to the airport, your hotel or your door and collected where the trip ends.",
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
        <link rel="preload" href="https://fonts.gstatic.com/s/golostext/v7/q5uCsoe9Lv5t7Meb31EcExN8hA.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body>{children}</body>
    </html>
  );
}
