import type { CSSProperties } from 'react';

/** footer: footer: studio line, six links, copyright with the Design: 8B credit and a giant extruded wordmark (animation: scene:footer) */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer" className="footer">
      <div className="footer__corners">
        <p className="m-text-3">misprint studio, graphic design and riso print, Rotterdam</p>
        <nav className="footer__links m-text-3" aria-label="Footer">
          <a className="m-link" href="#work">work</a>
          {" "}
          <a className="m-link" href="#method">method</a>
          {" "}
          <a className="m-link" href="#process">process</a>
          {" "}
          <a className="m-link" href="#print-room">print room</a>
          {" "}
          <a className="m-link" href="#studio">studio</a>
          {" "}
          <a className="m-link" href="#contact">contact</a>
        </nav>
        <p className="m-text-3 footer__note">© 2025 Misprint. Printed two inks at a time. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
      </div>
      <div className="footer__mark" aria-hidden="true">
        <svg className="xword footer__svg" viewBox="0 -75 1600 575" focusable="false">
          {" "}
          <use className="xword__layer" href="#footer-word" style={{ '--i': "8" } as CSSProperties} />
          {" "}
          <use className="xword__layer" href="#footer-word" style={{ '--i': "7" } as CSSProperties} />
          {" "}
          <use className="xword__layer" href="#footer-word" style={{ '--i': "6" } as CSSProperties} />
          {" "}
          <use className="xword__layer" href="#footer-word" style={{ '--i': "5" } as CSSProperties} />
          {" "}
          <use className="xword__layer" href="#footer-word" style={{ '--i': "4" } as CSSProperties} />
          {" "}
          <use className="xword__layer" href="#footer-word" style={{ '--i': "3" } as CSSProperties} />
          {" "}
          <use className="xword__layer" href="#footer-word" style={{ '--i': "2" } as CSSProperties} />
          {" "}
          <use className="xword__layer" href="#footer-word" style={{ '--i': "1" } as CSSProperties} />
          {" "}
          <g className="xword__face">
            <text className="xword__text" id="footer-word" x="800" y="330" textAnchor="middle" style={{ '--len': "8" } as CSSProperties}>misprint</text>
          </g>
          {" "}
          <use className="xword__contour footer__contour" href="#footer-word" />
          {" "}
        </svg>
      </div>
    </footer>
  );
}
