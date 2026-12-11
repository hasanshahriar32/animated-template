import type { CSSProperties } from 'react';

/** prices: three price cards, the middle one filled, each with a price, terms, a line and a button (demo: first class, ten classes, unlimited) (animation: scene:prices) */
export default function Prices() {
  return (
    <section id="prices" data-8b-section="prices" aria-labelledby="prices-title">
      <header className="pr-head">
        <h2 className="m-text-3" id="prices-title">Three ways to pay</h2>
        <p className="m-text">No joining fee and no contract to sign. Grip socks are lent free, and a one-to-one intro with any teacher costs £45.</p>
      </header>
      <ul className="pr-list" data-8b-items=":scope > li">
        <li className="pr-plan m-surface" style={{ '--prices-li-pr-plan-translate-from-2': "calc(.55 * min(240px, 30vh))", '--prices-li-pr-plan-translate-from': "-7.7vw" } as CSSProperties}>
          <h3 className="m-text-4">First class</h3>
          <p className="pr-price m-text-8">£15</p>
          <p className="pr-unit m-text-7">One Reformer class</p>
          <p className="m-text">A full fifty minutes in a normal class, with a few minutes before it for your teacher to ask about your body.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a first class</span>
          </a>
        </li>
        <li className="pr-plan m-surface-2" style={{ '--prices-li-pr-plan-translate-from-2': "calc(.15 * min(240px, 30vh))", '--prices-li-pr-plan-translate-from': "2.1vw" } as CSSProperties}>
          <h3 className="m-text-4">Ten classes</h3>
          <p className="pr-price m-text-8">£180</p>
          <p className="pr-unit m-text-7">£18 a class · four months to use them</p>
          <p className="m-text">Any class, any teacher, any time on the timetable. Most people come twice a week and finish a pass in five.</p>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Buy ten classes</span>
          </a>
        </li>
        <li className="pr-plan m-surface" style={{ '--prices-li-pr-plan-translate-from-2': "calc(1 * min(240px, 30vh))", '--prices-li-pr-plan-translate-from': "-14vw" } as CSSProperties}>
          <h3 className="m-text-4">Unlimited</h3>
          <p className="pr-price m-text-8">£165</p>
          <p className="pr-unit m-text-7">A month · a month's notice to stop</p>
          <p className="m-text">Every class on the timetable, plus a twenty-minute check-in with a teacher each month to plan what your body needs next.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Go unlimited</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
