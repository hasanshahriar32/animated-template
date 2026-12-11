/** masterclasses: one featured ticket with photo, host, dates, time, discount, price, barcode and button, plus two smaller beige tickets (demo: three two-evening masterclasses) (animation: scene:masterclass-zoom) */
export default function Masterclasses() {
  return (
    <section id="masterclasses" data-8b-section="masterclasses" aria-labelledby="masterclasses-title">
      <div className="mc__hold">
        <div className="mc__stage wrap">
          <div className="mc__head">
            <h2 id="masterclasses-title" className="m-text-5">Masterclasses: two evenings, one skill</h2>
            <p className="m-text">Small live groups of twelve, led by our mentors. Watch, ask, play along, and keep the recording afterwards.</p>
          </div>
          <article className="ticket ticket--featured m-surface">
            <div className="ticket__photo">
              <img src="https://images.unsplash.com/photo-1696522732406-065ef560da8c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bXVzaWMlMjB0ZWFjaGVyJTIwc3R1ZGVudCUyMGxlc3NvbnxlbnwxfDB8fHwxNzkxMjMyMjc3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1570&amp;q=60" alt="A teacher and a young girl play the piano side by side" width="1600" height="1067" loading="lazy" />
            </div>
            <div className="ticket__main">
              <p className="m-text-6 ticket__host"><span className="m-diamond" aria-hidden="true" />with Arjun Mehta · all instruments</p>
              <h3 className="m-text-3">Practice that sticks</h3>
              <p className="m-text-4">A daily routine you will actually keep: warm-ups, slow practice, and how to stop repeating the bars you already know.</p>
              <p className="ticket__dates m-text-6">
                <span>12 Nov</span>
                <span>13 Nov</span>
              </p>
              <p className="ticket__time">19:00<small>2 evenings · 90 min each · 12 seats</small></p>
            </div>
            <div className="ticket__stub">
              <span className="m-badge">−15%</span>
              {" "}
              <p className="price">
                <span>$17</span>
                <s><span className="visually-hidden">was </span>$20</s>
              </p>
              {" "}
              <svg className="barcode" viewBox="0 0 92 48" preserveAspectRatio="none" aria-hidden="true">
                <g fill="currentColor">
                  <rect x="0" width="3" height="48" />
                  <rect x="5" width="1.5" height="48" />
                  <rect x="9" width="4" height="48" />
                  <rect x="15" width="1.5" height="48" />
                  <rect x="18.5" width="2.5" height="48" />
                  <rect x="23" width="1.5" height="48" />
                  <rect x="27" width="4" height="48" />
                  <rect x="33" width="1.5" height="48" />
                  <rect x="36" width="3" height="48" />
                  <rect x="41" width="1.5" height="48" />
                  <rect x="44.5" width="1.5" height="48" />
                  <rect x="48" width="4" height="48" />
                  <rect x="54" width="2" height="48" />
                  <rect x="58" width="1.5" height="48" />
                  <rect x="61.5" width="3.5" height="48" />
                  <rect x="67" width="1.5" height="48" />
                  <rect x="70.5" width="2.5" height="48" />
                  <rect x="75" width="1.5" height="48" />
                  <rect x="78.5" width="4" height="48" />
                  <rect x="84.5" width="1.5" height="48" />
                  <rect x="88" width="4" height="48" />
                </g>
              </svg>
              {" "}
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a seat</span>
              </a>
            </div>
          </article>
        </div>
      </div>
      <ul className="mc__more wrap" data-8b-items=":scope > .ticket">
        <li className="ticket ticket--small m-surface-2" data-8b-motion="echo" data-8b-enter="90%">
          <img src="https://images.unsplash.com/photo-1636581563713-5ead3fb53a80?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bXVzaWMlMjB0ZWFjaGVyJTIwc3R1ZGVudCUyMGxlc3NvbnxlbnwxfDB8fHwxNzkxMjMyMjc3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A guitarist plays while a student listens beside him" width="264" height="300" loading="lazy" />
          {" "}
          <p className="m-text-6">with Daniel Asfaw · guitar</p>
          <h3 className="m-text-3">Fingerstyle without fear</h3>
          <p className="ticket__dates m-text-6">
            <span>26 Nov</span>
            <span>27 Nov</span>
          </p>
          <p className="m-text-4">18:30 · 2 evenings · 90 min</p>
          <div className="row">
            <b>$20</b>
            <a className="m-btn-3" href="#contact">Book a seat</a>
          </div>
        </li>
        <li className="ticket ticket--small m-surface-2" data-8b-motion="echo" data-8b-enter="90%">
          <img src="https://images.unsplash.com/photo-1714140674991-f12cf2bb4d4a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bXVzaWMlMjBwcm9kdWNlciUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxMjMyMjU3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A singer in front of a studio microphone" width="264" height="300" loading="lazy" />
          {" "}
          <p className="m-text-6">with Lena Brandt · voice</p>
          <h3 className="m-text-3">Your first studio vocal</h3>
          <p className="ticket__dates m-text-6">
            <span>10 Dec</span>
            <span>11 Dec</span>
          </p>
          <p className="m-text-4">19:00 · 2 evenings · 90 min</p>
          <div className="row">
            <b>$20</b>
            <a className="m-btn-3" href="#contact">Book a seat</a>
          </div>
        </li>
      </ul>
    </section>
  );
}
