import type { CSSProperties } from 'react';

/** footer: a one-line description, five links, copyright, address and email, with a thread line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-card">
        <svg className="ft-thread" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true" data-8b-motion="thread">
          <path pathLength="1" d="M1210 40 C 1080 90, 760 80, 640 150 S 900 320, 1020 380 S 620 420, 330 470 S -40 560, 120 640 S 520 690, 700 720" />
        </svg>
        {" "}
        <p className="ft-note m-text-3">
          <span style={{ '--m-text-3-i': "0" } as CSSProperties}>An independent</span>
          <span style={{ '--m-text-3-i': "1" } as CSSProperties}>perfumery, one room</span>
          <span style={{ '--m-text-3-i': "2" } as CSSProperties}>up a stair /</span>
        </p>
        <p className="ft-quiet m-text-4">No newsletter. We write when a batch is ready.</p>
        <nav className="ft-nav" aria-label="Footer">
          <ul className="ft-links" data-8b-items=":scope > li">
            <li>
              <a className="m-text-2 m-link-2" href="#origins">Origins</a>
            </li>
            <li>
              <a className="m-text-2 m-link-2" href="#cabinet">Cabinet</a>
            </li>
            <li>
              <a className="m-text-2 m-link-2" href="#accord">Accord</a>
            </li>
            <li>
              <a className="m-text-2 m-link-2" href="#noses">Noses</a>
            </li>
            <li>
              <a className="m-text-2 m-link-2" href="#visit">Visit</a>
            </li>
          </ul>
        </nav>
        <div className="ft-meta m-text-4">
          <p>© 2026 The Resin Cabinet · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          <p>1 Example Street, Leith, Edinburgh EH1 0ZZ</p>
          <p>
            <a data-8b-placeholder="email" className="m-link" href="mailto:bench@resincabinet.example">bench@resincabinet.example</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
