import type { CSSProperties } from 'react';

/** footer: footer with a one-line description, two link lists, a very wide wordmark and a base line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="footer__cols">
        <p className="m-text-5 footer__lead">Cheesemonger and maturing cellar. Farmhouse cheese, finished below the shop and cut to order.</p>
        <ul>
          <li>
            <a className="m-link-2" href="#counter">Cheeses</a>
          </li>
          <li>
            <a className="m-link-2" href="#cellar">Cellar</a>
          </li>
          <li>
            <a className="m-link-2" href="#club">Cellar club</a>
          </li>
          <li>
            <a className="m-link-2" href="#visit">Visit</a>
          </li>
        </ul>
        <ul>
          <li>
            <a data-8b-placeholder="phone" className="m-link-2" href="tel:+441904000000">01904 000 000</a>
          </li>
          <li>
            <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@affina.example">Email us</a>
          </li>
          <li>
            <a className="m-link-2" href="#tastings">Tastings</a>
          </li>
          <li>
            <a className="m-link-2" href="#faq">Questions</a>
          </li>
        </ul>
      </div>
      <p className="footer__mark" style={{ '--len': "7" } as CSSProperties}>Affina.</p>
      <div className="footer__base m-text-4">
        <span>© 2026 Affina Cheese Ltd, 1 Example Street, York YO1 0ZZ · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
        {" "}
        <span>Tuesday to Sunday</span>
      </div>
    </footer>
  );
}
