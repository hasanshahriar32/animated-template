import type { CSSProperties } from 'react';

/** footer: the wordmark across the width, four link columns and a legal line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <p className="ft__word" style={{ '--len': "6" } as CSSProperties} data-8b-motion="focus">Zenith</p>
      <div className="ft__cols">
        <nav className="ft__col" aria-label="Footer">
          <h2 className="m-text-5">Visit</h2>
          {" "}
          <a className="m-link" href="#shows">Shows and times</a>
          {" "}
          <a className="m-link" href="#roof">Rooftop telescope</a>
          {" "}
          <a className="m-link" href="#nights">After dark</a>
          {" "}
          <a className="m-link" href="#schools">School visits</a>
        </nav>
        <div className="ft__col">
          <h2 className="m-text-5">Follow the sky</h2>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/">YouTube</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@zenith.example?subject=Monthly%20sky%20notes">Monthly sky notes</a>
        </div>
        <div className="ft__col">
          <h2 className="m-text-5">The building</h2>
          {" "}
          <a className="m-link" href="#faq">Access and questions</a>
          {" "}
          <a className="m-link" href="#contact">Getting here</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@zenith.example?subject=Private%20hire">Private hire</a>
        </div>
        <div className="ft__col">
          <h2 className="m-text-5">Box office</h2>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441410000000">+44 141 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@zenith.example">hello@zenith.example</a>
        </div>
      </div>
      <p className="ft__legal m-text-5">© 2026 Zenith Planetarium, a registered Scottish charity. 1 Example Street, Glasgow. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
    </footer>
  );
}
