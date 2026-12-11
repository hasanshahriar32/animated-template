import type { CSSProperties } from 'react';

export default function Footer() {
  return (
    <footer id="footer" className="cell cell--lime" data-8b-section="footer">
      <div className="ft__brand">
        <p className="ft__mark">Footnote</p>
        <p className="m-text">Podiatry in Nottingham. Feet first; everything else follows.</p>
      </div>
      <div className="ft__col" data-8b-motion="stride" style={{ '--stride-translate-x-from': "-36px", '--stride-rotate-from': "-1.5deg" } as CSSProperties} data-8b-enter="92%">
        <h2 className="m-text-3">Clinic</h2>
        {" "}
        <a className="m-link" href="#visit">First visit</a>
        {" "}
        <a className="m-link" href="#conditions">Conditions</a>
        {" "}
        <a className="m-link" href="#gait">Gait lab</a>
      </div>
      <div className="ft__col" data-8b-motion="stride" style={{ '--stride-translate-x-from': "36px", '--stride-rotate-from': "1.5deg" } as CSSProperties} data-8b-enter="92%">
        <h2 className="m-text-3">Care</h2>
        {" "}
        <a className="m-link" href="#orthotics">Custom insoles</a>
        {" "}
        <a className="m-link" href="#prices">Prices</a>
        {" "}
        <a className="m-link" href="#contact">Book a visit</a>
      </div>
      <div className="ft__col" data-8b-motion="stride" style={{ '--stride-translate-x-from': "-36px", '--stride-rotate-from': "-1.5deg" } as CSSProperties} data-8b-enter="92%">
        <h2 className="m-text-3">Visit</h2>
        <p className="m-text">1 Example Street, Lace Market, Nottingham NG1 0ZZ</p>
        {" "}
        <a data-8b-placeholder="phone" className="m-link" href="tel:+441150000000">0115 000 0000</a>
      </div>
      <div className="ft__small m-text-4">
        <p>© 2026 Footnote Podiatry Ltd. All podiatrists registered with the HCPC. · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        {" "}
        <a className="m-link" href="#opening">Back to the top</a>
      </div>
    </footer>
  );
}
