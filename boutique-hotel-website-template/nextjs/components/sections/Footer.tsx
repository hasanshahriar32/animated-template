import type { CSSProperties } from 'react';
import NewsForm from '@/components/ui/NewsForm';

/** footer: a letter sign-up, page links, contact links, a very wide wordmark that opens from a window and a base line (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" className="footer" data-8b-section="footer">
      <div className="footer__top">
        <NewsForm />
        <nav className="footer__col" aria-label="The house">
          <p className="m-text-4">The house</p>
          {" "}
          <a className="m-link" href="#rooms">Rooms</a>
          {" "}
          <a className="m-link" href="#hours">A day here</a>
          {" "}
          <a className="m-link" href="#table">The table</a>
          {" "}
          <a className="m-link" href="#harbour">The harbour</a>
          {" "}
          <a className="m-link" href="#faq">Questions</a>
        </nav>
        <div className="footer__col">
          <p className="m-text-4">Find us</p>
          {" "}
          <a className="m-link" href="#contact">Example Mole 1</a>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+390830000000">+39 0833 000 000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:stay@ostro.example">stay@ostro.example</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
        </div>
      </div>
      <p className="footer__mark" style={{ '--len': "5" } as CSSProperties} aria-hidden="true">Ostro</p>
      <div className="footer__base m-text-4">
        <span>Hotel Ostro · open from March to November</span>
        <span>© 2026 Hotel Ostro · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
      </div>
    </footer>
  );
}
