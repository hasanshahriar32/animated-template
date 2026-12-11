import type { CSSProperties } from 'react';

/** passes: three passes drawn as tickets with a stub, a price, a description and a button, and a first-class-free note */
export default function Passes() {
  return (
    <section id="passes" data-8b-section="passes" aria-labelledby="passes-title">
      <span className="ps__st ps__st--1" data-8b-motion="spin" data-turn="220" aria-hidden="true" style={{ '--spin-rotate-from': "-110deg", '--spin-rotate-to': "110deg" } as CSSProperties}>
        <svg className="m-sticker" aria-hidden="true" focusable="false">
          <use href="#st-tri" />
        </svg>
      </span>
      {" "}
      <span className="ps__st ps__st--2" data-8b-motion="spin" data-turn="-180" aria-hidden="true" style={{ '--spin-rotate-from': "90deg", '--spin-rotate-to': "-90deg" } as CSSProperties}>
        <svg className="m-sticker-5" aria-hidden="true" focusable="false">
          <use href="#st-zig" />
        </svg>
      </span>
      {" "}
      <div className="ps__head">
        <h2 className="m-text-2" id="passes-title" data-8b-motion="rise">
          <span>Pay your way</span>
        </h2>
        <p className="m-text-5">No joining fee, no contracts and nothing in small print. Your first class is on us, whichever pass you pick after it.</p>
      </div>
      <ol className="ps__list" data-8b-items=":scope > .ps__ticket" data-8b-motion="stamp">
        <li style={{ '--motion-stamp-rest': "-2deg" } as CSSProperties} className="ps__ticket m-surface">
          <div className="ps__stub">
            <p className="ps__price m-text-4">£12</p>
            <p className="m-text-3">per class</p>
          </div>
          <div className="ps__body">
            <h3 className="m-text-2">Drop-in</h3>
            <p className="m-text">One class, any class. Pay when you book or at the desk.</p>
            <a className="m-btn-2" href="#contact">
              <span className="m-btn__label">Book a class</span>
            </a>
          </div>
        </li>
        <li style={{ '--motion-stamp-rest': "1.5deg" } as CSSProperties} className="ps__ticket m-surface-2">
          <div className="ps__stub">
            <p className="ps__price m-text-4">£95</p>
            <p className="m-text-3">ten classes</p>
          </div>
          <div className="ps__body">
            <h3 className="m-text-2">Ten-pack</h3>
            <p className="m-text">Ten classes to use within four months. Share them with a friend if you like.</p>
            <a className="m-btn-2" href="#contact">
              <span className="m-btn__label">Get the ten-pack</span>
            </a>
          </div>
        </li>
        <li style={{ '--motion-stamp-rest': "-1deg" } as CSSProperties} className="ps__ticket m-surface-3">
          <div className="ps__stub">
            <p className="ps__price m-text-4">£59</p>
            <p className="m-text-3">a month</p>
          </div>
          <div className="ps__body">
            <h3 className="m-text-2">Unlimited</h3>
            <p className="m-text">Every class, every week, and Rewind Fridays at half price. Stop any month.</p>
            <a className="m-btn-2" href="#contact">
              <span className="m-btn__label">Go unlimited</span>
            </a>
          </div>
        </li>
      </ol>
      <div className="ps__note">
        <span className="m-badge">First class free</span>
        <p className="m-text">New here? Book any class and tell us at the desk. Students and over-65s get 20% off every pass.</p>
      </div>
    </section>
  );
}
