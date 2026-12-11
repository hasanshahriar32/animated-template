import type { CSSProperties } from 'react';

/** footer: short company note, three link columns, the wordmark across the width and the copyright with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" className="footer" data-8b-section="footer">
      <div className="footer__panel u-panel">
        <div className="footer__top">
          <div className="footer__brand">
            <p className="m-text-7 footer__small">Pierhead Boat Trips is a family firm on North Quay, licensed by the Kelmouth harbour authority and sailing since 1961.</p>
          </div>
          <div className="footer__col">
            <p className="m-text-5">Sail</p>
            <ul>
              <li>
                <a className="m-link" href="#trips">Timetable and fares</a>
              </li>
              <li>
                <a className="m-link" href="#route">Where we go</a>
              </li>
              <li>
                <a className="m-link" href="#charter">Private hire</a>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <p className="m-text-5">Visit</p>
            <ul>
              <li>
                <a className="m-link" href="#faq">Finding Pier 3</a>
              </li>
              <li>
                <a className="m-link" href="#onboard">Access on board</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Gift vouchers</a>
              </li>
            </ul>
          </div>
          <div className="footer__col">
            <p className="m-text-5">Follow</p>
            <ul>
              <li>
                <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
              </li>
              <li>
                <a data-8b-placeholder="social" className="m-link" href="https://www.facebook.com/">Facebook</a>
              </li>
              <li>
                <a data-8b-placeholder="social" className="m-link" href="https://www.youtube.com/">YouTube</a>
              </li>
            </ul>
          </div>
        </div>
        <p className="m-text-8 footer__mark" style={{ '--len': "8" } as CSSProperties} data-8b-motion="lines" data-8b-split="lines">Pierhead</p>
        <div className="footer__legal">
          <p className="m-text-5">© 2026 Pierhead Boat Trips Ltd, Kelmouth · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <a className="m-link" href="#footer">Privacy and terms of carriage</a>
        </div>
      </div>
    </footer>
  );
}
