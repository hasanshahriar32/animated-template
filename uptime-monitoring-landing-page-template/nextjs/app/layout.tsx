import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Quietpage — uptime monitoring and on-call for small software teams",
  description: "Quietpage checks your sites, APIs and cron jobs from 16 cities every 30 seconds, confirms each failure from a second region and wakes only the person on call. Status pages included.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Quietpage — uptime monitoring and on-call for small software teams",
    description: "Quietpage checks your sites, APIs and cron jobs from 16 cities every 30 seconds, confirms each failure from a second region and wakes only the person on call. Status pages included.",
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
        <link rel="preload" href="https://fonts.gstatic.com/s/mozillatext/v1/SZc-3FrnJ7S7WZIff2mJ7TbD7xNK.woff2" as="font" type="font/woff2" crossOrigin="" />
        <link rel="preload" href="https://fonts.gstatic.com/s/beiruti/v5/JTUXjIU69Cmr9FGcSAht4A.woff2" as="font" type="font/woff2" crossOrigin="" />
      </head>
      <body className="m-text">{children}</body>
    </html>
  );
}
