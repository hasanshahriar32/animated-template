import type { CSSProperties } from 'react';

/** workshops: Saturday classes: four dated rows with price and seats, a photo and a Book a seat button */
export default function Workshops() {
  return (
    <section id="workshops" data-8b-section="workshops">
      <div className="ws-side">
        <h2 className="m-text-3" data-8b-motion="shade">Learn the brush</h2>
        <p className="m-text-5">Saturday classes in the studio: six people at one long table, every brush, enamel and nib provided, lunch from the bakery next door.</p>
        <figure className="ws-photo m-photo" data-8b-motion="brush" style={{ '--brush-delay': "0s" } as CSSProperties} data-8b-enter="86%">
          <img src="https://images.unsplash.com/photo-1586538878597-80a1a9788686?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGxldHRlcmluZyUyMHdvcmtzaG9wJTIwY2xhc3N8ZW58MXwwfHx8MTc5MTU1NzA2MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=630&amp;q=60" alt="A student practising pointed-pen letters on white paper with ink and brushes around" width="1600" height="1067" loading="lazy" />
        </figure>
      </div>
      <div className="ws-main">
        <ol className="ws-list" data-8b-items="">
          <li className="ws-row">
            <p className="ws-date m-text-6">7 Nov</p>
            <div className="ws-what">
              <h3 className="m-text-5">One-stroke brush lettering</h3>
              <p className="m-text-7">Saturday 10:00–16:00 · £145</p>
            </div>
            {" "}
            <span className="m-badge">2 seats left</span>
          </li>
          <li className="ws-row">
            <p className="ws-date m-text-6">21 Nov</p>
            <div className="ws-what">
              <h3 className="m-text-5">Pointed pen for beginners</h3>
              <p className="m-text-7">Saturday 10:00–15:00 · £120</p>
            </div>
            {" "}
            <span className="m-badge">4 seats left</span>
          </li>
          <li className="ws-row">
            <p className="ws-date m-text-6">5 Dec</p>
            <div className="ws-what">
              <h3 className="m-text-5">Gilding on glass, a first go</h3>
              <p className="m-text-7">Saturday 10:00–17:00 · £185</p>
            </div>
            {" "}
            <span className="m-badge">Full</span>
          </li>
          <li className="ws-row">
            <p className="ws-date m-text-6">9 Jan</p>
            <div className="ws-what">
              <h3 className="m-text-5">Showcards and casual brush</h3>
              <p className="m-text-7">Saturday 10:00–16:00 · £145</p>
            </div>
            {" "}
            <span className="m-badge">6 seats left</span>
          </li>
        </ol>
        <div className="ws-actions">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a seat</span>
          </a>
          {" "}
          <p className="m-text-7">Private classes for two to six people on weekdays, by arrangement.</p>
        </div>
      </div>
    </section>
  );
}
