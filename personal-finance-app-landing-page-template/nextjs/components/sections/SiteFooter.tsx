import type { CSSProperties } from 'react';

/** footer: dark footer: claim, three link columns, a large wordmark, copyright and a short disclaimer */
export default function SiteFooter() {
  return (
    <footer id="site-footer" data-8b-section="footer">
      <div className="footer__top">
        <p className="footer__claim m-text-6">Budgeting that sorts itself, made in Chicago by a small team that never liked spreadsheets.</p>
        <nav className="footer__cols" aria-label="Footer">
          <div className="footer__col">
            <p className="m-text-5">Product</p>
            <ul data-8b-items="">
              <li>
                <a className="m-link" href="#lanes">How lanes work</a>
              </li>
              <li>
                <a className="m-link" href="#rules">Rules in plain words</a>
              </li>
              <li>
                <a className="m-link" href="#steady">Pay for uneven income</a>
              </li>
              <li>
                <a className="m-link" href="#goals">Saving for goals</a>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <p className="m-text-5">Help</p>
            <ul data-8b-items="">
              <li>
                <a className="m-link" href="#faq">Common questions</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Send us a note</a>
              </li>
              <li>
                <a className="m-link" href="#sunday">The weekly check-in</a>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <p className="m-text-5">Trust</p>
            <ul data-8b-items="">
              <li>
                <a className="m-link" href="#vault">Privacy promises</a>
              </li>
              <li>
                <a className="m-link" href="#together">Budgeting for two</a>
              </li>
              <li>
                <a className="m-link" href="#sweep">Cancel idle charges</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
      <p className="footer__word" style={{ '--len': "5" } as CSSProperties} aria-hidden="true">allot</p>
      <div className="footer__bottom">
        <p>© 2026 Allot Money, Inc. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p>Allot is not a bank. Your money stays with your own bank.</p>
      </div>
    </footer>
  );
}
