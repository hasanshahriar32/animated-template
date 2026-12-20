import type { CSSProperties } from 'react';

/** footer: dark footer: mark, five links, a large wordmark, copyright and company line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft__top">
        <svg className="ft__mark" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.2 3.2M15.2 15.2l3.2 3.2M18.4 5.6l-3.2 3.2" />
        </svg>
        {" "}
        <nav className="ft__links" aria-label="Footer">
          <a className="m-btn-3" href="#contact">
            <span className="m-btn-3__label">Book a lesson</span>
          </a>
          {" "}
          <a className="m-btn-3" href="#livery">
            <span className="m-btn-3__label">Livery enquiries</span>
          </a>
          {" "}
          <a className="m-btn-3" href="#clinics">
            <span className="m-btn-3__label">Arena hire</span>
          </a>
          {" "}
          <a className="m-btn-3" href="#faq">
            <span className="m-btn-3__label">First ride questions</span>
          </a>
          {" "}
          <a data-8b-placeholder="social" className="m-btn-3" href="https://www.instagram.com/">
            <span className="m-btn-3__label">Instagram</span>
          </a>
        </nav>
      </div>
      <p className="ft__word" style={{ '--len': "6" } as CSSProperties}>Marram</p>
      <div className="ft__base m-text-7">
        <p>© 2026 Marram Riding Centre Ltd. Approved riding school, licensed by the local council. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p>Registered in England No. 00000000</p>
      </div>
    </footer>
  );
}
