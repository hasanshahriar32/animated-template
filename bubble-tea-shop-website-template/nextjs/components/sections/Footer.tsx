import type { CSSProperties } from 'react';

/** footer: large wordmark, contact and social links, four tile links and the legal line with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="foot__panel">
        <p className="foot__mark m-text-2">Chewsday</p>
        <p className="foot__contact m-text">
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@chewsday.example">hello@chewsday.example</a>
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
          <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
          <a data-8b-placeholder="social" className="m-link" href="https://www.tiktok.com/">TikTok</a>
        </p>
        <ul className="foot__tiles" data-8b-items=":scope > li" data-8b-fixed="4">
          <li>
            <a className="foot__tile" href="#drinks" data-8b-motion="rise" style={{ '--rise-lag': ".35" } as CSSProperties}>Menu</a>
          </li>
          <li>
            <a className="foot__tile" href="#build" data-8b-motion="rise" style={{ '--rise-lag': ".7" } as CSSProperties}>Build</a>
          </li>
          <li>
            <a className="foot__tile" href="#drops" data-8b-motion="rise" style={{ '--rise-lag': ".5" } as CSSProperties}>Drops</a>
          </li>
          <li>
            <a className="foot__tile" href="#visit" data-8b-motion="rise" style={{ '--rise-lag': ".9" } as CSSProperties}>Visit</a>
          </li>
        </ul>
        <div className="foot__legal m-text-5">
          <span>© 2026 Chewsday Tea Bar Ltd, Leeds · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
          <span>Allergens listed at the counter</span>
        </div>
      </div>
    </footer>
  );
}
