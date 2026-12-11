import NavShell from '@/components/ui/NavShell';

/** navigation: floating pill bar with the wordmark and four colour-outlined links */
export default function Nav() {
  return (
    <NavShell>
      <nav className="nav__bar" aria-label="Main">
        <a className="nav__mark" href="#drinks" aria-label="Chewsday, back to the top">Chewsday</a>
        {" "}
        <ul className="nav__links" data-8b-items=":scope > li">
          <li>
            <a className="m-btn-3" href="#drinks">Menu</a>
          </li>
          <li>
            <a className="m-btn-3" href="#build">Build</a>
          </li>
          <li>
            <a className="m-btn-3" href="#drops">Drops</a>
          </li>
          <li>
            <a className="m-btn-3" href="#visit">Visit</a>
          </li>
        </ul>
      </nav>
    </NavShell>
  );
}
