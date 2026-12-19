import type { CSSProperties } from 'react';

/** opening: first screen with headline, lead, two buttons and two app cards over a photo, then "A paycheck isn't a pile. It's four lanes." with four bars (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op-stage-track" aria-hidden="true">
        <div className="op-stage">
          <div className="op-stage__zoom">
            <div className="op-stage__drift">
              <img className="op-stage__photo" src="https://images.unsplash.com/photo-1760344594784-60ff14035eb0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YWJzdHJhY3QlMjBncmVlbiUyMGxpZ2h0JTIwc3RyZWFrc3xlbnwxfDB8fHwxNzkxNDYyNTc2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="900" fetchPriority="high" />
            </div>
          </div>
          <div className="op-stage__shade" />
        </div>
      </div>
      <div className="op-first">
        <div className="op-copy">
          <div className="op-intro--copy">
            <h1 className="m-text-2">Every dollar, in its lane.</h1>
          </div>
          <div className="op-intro--actions" style={{ display: "grid", gap: "30px" }}>
            <p className="op-lead m-text-6">Allot splits each paycheck into four lanes the moment it lands — bills, everyday, goals and free money — so you always know what is safe to spend.</p>
            <div className="op-actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Start free</span>
              </a>
              {" "}
              <a className="m-btn-3" href="#lanes">
                <span className="m-btn-3__label">See how it sorts</span>
              </a>
            </div>
            <p className="op-note m-text">Free on iPhone and Android. Plus is $4 a month.</p>
          </div>
        </div>
        <div className="op-cards op-intro--cards">
          <div className="op-card m-surface">
            <div className="op-card__top">
              <div>
                <p className="op-card__label m-text-5">Safe to spend today</p>
                <p className="op-card__value">$46.80</p>
                <p className="op-card__meta">Everyday lane · 9 days to payday</p>
              </div>
              <div className="op-card__avatars">
                <span className="op-card__faces">
                  {" "}
                  <img src="https://images.unsplash.com/photo-1762708546645-65ee9ccedfae?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cG9ydHJhaXQlMjBtYW4lMjBjYXN1YWwlMjBvdXRkb29yc3xlbnwxfDF8fHwxNzkxNDYyNjc0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=50&amp;q=60" alt="Your profile photo" width="36" height="36" />
                  {" "}
                  <img src="https://images.unsplash.com/photo-1743642887694-12042391ede9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fHBvcnRyYWl0JTIwc21pbGluZyUyMG5hdHVyYWwlMjBsaWdodHxlbnwxfDF8fHwxNzkxNDYyNjcyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=50&amp;q=60" alt="Maya's profile photo" width="36" height="36" />
                  {" "}
                </span>
                {" "}
                <span>Shared with Maya</span>
              </div>
            </div>
            <div className="op-chart">
              <svg viewBox="0 0 320 110" role="img" aria-label="Everyday lane balance through October: it falls steadily from the payday top-up and stays above plan.">
                {" "}
                <path className="op-chart__base" d="M0 98 L320 98" />
                {" "}
                <path className="op-chart__plan" d="M0 14 L320 92" />
                {" "}
                <path className="op-chart__area" d="M0 14 C30 18 44 26 64 30 S100 36 128 46 S170 52 192 58 S226 66 240 68 L240 98 L0 98 Z" />
                {" "}
                <path className="op-chart__line" d="M0 14 C30 18 44 26 64 30 S100 36 128 46 S170 52 192 58 S226 66 240 68" />
                {" "}
                <path className="op-chart__ahead" d="M240 68 L320 84" />
                {" "}
                <circle className="op-chart__today" cx="240" cy="68" r="5" />
                {" "}
              </svg>
              {" "}
              <p className="op-chart__days">
                <span>Oct 1</span>
                <span>Oct 8</span>
                <span>Oct 15</span>
                <span>Today</span>
                <span>Oct 31</span>
              </p>
            </div>
          </div>
          <div className="op-card op-card--small m-surface">
            <span className="op-card__icon">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </span>
            {" "}
            <p className="op-card__title">Rent paid in full</p>
            <p>Bills lane is covered until your next paycheck.</p>
          </div>
        </div>
      </div>
      <div className="op-second" id="lanes">
        <div className="op-band op-band--head">
          <div className="op-band__in">
            <h2 className="m-text-3">A paycheck isn’t a pile. It’s four lanes.</h2>
          </div>
          <div className="op-band__in">
            <p className="m-text-6">Tell Allot what each lane needs once. Every payday it fills them in order — bills first, free money last — and shows you only what’s left to live on.</p>
            <p className="m-text-5">Example: a $3,240 paycheck</p>
          </div>
        </div>
        <div className="op-lanes" data-8b-items="" data-8b-fixed="4">
          <div className="op-band lane" style={{ '--share': ".48" } as CSSProperties}>
            <div className="lane__in op-band__in">
              <h3 className="lane__name m-text-4">Bills</h3>
              <p className="lane__desc m-text">Rent, power, phone, insurance. Paid before you ever see them.</p>
              <div className="lane__bar" aria-hidden="true">
                <span className="lane__fill" />
              </div>
              <p className="lane__nums">
                <span className="lane__share">48%</span>
                <span className="lane__amount m-text">$1,555</span>
              </p>
            </div>
          </div>
          <div className="op-band lane" style={{ '--share': ".27" } as CSSProperties}>
            <div className="lane__in op-band__in">
              <h3 className="lane__name m-text-4">Everyday</h3>
              <p className="lane__desc m-text">Groceries, transit, coffee. Topped up every Friday so the week never runs dry.</p>
              <div className="lane__bar" aria-hidden="true">
                <span className="lane__fill" />
              </div>
              <p className="lane__nums">
                <span className="lane__share">27%</span>
                <span className="lane__amount m-text">$875</span>
              </p>
            </div>
          </div>
          <div className="op-band lane" style={{ '--share': ".15" } as CSSProperties}>
            <div className="lane__in op-band__in">
              <h3 className="lane__name m-text-4">Goals</h3>
              <p className="lane__desc m-text">A trip, a cushion, the next bike. Filled a little every payday.</p>
              <div className="lane__bar" aria-hidden="true">
                <span className="lane__fill" />
              </div>
              <p className="lane__nums">
                <span className="lane__share">15%</span>
                <span className="lane__amount m-text">$486</span>
              </p>
            </div>
          </div>
          <div className="op-band lane lane--free" style={{ '--share': ".10" } as CSSProperties}>
            <div className="lane__in op-band__in">
              <h3 className="lane__name m-text-4">Free</h3>
              <p className="lane__desc m-text">Yours, no explaining. Spend it or keep it; both are the plan.</p>
              <div className="lane__bar" aria-hidden="true">
                <span className="lane__fill" />
              </div>
              <p className="lane__nums">
                <span className="lane__share">10%</span>
                <span className="lane__amount m-text">$324</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
