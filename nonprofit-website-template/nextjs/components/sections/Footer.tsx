import type { CSSProperties } from 'react';

/** footer: dark footer: brand line, three link columns, a wide wordmark, charity registration, address and copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__pitch-wrap">
            <p className="m-text-7 footer__pitch">Spare Hour connects Glaswegians who have an hour to give with the community groups that need one, street by street.</p>
          </div>
          <div className="footer__col">
            <h2 className="m-text-4">Volunteer</h2>
            <ul data-8b-items=":scope > li">
              <li>
                <a className="m-link-2" href="#hours">Open hours</a>
              </li>
              <li>
                <a className="m-link-2" href="#causes">Causes</a>
              </li>
              <li>
                <a className="m-link-2" href="#contact">Sign up</a>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <h2 className="m-text-4">Groups</h2>
            <ul data-8b-items=":scope > li">
              <li>
                <a className="m-link-2" href="#groups">Post an hour</a>
              </li>
              <li>
                <a className="m-link-2" href="#faq">Questions</a>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <h2 className="m-text-4">Contact</h2>
            <ul data-8b-items=":scope > li">
              <li>
                <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441410000000">0141 000 0000</a>
              </li>
              <li>
                <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@sparehour.example">hello@sparehour.example</a>
              </li>
              <li>
                <a className="m-link-2" href="#give">Give</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="footer__mark" style={{ '--len': "10" } as CSSProperties} aria-hidden="true">Spare Hour</p>
        <div className="footer__legal m-text-4">
          <p>Spare Hour is a Scottish charitable incorporated organisation, SC000000. 1 Example Street, Glasgow G1 0ZZ.</p>
          <p>© 2026 Spare Hour · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        </div>
      </div>
    </footer>
  );
}
