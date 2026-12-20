import type { CSSProperties } from 'react';

/** small-print: terms as a six-row table that grows from small print to large print (demo: rate, shortest visit, contract, travel, first visit, lateness) (animation: scene:smallprint) */
export default function Smallprint() {
  return (
    <section id="smallprint" data-8b-section="small-print">
      <div className="wrap">
        <div className="sp-head">
          <h2 className="m-text-3" data-8b-motion="hush" style={{ '--hush-color-1-from': "35", '--hush-color-2-from': "35", '--hush-color-3-from': "35", '--hush-color-1-to': "104", '--hush-color-2-to': "104", '--hush-color-3-to': "104" } as CSSProperties}>The small print, <span className="m-hush">in large print.</span></h2>
          <p className="m-text">Everything you would need a magnifying glass for elsewhere. Prices include VAT and every minute of the carer’s time with you.</p>
        </div>
        <dl className="sp-sheet">
          <div className="sp-row">
            <dt className="m-text-4">Hourly rate</dt>
            <dd className="m-text-6">£34 an hour on weekdays, £38 at weekends.</dd>
          </div>
          <div className="sp-row">
            <dt className="m-text-4">Shortest visit</dt>
            <dd className="m-text-6">45 minutes. Never less.</dd>
          </div>
          <div className="sp-row">
            <dt className="m-text-4">Contract</dt>
            <dd className="m-text-6">None. Stop whenever you like with two weeks’ notice.</dd>
          </div>
          <div className="sp-row">
            <dt className="m-text-4">Travel time</dt>
            <dd className="m-text-6">Never on your bill.</dd>
          </div>
          <div className="sp-row">
            <dt className="m-text-4">First visit</dt>
            <dd className="m-text-6">The assessment at home is free.</dd>
          </div>
          <div className="sp-row">
            <dt className="m-text-4">Running late</dt>
            <dd className="m-text-6">Over fifteen minutes late, and we ring you.</dd>
          </div>
        </dl>
        <div className="sp-after">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Ask for a price</span>
            <svg className="m-btn__dots" viewBox="0 0 10 14" aria-hidden="true">
              <circle cx="2" cy="2" r="1.6" />
              <circle cx="8" cy="2" r="1.6" />
              <circle cx="2" cy="7" r="1.6" />
              <circle cx="8" cy="7" r="1.6" />
              <circle cx="2" cy="12" r="1.6" />
              <circle cx="8" cy="12" r="1.6" />
            </svg>
          </a>
          {" "}
          <p className="m-text-4">Council-funded and self-directed support welcome</p>
        </div>
      </div>
    </section>
  );
}
