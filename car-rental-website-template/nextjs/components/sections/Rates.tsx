import { Fragment } from 'react';

/** rates: three rate cards (a day, a weekend, a week) with a Self-drive and With a driver switch that changes every price (animation: scene:rates-spread) */
// W(n): the original's line break and indent between tags. The list is a live region, so its text content includes them.
const W = (n: number) => '\n' + ' '.repeat(n);

const PLANS = [
  { title: 'A day', box: 'rates-plan', badge: false, lead: 'Out in the morning, home at night.', price: ['CHF 390', 'CHF 980'], note: ['a day, 300 km included', 'a day, the driver for ten hours'], features: ['Delivery and collection in Geneva', 'Fuel or charge to the same level', 'Any car of the four classes'], btn: 'm-btn-2', cta: 'Book a day' },
  { title: 'A weekend', box: 'rates-plan rates-mid@section', badge: true, lead: 'Friday noon to Monday morning.', price: ['CHF 1,050', 'CHF 2,650'], note: ['three days, 900 km included', 'three days, a driver on call'], features: ['Delivery anywhere we drive to', 'A drive planned into the screen', 'Swap the car halfway, once'], btn: 'm-btn', cta: 'Book a weekend' },
  { title: 'A week', box: 'rates-plan', badge: false, lead: 'Seven days, one handover each way.', price: ['CHF 2,290', 'CHF 5,900'], note: ['seven days, no distance limit', 'seven days, the same driver throughout'], features: ['A wash and check at midweek', 'Winter or summer set-up included', 'Return to any place we deliver'], btn: 'm-btn-2', cta: 'Book a week' },
] as const;

export default function Rates() {
  return (
    <section id="rates" data-8b-section="rates" aria-labelledby="rates-title">
      <div className="rates__head">
        <h2 className="m-text-4" id="rates-title" data-8b-motion="light" data-8b-split="words">Rates, with all of that included</h2>
        <div className="rates__switch" role="radiogroup" aria-label="Who drives">
          <label className="rates__option"><input className="rates__input" type="radio" name="rates-mode" defaultValue="self" defaultChecked />Self-drive</label>
          {" "}
          <label className="rates__option"><input className="rates__input" type="radio" name="rates-mode" defaultValue="driver" />With a driver</label>
        </div>
      </div>
      <ul className="rates__plans" data-8b-items="" aria-live="polite" data-8b-fixed="3">
        {PLANS.map((plan) => (
          <Fragment key={plan.title}>
            {W(4)}
            <li className="m-surface rates__plan" data-8b-box={plan.box}>
              {W(6)}
              <div className="rates__top">
                <h3 className="m-text-6">{plan.title}</h3>
                {plan.badge ? <span className="m-badge"><span className="rates__mark" aria-hidden="true" />Booked most</span> : null}
              </div>
              {W(6)}
              <p className="m-text-7">{plan.lead}</p>
              {W(6)}
              <p className="m-text-4 rates__price"><span data-mode="self">{plan.price[0]}</span><span data-mode="driver">{plan.price[1]}</span></p>
              {W(6)}
              <p className="m-text-7"><span data-mode="self">{plan.note[0]}</span><span data-mode="driver">{plan.note[1]}</span></p>
              {W(6)}
              <ul className="rates__features" data-8b-items="">
                {plan.features.map((f) => (
                  <Fragment key={f}>
                    {W(8)}
                    <li className="m-text">{f}</li>
                  </Fragment>
                ))}
                {W(6)}
              </ul>
              {W(6)}
              <a className={plan.btn} href="#booking"><span className={plan.btn + '__label'}>{plan.cta}</span></a>
              {W(4)}
            </li>
          </Fragment>
        ))}
        {W(2)}
      </ul>
      <p className="m-text-7 rates__note">Prices for grand tourers and electric cars. Open tops and all-terrain cars add fifteen per cent. Delivery inside Geneva is free; beyond it we charge CHF 2 a kilometre.</p>
    </section>
  );
}
