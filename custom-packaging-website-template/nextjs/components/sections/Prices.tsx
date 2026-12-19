/** prices: three run sizes as rows with who each is for, price per box and what is included */
export default function Prices() {
  return (
    <section id="prices" data-8b-section="prices">
      <div className="wrap">
        <div className="prices__head cols">
          <p className="m-text-3">Per box, all in</p>
          <div>
            <h2 className="m-text-2">Prices by run size</h2>
            <p className="m-text">A printed mailer of 22 × 16 × 8 cm. Tooling, artwork checks and UK delivery are included in every run.</p>
          </div>
        </div>
        <div className="prices__list" data-8b-items="">
          <article className="prices__row" data-8b-motion="unfold" data-8b-enter="90%">
            <span className="prices__rule" aria-hidden="true" />
            {" "}
            <div>
              <h3 className="m-text-3 prices__name">Starter run</h3>
              <p className="m-text-5 prices__for">A first launch, a market stall or a trial with new artwork.</p>
            </div>
            <div>
              <div className="prices__top">
                <p className="m-text-2 prices__price">£2.40</p>
                <p className="m-text-5">per box · 50 boxes</p>
                <a className="m-btn prices__cta" href="#contact">
                  <span className="m-btn__label">Get a quote</span>
                  <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M2 8h11M9 4l4 4-4 4" />
                  </svg>
                </a>
              </div>
              <ul className="prices__incl" data-8b-items="">
                <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>Full-colour print outside</li>
                <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>Free artwork check</li>
                <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>Printed proof in three days</li>
                <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>Dispatched in ten working days</li>
              </ul>
            </div>
          </article>
          <article className="prices__row" data-8b-motion="unfold" data-8b-enter="90%">
            <span className="prices__rule" aria-hidden="true" />
            {" "}
            <div>
              <h3 className="m-text-3 prices__name">Shop run</h3>
              <p className="m-text-5 prices__for">Steady online orders, restocked every month or two.</p>
            </div>
            <div>
              <div className="prices__top">
                <p className="m-text-2 prices__price">£1.30</p>
                <p className="m-text-5">per box · 250 boxes</p>
                <a className="m-btn prices__cta" href="#contact">
                  <span className="m-btn__label">Get a quote</span>
                  <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M2 8h11M9 4l4 4-4 4" />
                  </svg>
                </a>
              </div>
              <ul className="prices__incl" data-8b-items="">
                <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>Everything in the Starter run</li>
                <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>Inside print included</li>
                <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>Tissue and stickers at cost</li>
                <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>Your dieline kept on file</li>
              </ul>
            </div>
          </article>
          <article className="prices__row" data-8b-motion="unfold" data-8b-enter="90%">
            <span className="prices__rule" aria-hidden="true" />
            {" "}
            <div>
              <h3 className="m-text-3 prices__name">Season run</h3>
              <p className="m-text-5 prices__for">Christmas, launches and brands that ship every day.</p>
            </div>
            <div>
              <div className="prices__top">
                <p className="m-text-2 prices__price">£0.78</p>
                <p className="m-text-5">per box · 1,000 boxes</p>
                <a className="m-btn prices__cta" href="#contact">
                  <span className="m-btn__label">Get a quote</span>
                  <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M2 8h11M9 4l4 4-4 4" />
                  </svg>
                </a>
              </div>
              <ul className="prices__incl" data-8b-items="">
                <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>Everything in the Shop run</li>
                <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>Split across three designs</li>
                <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>Stored here, sent in batches</li>
                <li><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3 3 7-7" /></svg>A named packer for every order</li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
