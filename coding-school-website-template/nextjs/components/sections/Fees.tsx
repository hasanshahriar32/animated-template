import type { CSSProperties } from 'react';

/** pricing: three fee plans dealt out from one stack (animation: scene:fees) */
export default function Fees() {
  return (
    <section id="fees" data-8b-section="pricing" aria-labelledby="fees-title">
      <div className="wrap">
        <div className="fees__head">
          <h2 id="fees-title" className="m-text-3">One fee. Three ways to carry it.</h2>
          <p className="m-text-6">The whole course is £7,200, with a loan laptop, every Saturday lunch and a year of careers support after demo night. The next cohort starts on Tuesday 12 January 2027.</p>
        </div>
        <div className="plans" data-8b-items=":scope > .plan" data-8b-fixed="3">
          <article className="m-surface plan plan--1" style={{ '--fees-article-m-surface-rotate-from': "-5deg" } as CSSProperties}>
            <div className="plan__top">
              <h3 className="m-text-7">Pay upfront</h3>
              <p className="plan__price">
                <span className="m-text-7">£6,480</span>
                <span className="m-text-4">once</span>
              </p>
            </div>
            <div className="plan__body">
              <p className="m-text-5">Save £720 by paying before the first class. Refunded in full if you leave in the first two weeks.</p>
              {" "}
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Apply</span>
              </a>
            </div>
          </article>
          <article className="m-surface plan plan--2" style={{ '--fees-article-m-surface-rotate-from': "3deg" } as CSSProperties}>
            <div className="plan__top">
              <h3 className="m-text-7">Pay monthly</h3>
              <p className="plan__price">
                <span className="m-text-7">£300</span>
                <span className="m-text-4">a month for 24 months</span>
              </p>
            </div>
            <div className="plan__body">
              <p className="m-text-5">Interest-free, starting the month the course does. You can pause payments once if life gets in the way.</p>
              {" "}
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Apply</span>
              </a>
            </div>
          </article>
          <article className="m-surface plan plan--3" style={{ '--fees-article-m-surface-rotate-from': "7deg" } as CSSProperties}>
            <div className="plan__top">
              <h3 className="m-text-7">Funded place</h3>
              <p className="plan__price">
                <span className="m-text-7">£0</span>
                <span className="m-text-4">for eligible adults</span>
              </p>
            </div>
            <div className="plan__body">
              <p className="m-text-5">Through regional skills funding or paid by your employer. We check your eligibility with you on a twenty-minute call.</p>
              {" "}
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Check eligibility</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
