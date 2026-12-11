import type { CSSProperties } from 'react';

/** footer: footer: four coloured strips, the name large, a short line with the address, three link columns and a base line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-strip" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <div className="ft-body">
        <div className="ft-brand">
          <p className="m-text-3 ft-word" style={{ '--len': "12" } as CSSProperties}>Quarter Turn</p>
          <p className="m-text">Board game café and games library.<br />1 Example Street, Sheffield S0 0AA</p>
        </div>
        <div className="ft-col">
          <h2 className="m-text-5">Play</h2>
          {" "}
          <a className="m-link" href="#library">The library</a>
          {" "}
          <a className="m-link" href="#guides">Table guides</a>
          {" "}
          <a className="m-link" href="#week">The week</a>
        </div>
        <div className="ft-col">
          <h2 className="m-text-5">Eat &amp; hire</h2>
          {" "}
          <a className="m-link" href="#kitchen">Kitchen</a>
          {" "}
          <a className="m-link" href="#long-table">The long table</a>
          {" "}
          <a className="m-link" href="#regulars">Regulars' card</a>
        </div>
        <div className="ft-col">
          <h2 className="m-text-5">Say hello</h2>
          {" "}
          <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hello@quarterturn.example">hello@quarterturn.example</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
        </div>
      </div>
      <div className="ft-base">
        <p className="m-text-2">© 2026 Quarter Turn Games Café Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
        <p className="m-text-2">Tuesday to Sunday 11:00–23:00 · Kitchen until 22:00</p>
      </div>
    </footer>
  );
}
