import type { CSSProperties } from 'react';

/** membership: four plans as a rising stair of cards: day pass, ten days, resident desk, studio, each with price, text, inclusions and a button (animation: scene:membership) */
export default function Membership() {
  return (
    <section id="membership" data-8b-section="membership" aria-labelledby="plans-title">
      <div className="plans__head">
        <h2 className="m-text-2" id="plans-title" data-8b-motion="lift">Come once, or move in</h2>
        <p className="plans__lead m-text-4" data-8b-motion="lift">Four ways in, each a step further from the kitchen table at home. Prices include VAT, coffee and the roof.</p>
      </div>
      <ol className="plans__stair" data-8b-items="" data-8b-fixed="4">
        <li className="plan m-surface" style={{ '--membership-n': "0" } as CSSProperties}>
          <h3 className="m-text-5">Day pass</h3>
          <p className="plan__price">
            <span className="plan__amount">£18</span>
            <span className="plan__per">a day</span>
          </p>
          <p className="m-text">Any open desk or a seat at the long table, from 7am to 11pm.</p>
          <ul className="plan__includes">
            <li>Coffee, tea and fruit</li>
            <li>A locker for the day</li>
          </ul>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Book a day</span>
          </a>
        </li>
        <li className="plan m-surface" style={{ '--membership-n': "1" } as CSSProperties}>
          <h3 className="m-text-5">Ten days</h3>
          <p className="plan__price">
            <span className="plan__amount">£150</span>
            <span className="plan__per">to use in three months</span>
          </p>
          <p className="m-text">For the weeks when you need people around and the weeks when you don’t.</p>
          <ul className="plan__includes">
            <li>Bring a guest once a month</li>
            <li>Member prices for events</li>
          </ul>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Buy ten days</span>
          </a>
        </li>
        <li className="plan m-surface" style={{ '--membership-n': "2" } as CSSProperties}>
          <h3 className="m-text-5">Resident desk</h3>
          <p className="plan__price">
            <span className="plan__amount">£260</span>
            <span className="plan__per">a month</span>
          </p>
          <p className="m-text">Your own desk by a first-floor window, and a key for every hour of the day.</p>
          <ul className="plan__includes">
            <li>Access at any hour</li>
            <li>A post address and a locker</li>
            <li>Four hours of meeting rooms</li>
          </ul>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Reserve a desk</span>
          </a>
        </li>
        <li className="plan m-surface-2" style={{ '--membership-n': "3" } as CSSProperties}>
          <h3 className="m-text-5">Studio</h3>
          <p className="plan__price">
            <span className="plan__amount">£780</span>
            <span className="plan__per">a month, from</span>
          </p>
          <p className="m-text">A furnished, lockable room for two to six people on the second floor.</p>
          <ul className="plan__includes">
            <li>Your own door and key</li>
            <li>Eight hours of meeting rooms</li>
            <li>Walls you can pin things to</li>
          </ul>
          {" "}
          <a className="m-btn-2" href="#visit">
            <span className="m-btn-2__label">Ask about studios</span>
          </a>
        </li>
      </ol>
    </section>
  );
}
