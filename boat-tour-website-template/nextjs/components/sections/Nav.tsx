import NavBar from '@/components/ui/NavBar';

/** navigation: wordmark in a tab between two link lists on desktop; on phones a Menu button opens a full-screen overlay with seven section links and a Book a seat link */
export default function Nav() {
  return (
    <NavBar>
      <a className="nav__logo m-text-8" href="#opening" aria-label="Pierhead, back to the top">Pierhead</a>
      {" "}
      <div className="nav__menu" id="menu">
        <ul className="nav__list nav__list--a">
          <li>
            <a className="nav__link" href="#trips">Trips</a>
          </li>
          <li>
            <a className="nav__link" href="#route">Route</a>
          </li>
          <li>
            <a className="nav__link" href="#fleet">Fleet</a>
          </li>
          <li>
            <a className="nav__link" href="#charter">Charter</a>
          </li>
        </ul>
        <ul className="nav__list nav__list--b">
          <li>
            <a className="nav__link" href="#crew">Crew</a>
          </li>
          <li>
            <a className="nav__link" href="#faq">FAQ</a>
          </li>
          <li>
            <a className="nav__link" href="#contact">Contact</a>
          </li>
          <li>
            <a className="nav__link" href="#contact">Book a seat<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7 6h7v7" /></svg></a>
          </li>
        </ul>
      </div>
      {" "}
    </NavBar>
  );
}
