import type { CSSProperties } from 'react';

/** prices: one light glass price sheet with three groups, Hands, Feet and Extras, over orbs and a ring */
export default function Prices() {
  return (
    <section className="prices" id="prices" data-8b-section="prices">
      <span className="prices__orb prices__orb--a" aria-hidden="true" data-8b-motion="drift" data-depth="1.5" style={{ '--drift-translate-y-from': "45vh" } as CSSProperties} />
      {" "}
      <span className="prices__ring" aria-hidden="true" data-8b-motion="drift" data-depth="2.2" style={{ '--drift-translate-y-from': "66vh" } as CSSProperties}>
        <span className="prices__ring-body" />
      </span>
      {" "}
      <span className="prices__orb prices__orb--b" aria-hidden="true" data-8b-motion="drift" data-depth="-1" style={{ '--drift-translate-y-from': "-30vh" } as CSSProperties} />
      {" "}
      <div className="wrap prices__inner">
        <div className="prices__head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Prices</h2>
          <p className="m-text-4">Every price includes soaking off our own gel and a short hand massage. Card or phone payment only.</p>
        </div>
        <div className="prices__sheet m-surface-3" data-8b-motion="glint" data-8b-enter="75%">
          <div className="prices__group">
            <h3 className="m-text-5">Hands</h3>
            <dl className="prices__list" data-8b-items=":scope > .price">
              <div className="price">
                <dt className="m-text">Glass gel manicure</dt>
                <dd className="m-text">£42</dd>
              </div>
              <div className="price">
                <dt className="m-text">Milk with painted detail</dt>
                <dd className="m-text">£48</dd>
              </div>
              <div className="price">
                <dt className="m-text">Duo, two colours a hand</dt>
                <dd className="m-text">£50</dd>
              </div>
              <div className="price">
                <dt className="m-text">Chrome</dt>
                <dd className="m-text">£52</dd>
              </div>
              <div className="price">
                <dt className="m-text">Bare builder set</dt>
                <dd className="m-text">£45</dd>
              </div>
              <div className="price">
                <dt className="m-text">Sculpted length</dt>
                <dd className="m-text">£68–85</dd>
              </div>
              <div className="price">
                <dt className="m-text">Refill within four weeks</dt>
                <dd className="m-text">£38</dd>
              </div>
              <div className="price">
                <dt className="m-text">Removal and tidy</dt>
                <dd className="m-text">£15</dd>
              </div>
            </dl>
          </div>
          <div className="prices__col">
            <div className="prices__group">
              <h3 className="m-text-5">Feet</h3>
              <dl className="prices__list" data-8b-items=":scope > .price">
                <div className="price">
                  <dt className="m-text">Gel pedicure</dt>
                  <dd className="m-text">£48</dd>
                </div>
                <div className="price">
                  <dt className="m-text">Bare pedicure, no colour</dt>
                  <dd className="m-text">£36</dd>
                </div>
                <div className="price">
                  <dt className="m-text">Hands and feet together</dt>
                  <dd className="m-text">£82</dd>
                </div>
              </dl>
            </div>
            <div className="prices__group">
              <h3 className="m-text-5">Extras</h3>
              <dl className="prices__list" data-8b-items=":scope > .price">
                <div className="price">
                  <dt className="m-text">Hand-painted art, per nail</dt>
                  <dd className="m-text">£3–8</dd>
                </div>
                <div className="price">
                  <dt className="m-text">Repair, one nail</dt>
                  <dd className="m-text">£6</dd>
                </div>
                <div className="price">
                  <dt className="m-text">Paraffin hand soak</dt>
                  <dd className="m-text">£10</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
