'use client';

import { Fragment, useState, type CSSProperties } from 'react';

const SIZES = [
  { value: 'small', price: 17, fit: 'about six kinds of veg', p: '.45', label: 'Small', note: 'One or two people, £17' },
  { value: 'medium', price: 23, fit: 'about eight kinds of veg', p: '.75', label: 'Medium', note: 'Three or four people, £23' },
  { value: 'large', price: 30, fit: 'about ten kinds of veg', p: '1', label: 'Large', note: 'Five or more, £30' }
];
const OFTEN = [
  { value: 'weekly', label: 'a box, every week', text: 'Every week' },
  { value: 'fortnightly', label: 'a box, every other week', text: 'Every other week' }
];
const EXTRAS = [
  { value: 'fruit', price: 6, text: 'Fruit bag, £6' },
  { value: 'eggs', price: 3.5, text: 'Six eggs, £3.50' },
  { value: 'bread', price: 4.2, text: 'Sourdough loaf, £4.20' }
];
const money = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' });

/** boxes: the box builder form with a live price */
export default function BoxBuilder() {
  const [size, setSize] = useState('medium');
  const [often, setOften] = useState('weekly');
  const [extras, setExtras] = useState<string[]>([]);

  const sizeItem = SIZES.find(s => s.value === size);
  const oftenItem = OFTEN.find(o => o.value === often);
  let total = sizeItem?.price ?? 0;
  EXTRAS.forEach(extra => { if (extras.includes(extra.value)) total += extra.price; });

  return (
    <form data-8b-placeholder="form" className="bo-slip m-surface" aria-label="Build your box" onSubmit={event => event.preventDefault()}>
      <fieldset className="bo-group">
        <legend className="m-text-4">Size</legend>
        {" "}
        <div className="bo-options" data-8b-items=":scope > .m-choice">
          {SIZES.map((item, i) => (
            <Fragment key={item.value}>
              {i > 0 ? " " : null}
              <label className="m-choice">
                <input type="radio" name="size" value={item.value} data-price={item.price} data-fit={item.fit} checked={size === item.value} onChange={() => setSize(item.value)} />
                <span className="m-phase bo-dot" aria-hidden="true">
                  <i style={{ '--p': item.p } as CSSProperties} />
                </span>
                <span className="m-text-6">{item.label}</span>
                <span className="m-text-4">{item.note}</span>
              </label>
            </Fragment>
          ))}
        </div>
      </fieldset>
      <fieldset className="bo-group">
        <legend className="m-text-4">How often</legend>
        {" "}
        <div className="bo-pills">
          {OFTEN.map((item, i) => (
            <Fragment key={item.value}>
              {i > 0 ? " " : null}
              <label className="m-choice-2">
                <input type="radio" name="often" value={item.value} data-label={item.label} checked={often === item.value} onChange={() => setOften(item.value)} />
                <span>{item.text}</span>
              </label>
            </Fragment>
          ))}
        </div>
      </fieldset>
      <fieldset className="bo-group">
        <legend className="m-text-4">Add to every box</legend>
        {" "}
        <div className="bo-pills" data-8b-items=":scope > .m-choice-2">
          {EXTRAS.map((item, i) => (
            <Fragment key={item.value}>
              {i > 0 ? " " : null}
              <label className="m-choice-2">
                <input type="checkbox" name="extra" value={item.value} data-price={item.price} checked={extras.includes(item.value)} onChange={event => setExtras(event.target.checked ? [...extras, item.value] : extras.filter(v => v !== item.value))} />
                <span>{item.text}</span>
              </label>
            </Fragment>
          ))}
        </div>
      </fieldset>
      <div className="bo-total">
        <p className="bo-sum" aria-live="polite">
          <span className="m-text-7 bo-price">{money.format(total)}</span>
          <span className="m-text-4"><span className="bo-when">{oftenItem?.label}</span>, <span className="bo-fit">{sizeItem?.fit}</span></span>
        </p>
        {" "}
        <a className="m-btn-2" href="#contact">
          <span className="m-btn-2__label">Check my postcode</span>
          <svg className="m-btn-2__star" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
            <g fill="currentColor">
              <rect x="-100" y="-19" width="200" height="38" />
              <rect x="-100" y="-19" width="200" height="38" transform="rotate(60)" />
              <rect x="-100" y="-19" width="200" height="38" transform="rotate(120)" />
            </g>
          </svg>
        </a>
      </div>
    </form>
  );
}
