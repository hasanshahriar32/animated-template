/** prices: four level cards with ages, description, subject badges, price and a Book a call button (animation: scene:prices) */
export default function Prices() {
  return (
    <section id="prices" data-8b-section="prices" aria-labelledby="prices-title">
      <div className="wrap">
        <div className="pr-head">
          <h2 className="m-text-3" id="prices-title">Lessons and prices</h2>
          <p className="m-text">Weekly fifty-five-minute lessons, billed monthly. No registration fee, and you can pause any month with a week’s notice.</p>
        </div>
        <ul className="pr-grid" data-8b-items="">
          <li className="pr-card">
            <div className="pr-inner">
              <article className="pr-face">
                <span className="pr-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
                    <circle cx="12" cy="12" r="7.5" />
                    <path d="M12 8v4l2.5 2" />
                  </svg>
                </span>
                {" "}
                <div className="pr-title">
                  <h3 className="m-text-4">Primary &amp; 11+</h3>
                  <p className="pr-age m-text-5">Ages 8 to 11</p>
                </div>
                <p className="pr-desc m-text">Calm preparation for grammar-school entrance and a firm start in maths and English.</p>
                <ul className="pr-tags" data-8b-items="">
                  <li className="m-badge">Maths</li>
                  <li className="m-badge">English</li>
                  <li className="m-badge">Verbal reasoning</li>
                  <li className="m-badge">Mock papers</li>
                </ul>
                <div className="pr-foot">
                  <p className="pr-price">
                    <span className="m-text-5">From</span>
                    <strong>£44</strong>
                    <span className="m-text-5">per lesson</span>
                  </p>
                  <a className="m-btn" href="#contact">
                    <span className="m-btn__label">Book a call</span>
                  </a>
                </div>
              </article>
              <div className="pr-back" aria-hidden="true">
                <span className="pr-back-title">Primary &amp; 11+</span>
                <span className="pr-back-age">Ages 8 to 11</span>
              </div>
            </div>
          </li>
          <li className="pr-card">
            <div className="pr-inner">
              <article className="pr-face">
                <span className="pr-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
                    <path d="M5 6.5h14v11H5z" />
                    <path d="M9 10.5h6M9 13.5h4" />
                  </svg>
                </span>
                {" "}
                <div className="pr-title">
                  <h3 className="m-text-4">GCSE</h3>
                  <p className="pr-age m-text-5">Ages 14 to 16</p>
                </div>
                <p className="pr-desc m-text">From the first gaps in Year 9 to the last mock, on your child’s own exam board.</p>
                <ul className="pr-tags" data-8b-items="">
                  <li className="m-badge">Maths</li>
                  <li className="m-badge">Sciences</li>
                  <li className="m-badge">English</li>
                  <li className="m-badge">French</li>
                  <li className="m-badge">Spanish</li>
                </ul>
                <div className="pr-foot">
                  <p className="pr-price">
                    <span className="m-text-5">From</span>
                    <strong>£52</strong>
                    <span className="m-text-5">per lesson</span>
                  </p>
                  <a className="m-btn" href="#contact">
                    <span className="m-btn__label">Book a call</span>
                  </a>
                </div>
              </article>
              <div className="pr-back" aria-hidden="true">
                <span className="pr-back-title">GCSE</span>
                <span className="pr-back-age">Ages 14 to 16</span>
              </div>
            </div>
          </li>
          <li className="pr-card">
            <div className="pr-inner">
              <article className="pr-face">
                <span className="pr-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
                    <path d="M4 9.5l8-4 8 4-8 4z" />
                    <path d="M8 11.5v4c2.4 1.6 5.6 1.6 8 0v-4" />
                  </svg>
                </span>
                {" "}
                <div className="pr-title">
                  <h3 className="m-text-4">A-level</h3>
                  <p className="pr-age m-text-5">Ages 16 to 18</p>
                </div>
                <p className="pr-desc m-text">Depth for the subjects that decide university offers, taught by specialists.</p>
                <ul className="pr-tags" data-8b-items="">
                  <li className="m-badge">Maths</li>
                  <li className="m-badge">Further Maths</li>
                  <li className="m-badge">Chemistry</li>
                  <li className="m-badge">Physics</li>
                  <li className="m-badge">English Literature</li>
                </ul>
                <div className="pr-foot">
                  <p className="pr-price">
                    <span className="m-text-5">From</span>
                    <strong>£60</strong>
                    <span className="m-text-5">per lesson</span>
                  </p>
                  <a className="m-btn" href="#contact">
                    <span className="m-btn__label">Book a call</span>
                  </a>
                </div>
              </article>
              <div className="pr-back" aria-hidden="true">
                <span className="pr-back-title">A-level</span>
                <span className="pr-back-age">Ages 16 to 18</span>
              </div>
            </div>
          </li>
          <li className="pr-card">
            <div className="pr-inner">
              <article className="pr-face">
                <span className="pr-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
                    <path d="M6 4.5h9l3 3v12H6z" />
                    <path d="M9.5 12.5l2 2 3.5-4" />
                  </svg>
                </span>
                {" "}
                <div className="pr-title">
                  <h3 className="m-text-4">Admissions</h3>
                  <p className="pr-age m-text-5">Ages 17 to 18</p>
                </div>
                <p className="pr-desc m-text">Personal statements, admissions tests and interview practice with people who have sat them.</p>
                <ul className="pr-tags" data-8b-items="">
                  <li className="m-badge">Personal statement</li>
                  <li className="m-badge">UCAT</li>
                  <li className="m-badge">Oxbridge interview</li>
                </ul>
                <div className="pr-foot">
                  <p className="pr-price">
                    <span className="m-text-5">From</span>
                    <strong>£72</strong>
                    <span className="m-text-5">per session</span>
                  </p>
                  <a className="m-btn" href="#contact">
                    <span className="m-btn__label">Book a call</span>
                  </a>
                </div>
              </article>
              <div className="pr-back" aria-hidden="true">
                <span className="pr-back-title">Admissions</span>
                <span className="pr-back-age">Ages 17 to 18</span>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
