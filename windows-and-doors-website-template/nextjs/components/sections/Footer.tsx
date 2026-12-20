import type { CSSProperties } from 'react';

/** footer: dark footer with the giant wordmark, four columns (Visit, Talk, Explore, Follow) and a legal line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer" data-ground="dark">
      <p className="m-text-2 fo-mark" style={{ '--len': "6" } as CSSProperties}>Lintel</p>
      <div className="fo-cols">
        <div className="fo-col">
          <p className="m-text-4">Visit</p>
          <p className="m-text-7">Unit 1, Example Works<br />Sheffield S1 0ZZ</p>
        </div>
        <div className="fo-col">
          <p className="m-text-4">Talk</p>
          <a data-8b-placeholder="phone" className="m-text-7" href="tel:+441140000000">0114 000 0000</a>
          <a data-8b-placeholder="email" className="m-text-7" href="mailto:hello@lintel.example">hello@lintel.example</a>
        </div>
        <div className="fo-col">
          <p className="m-text-4">Explore</p>
          <a className="m-text-7" href="#range">The range</a>
          <a className="m-text-7" href="#glass">Glass</a>
          <a className="m-text-7" href="#projects">Recent projects</a>
          <a className="m-text-7" href="#faq">Questions</a>
        </div>
        <div className="fo-col">
          <p className="m-text-4">Follow</p>
          <a data-8b-placeholder="social" className="m-text-7" href="https://www.instagram.com/">Instagram</a>
          <a data-8b-placeholder="social" className="m-text-7" href="https://www.houzz.co.uk/">Houzz</a>
        </div>
      </div>
      <div className="fo-legal m-text-7">
        <p>© 2026 Lintel Windows and Doors Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p>Registered in England, company no. 00000000</p>
      </div>
    </footer>
  );
}
