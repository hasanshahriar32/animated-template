import type { CSSProperties } from 'react';

/** footer: closing line, two link columns, the club name set across the full width, copyright and place (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-top">
        <div className="ft-say">
          <p className="m-text-2">See you on the brick.</p>
          <p className="m-text">Kiln Lane Tennis Club is run by its members, for its members, on the floor of the old Kiln Lane brickworks in Leeds.</p>
        </div>
        <div className="ft-cols">
          <nav aria-labelledby="ft-club">
            <h2 className="m-text-3" id="ft-club">The club</h2>
            <ul>
              <li>
                <a className="m-link" href="#play">Ways to play</a>
              </li>
              <li>
                <a className="m-link" href="#courts">Courts</a>
              </li>
              <li>
                <a className="m-link" href="#season">The year</a>
              </li>
              <li>
                <a className="m-link" href="#coaches">Coaches</a>
              </li>
            </ul>
          </nav>
          <nav aria-labelledby="ft-join">
            <h2 className="m-text-3" id="ft-join">Join</h2>
            <ul>
              <li>
                <a className="m-link" href="#membership">Membership</a>
              </li>
              <li>
                <a className="m-link" href="#contact">Trial hit</a>
              </li>
              <li>
                <a className="m-link" href="#faq">Questions</a>
              </li>
              <li>
                <a className="m-link" href="#clubhouse">Kiln house</a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <p className="ft-mark m-text-6" style={{ '--len': "9" } as CSSProperties}>Kiln Lane</p>
      <div className="ft-base">
        <p className="m-text">© 2026 Kiln Lane Tennis Club · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p className="m-text">Leeds, West Yorkshire</p>
      </div>
    </footer>
  );
}
