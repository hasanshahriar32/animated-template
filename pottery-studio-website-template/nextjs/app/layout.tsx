import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: "Fettle — Pottery Studio in Sheffield",
  description: "Fettle is a pottery studio in Sheffield: handmade tableware for restaurants, cafés and hotels, wheel and handbuilding classes, and an open studio for members.",
  generator: "8B Templates",
  openGraph: {
    type: 'website',
    title: "Fettle — Pottery Studio in Sheffield",
    description: "Fettle is a pottery studio in Sheffield: handmade tableware for restaurants, cafés and hotels, wheel and handbuilding classes, and an open studio for members.",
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
