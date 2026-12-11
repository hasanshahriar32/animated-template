import type { CSSProperties } from 'react';

export default function Prices() {
  return (
    <section id="prices" data-8b-section="prices" aria-labelledby="prices-title">
      <div className="pr-note cell cell--lime">
        <div className="pr-note__text">
          <h2 className="m-text-2" id="prices-title">Prices, plainly</h2>
          <p className="m-text">Every price includes the time in the chair, dressings and a written plan. Pay on the day by card; we invoice most health insurers directly.</p>
        </div>
        {" "}
        <a className="m-link m-text-4" href="#faq">Can I claim on insurance?</a>
      </div>
      <div className="pr-list cell cell--pale">
        <dl data-8b-items=":scope > div">
          <div className="pr-row" data-8b-motion="stride" style={{ '--stride-translate-x-from': "-36px", '--stride-rotate-from': "-1.5deg" } as CSSProperties} data-8b-enter="92%">
            <dt className="m-text-3">Initial assessment<span className="m-text-4">History, examination and a first treatment</span></dt>
            <dd className="m-text-4 pr-time">45 min</dd>
            <dd className="m-text-3">£58</dd>
          </div>
          <div className="pr-row" data-8b-motion="stride" style={{ '--stride-translate-x-from': "36px", '--stride-rotate-from': "1.5deg" } as CSSProperties} data-8b-enter="92%">
            <dt className="m-text-3">Routine treatment<span className="m-text-4">Nails, corns and calluses</span></dt>
            <dd className="m-text-4 pr-time">30 min</dd>
            <dd className="m-text-3">£46</dd>
          </div>
          <div className="pr-row" data-8b-motion="stride" style={{ '--stride-translate-x-from': "-36px", '--stride-rotate-from': "-1.5deg" } as CSSProperties} data-8b-enter="92%">
            <dt className="m-text-3">Gait and biomechanics<span className="m-text-4">Treadmill video and a written report</span></dt>
            <dd className="m-text-4 pr-time">60 min</dd>
            <dd className="m-text-3">£95</dd>
          </div>
          <div className="pr-row" data-8b-motion="stride" style={{ '--stride-translate-x-from': "36px", '--stride-rotate-from': "1.5deg" } as CSSProperties} data-8b-enter="92%">
            <dt className="m-text-3">Custom insoles<span className="m-text-4">Scan, design, milling and fitting</span></dt>
            <dd className="m-text-4 pr-time">2 visits</dd>
            <dd className="m-text-3">£320</dd>
          </div>
          <div className="pr-row" data-8b-motion="stride" style={{ '--stride-translate-x-from': "-36px", '--stride-rotate-from': "-1.5deg" } as CSSProperties} data-8b-enter="92%">
            <dt className="m-text-3">Nail surgery<span className="m-text-4">One side of one nail, with two dressings</span></dt>
            <dd className="m-text-4 pr-time">75 min</dd>
            <dd className="m-text-3">£395</dd>
          </div>
          <div className="pr-row" data-8b-motion="stride" style={{ '--stride-translate-x-from': "36px", '--stride-rotate-from': "1.5deg" } as CSSProperties} data-8b-enter="92%">
            <dt className="m-text-3">Verruca treatment<span className="m-text-4">Per session; most need three</span></dt>
            <dd className="m-text-4 pr-time">20 min</dd>
            <dd className="m-text-3">£70</dd>
          </div>
          <div className="pr-row" data-8b-motion="stride" style={{ '--stride-translate-x-from': "-36px", '--stride-rotate-from': "-1.5deg" } as CSSProperties} data-8b-enter="92%">
            <dt className="m-text-3">Home visit<span className="m-text-4">Added to any treatment within six miles</span></dt>
            <dd className="m-text-4 pr-time">travel</dd>
            <dd className="m-text-3">£15</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
