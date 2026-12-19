/** promises: six promises with ticks on one large plate, and a booking button */
export default function Promises() {
  return (
    <section id="promises" data-8b-section="promises">
      <div className="wrap pm">
        <div className="pm-head">
          <h2 className="m-text-3" data-8b-motion="cutIn">What you can count on</h2>
          <p className="m-text-6">Six things every Bow &amp; Bit job comes with, whether it's a single key or a whole office.</p>
        </div>
        <div className="pm-wrap" data-8b-motion="plateIn">
          <div className="pm-plate m-surface">
            <ul className="pm-list" data-8b-items="">
              <li className="pm-item">
                <span className="pm-tick" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                </span>
                <h3 className="m-text-5">Price on the phone</h3>
                <p className="m-text">A fixed quote before we drive out, travel included.</p>
              </li>
              <li className="pm-item">
                <span className="pm-tick" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                </span>
                <h3 className="m-text-5">Licensed and police-checked</h3>
                <p className="m-text">Every locksmith in our vans holds a South Australian licence.</p>
              </li>
              <li className="pm-item">
                <span className="pm-tick" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                </span>
                <h3 className="m-text-5">Twelve-month guarantee</h3>
                <p className="m-text">On parts and labour. If a lock we fitted plays up, we come back.</p>
              </li>
              <li className="pm-item">
                <span className="pm-tick" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                </span>
                <h3 className="m-text-5">Insurance-rated locks</h3>
                <p className="m-text">We fit the ratings insurers ask for and tell you which ones you have.</p>
              </li>
              <li className="pm-item">
                <span className="pm-tick" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                </span>
                <h3 className="m-text-5">Tidy, every time</h3>
                <p className="m-text">Drop sheets down, metal shavings vacuumed, old locks taken away.</p>
              </li>
              <li className="pm-item">
                <span className="pm-tick" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M4 12.5l5 5L20 6.5" />
                  </svg>
                </span>
                <h3 className="m-text-5">A face before the knock</h3>
                <p className="m-text">We text a photo of who's coming, so you know them before you open up.</p>
              </li>
            </ul>
          </div>
        </div>
        {" "}
        <a className="m-btn pm-cta" href="#contact">
          <span className="m-btn__plate" aria-hidden="true" />
          <span className="m-btn__label">Book a visit</span>
          <span className="m-btn__icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M5 12h13M13 6l6 6-6 6" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}
