import type { CSSProperties } from 'react';

/** footer: grey footer with a large faded wordmark, link columns, office details and the copyright line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="wrap">
        <div className="ft-markbox" data-8b-motion="lift">
          <p className="ft-mark" style={{ '--len': "6" } as CSSProperties}>linnet</p>
          <span className="ft-blur" aria-hidden="true" style={{ '--len': "6" } as CSSProperties}>linnet</span>
        </div>
        <div className="ft-cols">
          <div>
            <h3 className="m-text-4">Visits</h3>
            <ul>
              <li>
                <a className="m-link" href="#day">A day of visits</a>
              </li>
              <li>
                <a className="m-link" href="#start">The first week</a>
              </li>
              <li>
                <a className="m-link" href="#smallprint">Prices and terms</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="m-text-4">Linnet</h3>
            <ul>
              <li>
                <a className="m-link" href="#carers">Work with us</a>
              </li>
              <li>
                <a className="m-link" href="#area">Where we visit</a>
              </li>
              <li>
                <a className="m-link" href="#faq">Questions</a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="m-text-4">Policies</h3>
            <ul>
              <li>
                <a className="m-link" href="/privacy">Privacy notice</a>
              </li>
              <li>
                <a className="m-link" href="/complaints">Complaints</a>
              </li>
              <li>
                <a className="m-link" href="/accessibility">Accessibility</a>
              </li>
            </ul>
          </div>
          <div className="ft-lines">
            <h3 className="m-text-4">Office</h3>
            <p>1 Example Street, Leith, Edinburgh</p>
            <p>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">0131 000 0000</a>
            </p>
            <p>
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@linnet.example">hello@linnet.example</a>
            </p>
          </div>
        </div>
        <div className="ft-base m-text-4">
          <p>© 2026 Linnet Home Care Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <p>Home care across Edinburgh and Leith</p>
        </div>
      </div>
    </footer>
  );
}
