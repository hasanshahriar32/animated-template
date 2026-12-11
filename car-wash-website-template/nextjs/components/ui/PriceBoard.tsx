'use client';

import { Fragment, useState } from 'react';

type Size = 'small' | 'family' | 'large';

const SIZES: { value: Size; label: string }[] = [
  { value: 'small', label: 'Small car' },
  { value: 'family', label: 'Family & estate' },
  { value: 'large', label: 'SUV & van' }
];

const ROWS: { title: string; text: string; badge: string; price: Record<Size, number> }[] = [
  { title: 'Hand wash', text: 'Snow foam, the two-bucket wash, wheels and tyres, dried by hand.', badge: '40 min', price: { small: 18, family: 22, large: 28 } },
  { title: 'Wash & vac', text: 'The hand wash, plus a full vacuum, inside glass and a wipe of the dash.', badge: '1 hour', price: { small: 28, family: 34, large: 42 } },
  { title: 'Mini valet', text: 'Wash & vac, plus door shuts, dressed trims, tyre shine and shampooed mats.', badge: '1½ hours', price: { small: 45, family: 55, large: 65 } },
  { title: 'Full valet', text: 'Inside and out: seats shampooed or leather fed, headlining cleaned, vents steamed.', badge: '4–5 hours', price: { small: 110, family: 130, large: 155 } },
  { title: 'Pet hair removal', text: 'Added to any valet: rubber brushes and a slow vacuum through every seat and boot liner.', badge: '+30 min', price: { small: 15, family: 20, large: 25 } },
  { title: 'Engine bay', text: 'Covered electrics, a gentle degrease, a careful rinse and a dressing for the plastics.', badge: '45 min', price: { small: 25, family: 30, large: 35 } }
];

/** prices: violet price board of six services whose prices change with a vehicle size switch */
export default function PriceBoard() {
  const [size, setSize] = useState<Size>('family');
  return (
    <section id="prices" className="l-foam" data-8b-section="prices" aria-labelledby="prices-title">
      <div className="l-wrap">
        <div className="prices__head">
          <div data-8b-motion="lather" data-8b-enter="90%">
            <h2 className="m-text-3" id="prices-title">The wash menu</h2>
            <p className="m-text-6">Priced by the size of the vehicle. Pick yours and the whole board changes.</p>
          </div>
          <fieldset className="prices__sizes">
            <legend className="m-text-4">Vehicle size</legend>
            {SIZES.map(item => (
              <Fragment key={item.value}>
                {" "}
                <label>
                  <input type="radio" name="size" value={item.value} checked={size === item.value} onChange={() => setSize(item.value)} />
                  <span>{item.label}</span>
                </label>
              </Fragment>
            ))}
          </fieldset>
        </div>
        <ul className="prices__board" data-8b-items=":scope > li">
          {ROWS.map(row => (
            <li className="prices__row" data-8b-motion="lather" data-8b-enter="90%" key={row.title}>
              <h3 className="m-text-5">{row.title}</h3>
              <p className="m-text">{row.text}</p>
              <span className="m-badge">{row.badge}</span>
              <data className="prices__price" value={row.price[size]} data-small={row.price.small} data-family={row.price.family} data-large={row.price.large}>{`£${row.price[size]}`}</data>
            </li>
          ))}
        </ul>
        <p className="prices__note m-text-4">Card or cash, paid when you collect. Booked cars go first; walk-ins until 4pm when a bay is free.</p>
      </div>
    </section>
  );
}
