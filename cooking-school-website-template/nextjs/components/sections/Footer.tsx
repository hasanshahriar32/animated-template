import type { CSSProperties } from 'react';
import FooterNews from '@/components/ui/FooterNews';

/** footer: timetable email form, link columns, legal column and a large wordmark with the year */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <FooterNews />
      <div className="footer__cols wrap">
        <div>
          <p className="m-label">School</p>
          <ul>
            <li>
              <a className="m-link m-text-3" href="#kitchens">The kitchens</a>
            </li>
            <li>
              <a className="m-link m-text-3" href="#courses">Catalogue</a>
            </li>
            <li>
              <a className="m-link m-text-3" href="#teachers">Teachers</a>
            </li>
            <li>
              <a className="m-link m-text-3" href="#term">Autumn term</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="m-label">Visit</p>
          <ul>
            <li>
              <a className="m-link m-text-3" href="#house">The house</a>
            </li>
            <li>
              <a className="m-link m-text-3" href="#faq">Before you come</a>
            </li>
            <li>
              <a className="m-link m-text-3" href="#contact">Contact</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="m-label">Follow</p>
          <ul>
            <li>
              <a data-8b-placeholder="social" className="m-link m-text-3" href="https://www.instagram.com/">Instagram</a>
            </li>
            <li>
              <a data-8b-placeholder="social" className="m-link m-text-3" href="https://www.youtube.com/">YouTube</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="m-label">© 2026 Grist Cookery School Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <ul>
            <li>
              <a className="m-link m-text-3" href="#footer">Privacy</a>
            </li>
            <li>
              <a className="m-link m-text-3" href="#footer">Terms of booking</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="footer__mast m-display-2" aria-hidden="true">
        <span className="opening__name" style={{ '--len': "5" } as CSSProperties}>
          <span className="opening__lift">Grist</span>
        </span>
        <span className="opening__year">
          <span className="opening__lift opening__digits">
            <span>1</span>
            <span>9</span>
            <span>2</span>
            <span>4</span>
          </span>
        </span>
      </div>
    </footer>
  );
}
