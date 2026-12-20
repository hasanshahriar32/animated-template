/** subscription: three reader plans with a monthly and yearly switch and an orange field behind the most chosen plan (animation: scene:ribbon) */
export default function Subscribe() {
  return (
    <section id="subscribe" data-8b-section="subscription" aria-labelledby="subscribe-title">
      <div className="sub__head">
        <h2 className="m-text-2" id="subscribe-title">Read the whole list</h2>
        <div className="sub__aside">
          <p>A subscription keeps an independent press independent. Each book arrives the week before publication, with a letter from its editor.</p>
          <div className="sub__switch" role="group" aria-label="Billing period">
            <label className="sub__opt m-btn-3"><input type="radio" name="subscribe-period" defaultValue="month" defaultChecked />Monthly</label>
            {" "}
            <label className="sub__opt m-btn-3"><input type="radio" name="subscribe-period" defaultValue="year" />Yearly</label>
          </div>
        </div>
      </div>
      <div className="sub__plans" data-8b-items="" data-8b-box="subscribe-m2@section">
        <span className="sub__ribbon" aria-hidden="true" data-8b-box="subscribe-m1@section" />
        {" "}
        <article className="plan m-surface">
          <h3 className="m-text-6">Half list</h3>
          <p>Three books a year, chosen by you from the six.</p>
          <p className="plan__price">
            <span className="plan__amount m-text-2" data-period="month">£3.50</span>
            <span className="plan__amount m-text-2" data-period="year">£36</span>
            <span data-period="month">a month</span>
            <span data-period="year">a year</span>
          </p>
          <ul className="plan__list" data-8b-items="">
            <li><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 7.5l3.5 3.5 7.5-8" /></svg>Posted before publication</li>
            <li><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 7.5l3.5 3.5 7.5-8" /></svg>An editor's letter in each book</li>
            <li><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 7.5l3.5 3.5 7.5-8" /></svg>Free UK postage</li>
          </ul>
          {" "}
          <a className="m-btn-2" href="#contact">Choose half list</a>
        </article>
        <article className="plan m-surface">
          <div className="plan__top">
            <h3 className="m-text-6">Full list</h3>
            <span className="m-badge">Most readers</span>
          </div>
          <p>All six books a year, posted the moment they are printed.</p>
          <p className="plan__price">
            <span className="plan__amount m-text-2" data-period="month">£6</span>
            <span className="plan__amount m-text-2" data-period="year">£64</span>
            <span data-period="month">a month</span>
            <span data-period="year">a year</span>
          </p>
          <ul className="plan__list" data-8b-items="">
            <li><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 7.5l3.5 3.5 7.5-8" /></svg>Everything in the half list</li>
            <li><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 7.5l3.5 3.5 7.5-8" /></svg>Invitations to launch nights</li>
            <li><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 7.5l3.5 3.5 7.5-8" /></svg>20% off the backlist</li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Choose full list</span>
            <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M2 8h11M9 4l4 4-4 4" />
            </svg>
          </a>
        </article>
        <article className="plan m-surface">
          <h3 className="m-text-6">Patron</h3>
          <p>All six books, signed, and your name in the back of each.</p>
          <p className="plan__price">
            <span className="plan__amount m-text-2" data-period="month">£13</span>
            <span className="plan__amount m-text-2" data-period="year">£140</span>
            <span data-period="month">a month</span>
            <span data-period="year">a year</span>
          </p>
          <ul className="plan__list" data-8b-items="">
            <li><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 7.5l3.5 3.5 7.5-8" /></svg>Everything in the full list</li>
            <li><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 7.5l3.5 3.5 7.5-8" /></svg>Signed first editions</li>
            <li><svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1.5 7.5l3.5 3.5 7.5-8" /></svg>Your name in every colophon</li>
          </ul>
          {" "}
          <a className="m-btn-2" href="#contact">Become a patron</a>
        </article>
      </div>
    </section>
  );
}
