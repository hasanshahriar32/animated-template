import type { CSSProperties } from 'react';

/** prices: fixed price board of eight jobs with dotted leaders, beside a heading, a lead and a note marked with the asterisk */
export default function Prices() {
  return (
    <section id="prices" className="l-clip" data-8b-section="prices" aria-labelledby="prices-title">
      <div className="pr__grid">
        <div className="pr__side">
          <h2 className="pr__title m-text-2" id="prices-title" data-8b-motion="relay" data-8b-items=":scope > span">
            <span style={{ '--len': "9" } as CSSProperties}>Prices we</span>
            <span style={{ '--len': "14" } as CSSProperties}>put in writing</span>
          </h2>
          <p className="pr__lead m-text-6">The number on the quote is the number on the invoice. No padded callouts, no surprises once the floorboards are up.</p>
          <div className="pr__mark">
            <svg className="m-star" viewBox="-60 -60 120 120" aria-hidden="true">
              <path d="M-13 -22.52L-13 -44A13 13 0 0 1 13 -44L13 -22.52L31.61 -33.26A13 13 0 0 1 44.61 -10.74L26 0L44.61 10.74A13 13 0 0 1 31.61 33.26L13 22.52L13 44A13 13 0 0 1 -13 44L-13 22.52L-31.61 33.26A13 13 0 0 1 -44.61 10.74L-26 0L-44.61 -10.74A13 13 0 0 1 -31.61 -33.26Z" />
            </svg>
            <p className="m-text-4">Prices include VAT and the parts named. If we find something else, we stop, show you and quote it before going on.</p>
          </div>
        </div>
        <dl className="pr__board" data-8b-items=":scope > .pr__row">
          <div className="pr__row">
            <dt className="pr__name m-text-5">Boiler service <span className="m-badge-3">Most booked</span></dt>
            <dd className="pr__dots" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
            <dd className="pr__price m-text-5">£95</dd>
            <dd className="pr__note m-text-4">Annual service with flue gas analysis and the warranty stamp.</dd>
          </div>
          <div className="pr__row">
            <dt className="pr__name m-text-5">Landlord gas certificate</dt>
            <dd className="pr__dots" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
            <dd className="pr__price m-text-5">£79</dd>
            <dd className="pr__note m-text-4">CP12 for one boiler and up to three gas appliances.</dd>
          </div>
          <div className="pr__row">
            <dt className="pr__name m-text-5">Callout, first hour</dt>
            <dd className="pr__dots" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
            <dd className="pr__price m-text-5">£85</dd>
            <dd className="pr__note m-text-4">Then £20 a quarter hour. The same rate at weekends.</dd>
          </div>
          <div className="pr__row">
            <dt className="pr__name m-text-5">Leak trace and repair</dt>
            <dd className="pr__dots" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
            <dd className="pr__price m-text-5">£140</dd>
            <dd className="pr__note m-text-4">Most leaks found and fixed inside two hours.</dd>
          </div>
          <div className="pr__row">
            <dt className="pr__name m-text-5">Radiator swap</dt>
            <dd className="pr__dots" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
            <dd className="pr__price m-text-5">£190</dd>
            <dd className="pr__note m-text-4">Like for like: drain down, new radiator and valves, refill and balance.</dd>
          </div>
          <div className="pr__row">
            <dt className="pr__name m-text-5">Power flush</dt>
            <dd className="pr__dots" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
            <dd className="pr__price m-text-5">£420</dd>
            <dd className="pr__note m-text-4">Up to ten radiators, inhibitor and a magnetic filter check.</dd>
          </div>
          <div className="pr__row">
            <dt className="pr__name m-text-5">Unvented cylinder</dt>
            <dd className="pr__dots" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
            <dd className="pr__price m-text-5">£1,650</dd>
            <dd className="pr__note m-text-4">Fitted in a day and certified.</dd>
          </div>
          <div className="pr__row">
            <dt className="pr__name m-text-5">Combi boiler, fitted</dt>
            <dd className="pr__dots" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
            <dd className="pr__price m-text-5"><small>from</small>£2,450</dd>
            <dd className="pr__note m-text-4">Old boiler out, system flushed, filter and smart thermostat in, ten-year warranty.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
