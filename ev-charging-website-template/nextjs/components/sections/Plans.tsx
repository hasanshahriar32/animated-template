import type { CSSProperties } from 'react';

/** plans: three tariff rows: pay as you go, Plus and Fleet, with price per kWh, monthly fee and how to pay */
export default function Plans() {
  return (
    <section id="plans" data-8b-section="plans">
      <div className="l-wrap">
        <div className="pl__head">
          <h2 className="m-text-2" data-8b-motion="rise">One price per kWh</h2>
          <p className="m-text-5">The same at every hub and every hour. Membership lowers it; fleets get one monthly invoice.</p>
        </div>
        <div className="pl__rows" data-8b-items="">
          <article className="pl__row" data-8b-motion="dock" data-dock="left" style={{ '--dock-translate-x-from': "56px", '--dock-translate-y-from': "0px" } as CSSProperties}>
            <div className="m-surface pl__name">
              <h3 className="m-text-3">Pay as you go</h3>
              <p className="m-text">For drivers who charge now and then.</p>
            </div>
            <dl className="pl__terms">
              <div className="m-surface">
                <dt className="m-text-4">Per kWh</dt>
                <dd>69p</dd>
              </div>
              <div className="m-surface">
                <dt className="m-text-4">Each month</dt>
                <dd>£0</dd>
              </div>
              <div className="m-surface">
                <dt className="m-text-4">Pay with</dt>
                <dd>Any card<small>Contactless, phone or watch</small></dd>
              </div>
            </dl>
            <div className="m-surface pl__act">
              <a className="m-btn-2" href="#how">
                <span className="m-btn-2__label">Just turn up</span>
              </a>
            </div>
          </article>
          <article className="pl__row" data-8b-motion="dock" data-dock="right" style={{ '--dock-translate-x-from': "-56px", '--dock-translate-y-from': "0px" } as CSSProperties}>
            <div className="m-surface-2 pl__name">
              <h3 className="m-text-3">Plus</h3>
              <p className="m-text">For drivers who charge every week.</p>
              <span className="m-badge">Most chosen</span>
            </div>
            <dl className="pl__terms">
              <div className="m-surface">
                <dt className="m-text-4">Per kWh</dt>
                <dd>52p</dd>
              </div>
              <div className="m-surface">
                <dt className="m-text-4">Each month</dt>
                <dd>£7<small>Cancel any month</small></dd>
              </div>
              <div className="m-surface">
                <dt className="m-text-4">Pay with</dt>
                <dd>The app<small>Or a Plus key fob</small></dd>
              </div>
            </dl>
            <div className="m-surface pl__act">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Join Plus</span>
              </a>
            </div>
          </article>
          <article className="pl__row" data-8b-motion="dock" data-dock="left" style={{ '--dock-translate-x-from': "56px", '--dock-translate-y-from': "0px" } as CSSProperties}>
            <div className="m-surface pl__name">
              <h3 className="m-text-3">Fleet</h3>
              <p className="m-text">For vans, taxis and car clubs.</p>
            </div>
            <dl className="pl__terms">
              <div className="m-surface">
                <dt className="m-text-4">Per kWh</dt>
                <dd>47p</dd>
              </div>
              <div className="m-surface">
                <dt className="m-text-4">Each month</dt>
                <dd>£4<small>Per vehicle</small></dd>
              </div>
              <div className="m-surface">
                <dt className="m-text-4">Pay with</dt>
                <dd>Fleet cards<small>One invoice, every hub</small></dd>
              </div>
            </dl>
            <div className="m-surface pl__act">
              <a className="m-btn-2" href="#contact">
                <span className="m-btn-2__label">Talk to us</span>
              </a>
            </div>
          </article>
        </div>
        <p className="m-text-4 pl__foot">Prices include VAT. After fifteen minutes at 100% an idle fee of 20p a minute applies until you unplug, so the bay is free for the next driver.</p>
      </div>
    </section>
  );
}
