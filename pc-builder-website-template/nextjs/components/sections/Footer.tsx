import type { CSSProperties } from 'react';

/** footer: dark footer: short about text, three link columns, a large closing line, copyright and back to the top */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="l-wrap">
        <div className="ft-cols">
          <div>
            <p className="m-text-6">Caldera Rigs</p>
            <p className="m-text-7 ft-about">Hand-built gaming PCs from a six-person workshop in East Austin. One builder, one bench, one rig at a time.</p>
          </div>
          <div>
            <h3 className="m-text-4">Explore</h3>
            <ul className="m-text-7" data-8b-items="">
              <li>
                <a className="m-link" href="#builds">
                  <span className="m-link__label">Builds</span>
                </a>
              </li>
              <li>
                <a className="m-link" href="#bench">
                  <span className="m-link__label">The bench</span>
                </a>
              </li>
              <li>
                <a className="m-link" href="#process">
                  <span className="m-link__label">Process</span>
                </a>
              </li>
              <li>
                <a className="m-link" href="#tiers">
                  <span className="m-link__label">Tiers</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="m-text-4">Help</h3>
            <ul className="m-text-7" data-8b-items="">
              <li>
                <a className="m-link" href="#promise">
                  <span className="m-link__label">Warranty</span>
                </a>
              </li>
              <li>
                <a className="m-link" href="#faq">
                  <span className="m-link__label">Questions</span>
                </a>
              </li>
              <li>
                <a className="m-link" href="#contact">
                  <span className="m-link__label">Book a spec call</span>
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="m-text-4">Follow the bench</h3>
            <ul className="m-text-7" data-8b-items="">
              <li>
                <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">
                  <span className="m-link__label">Instagram</span>
                </a>
              </li>
              <li>
                <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/">
                  <span className="m-link__label">YouTube</span>
                </a>
              </li>
              <li>
                <a className="m-link" href="https://discord.com/">
                  <span className="m-link__label">Discord</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="ft-line m-text-2" style={{ '--len': "14" } as CSSProperties}>Ready to play?</p>
        <div className="ft-small m-text-7">
          <p>© 2026 Caldera Rigs LLC, Austin, Texas · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <p>
            <a className="m-link" href="#opening">
              <span className="m-link__label">Back to the top</span>
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
