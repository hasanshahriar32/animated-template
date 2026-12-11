import type { CSSProperties } from 'react';

/** footer: footer: four columns (Studio, Open, Explore, Say hello), a huge wordmark and the copyright line with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="wrap">
        <div className="ft__cols" data-8b-motion="beatIn" data-8b-enter="86%" data-8b-items=".ft__col">
          <div className="ft__col">
            <h2 className="m-text-3">Studio</h2>
            <p className="m-text">Unit 1, Example Mills<br />Leeds LS9</p>
          </div>
          <div className="ft__col">
            <h2 className="m-text-3">Open</h2>
            <p className="m-text">Mon–Fri 17:30–22:00<br />Sat–Sun 10:00–16:00</p>
          </div>
          <div className="ft__col">
            <h2 className="m-text-3">Explore</h2>
            {" "}
            <a className="m-link" href="#styles">Styles</a>
            {" "}
            <a className="m-link" href="#timetable">Timetable</a>
            {" "}
            <a className="m-link" href="#pricing">Prices</a>
          </div>
          <div className="ft__col">
            <h2 className="m-text-3">Say hello</h2>
            {" "}
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@twirl.example">hello@twirl.example</a>
            {" "}
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
          </div>
        </div>
        <p className="ft__word" style={{ '--len': "5" } as CSSProperties} aria-hidden="true">Twirl</p>
        <div className="ft__base m-text-3">
          <span>© 2026 Twirl Dance Studio Ltd · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
          {" "}
          <a className="m-link" href="#opening">Back to the top</a>
        </div>
      </div>
    </footer>
  );
}
