import type { CSSProperties } from 'react';

/** footer: pool-blue footer: the wordmark with a disc for the O, brand line, eight links, address and phone, charity line with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-wrap">
        <p className="ft-word m-text-2" style={{ '--len': "6" } as CSSProperties} aria-hidden="true">
          <span>Spl</span>
          <span className="ft-o" />
          <span>sh!</span>
        </p>
        <div className="ft-cols">
          <div className="ft-col">
            <p className="m-text-4">Splosh</p>
            <p className="m-text-5">The outdoor lido on Hartfield Common, run by the Friends of Hartfield Lido.</p>
          </div>
          <nav className="ft-col" aria-label="Footer">
            <ul className="m-text">
              <li>
                <a className="m-link" href="#sessions">Sessions</a>
              </li>
              <li>
                <a className="m-link" href="#club">Swim club</a>
              </li>
              <li>
                <a className="m-link" href="#cold">Winter swimming</a>
              </li>
              <li>
                <a className="m-link" href="#kiosk">Kiosk</a>
              </li>
            </ul>
          </nav>
          <div className="ft-col">
            <ul className="m-text">
              <li>
                <a className="m-link" href="#prices">Prices</a>
              </li>
              <li>
                <a className="m-link" href="#visit">Visit</a>
              </li>
              <li>
                <a className="m-link" href="#faq">Good to know</a>
              </li>
              <li>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@splosh.example?subject=Newsletter">Newsletter</a>
              </li>
            </ul>
          </div>
          <div className="ft-col">
            <address className="m-text">Example Road<br />Hartfield HF4 0ZZ</address>
            <p className="m-text">
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441630000000">01632 000000</a>
            </p>
          </div>
        </div>
        <div className="ft-small m-text-5">
          <p>© 2026 Friends of Hartfield Lido, registered charity 0000000 · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <p>
            <a className="m-link" href="#opening">Back to the top</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
