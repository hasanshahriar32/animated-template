import type { CSSProperties } from 'react';

/** footer: a drifting band of three slogans, the market email across the width, three patches (Instagram, TikTok, Newsletter) and the copyright line */
export default function Footer() {
  return (
    <footer id="footer" className="g-dark" data-8b-section="footer">
      <div className="ft-band-wrap">
        <ul className="m-band ft-band" data-8b-motion="drift" data-drift="-1">
          <li className="m-band__item">See you under the viaduct</li>
          <li className="m-band__item">Come hungry</li>
          <li className="m-band__item">Leave full</li>
        </ul>
      </div>
      <div className="ft-main l-wrap">
        <a data-8b-placeholder="email" className="m-link ft-mail" href="mailto:hello@moonbite.example" style={{ '--len': "22" } as CSSProperties}>hello@moonbite.example</a>
        {" "}
        <ul className="ft-patches" data-8b-items="">
          <li>
            <a data-8b-placeholder="social" className="m-sticker-3 ft-patch" href="https://www.instagram.com/" data-8b-motion="slap" style={{ '--slap-rotate-from': "16deg", '--slap-rotate-to': "0deg", '--slap-delay': "0s" } as CSSProperties}>
              <span className="m-sticker-3__title">Instagram</span>
            </a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-sticker-3 ft-patch" href="https://www.tiktok.com/" data-8b-motion="slap" style={{ '--slap-rotate-from': "16deg", '--slap-rotate-to': "0deg", '--slap-delay': "0.08s" } as CSSProperties}>
              <span className="m-sticker-3__title">TikTok</span>
            </a>
          </li>
          <li>
            <a data-8b-placeholder="email" className="m-sticker-3 ft-patch" href="mailto:hello@moonbite.example?subject=Newsletter" data-8b-motion="slap" style={{ '--slap-rotate-from': "16deg", '--slap-rotate-to': "0deg", '--slap-delay': "0.16s" } as CSSProperties}>
              <span className="m-sticker-3__title">Newsletter</span>
            </a>
          </li>
        </ul>
        <div className="ft-bottom">
          <p className="m-text">© 2026 Moonbite Night Market. Lot 9 is a car park the rest of the week. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          {" "}
          <a className="m-iconbtn" href="#opening" aria-label="Back to the top">
            <svg aria-hidden="true" viewBox="0 0 24 24">
              <path d="M12 20V5M5 11l7-7 7 7" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
