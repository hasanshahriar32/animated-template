import type { CSSProperties } from 'react';

/** footer: the wordmark across the full width, copyright with the Design: 8B credit, six links and a tagline */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="ft-word m-text-2" style={{ '--len': "5" } as CSSProperties} data-8b-motion="stretch" aria-hidden="true">Kurvo</p>
      <div className="ft-row m-text-4">
        <span>© 2026 Kurvo Labs Ltd. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
        {" "}
        <nav aria-label="Footer">
          <a href="#curve">Plans</a>
          <a href="#coaches">Coaches</a>
          <a href="#app">The app</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </nav>
        {" "}
        <span>Made for people who train between everything else</span>
      </div>
    </footer>
  );
}
