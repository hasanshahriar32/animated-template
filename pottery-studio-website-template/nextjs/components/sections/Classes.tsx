import type { CSSProperties } from 'react';

/** classes: a photo and four class rows with when, how long, price and a Book link */
export default function Classes() {
  return (
    <section id="classes" data-8b-section="classes" aria-labelledby="classes-title">
      <div className="cl-top cols">
        <div className="cl-head">
          <h2 className="cl-title m-text-2" id="classes-title" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">Classes for any pair of hands</h2>
          <p className="m-text-3" data-8b-motion="rise" style={{ '--rise-delay': "0.07s" } as CSSProperties} data-8b-enter="90%">Small groups of six, a wheel each, clay and firing included. Come alone or bring the friend who keeps saying they would love to try.</p>
        </div>
        <figure className="cl-photo">
          <img src="https://images.unsplash.com/photo-1621846323386-a60faf26f962?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cG90dGVyeSUyMGNsYXNzfGVufDF8MHx8fDE3OTE0MTQ0Nzl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=610&q=60" alt="A teacher guiding a child's hands on a turning pot" width="1600" height="1066" loading="lazy" />
        </figure>
      </div>
      <ul className="cl-list" data-8b-items=":scope > .cl-row">
        <li className="cl-row" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">
          <div className="cl-name">
            <h3 className="m-text-6">Taster evening</h3>
            <span className="m-mark" aria-hidden="true" data-8b-motion="turn">+</span>
          </div>
          <p className="cl-when">
            <span className="m-text">Thursdays 18:30</span>
            <span className="m-text-5">2.5 hours</span>
          </p>
          <p className="cl-desc m-text">Try the wheel with tea and biscuits. We trim, glaze and fire your two best pieces.</p>
          <div className="cl-buy">
            <span className="cl-price m-text-6">£48</span>
            <a className="m-link" href="#contact">
              <span className="m-link__plus" aria-hidden="true">+</span>
              <span className="m-link__label">Book</span>
            </a>
          </div>
        </li>
        <li className="cl-row" data-8b-motion="rise" style={{ '--rise-delay': "0.07s" } as CSSProperties} data-8b-enter="90%">
          <div className="cl-name">
            <h3 className="m-text-6">Six-week wheel course</h3>
            <span className="m-mark-2" aria-hidden="true" data-8b-motion="turn">+</span>
          </div>
          <p className="cl-when">
            <span className="m-text">Tuesdays or Saturdays</span>
            <span className="m-text-5">6 × 2.5 hours</span>
          </p>
          <p className="cl-desc m-text">From centring to trimming. You leave with a set of bowls and the skill to make more.</p>
          <div className="cl-buy">
            <span className="cl-price m-text-6">£285</span>
            <a className="m-link" href="#contact">
              <span className="m-link__plus" aria-hidden="true">+</span>
              <span className="m-link__label">Book</span>
            </a>
          </div>
        </li>
        <li className="cl-row" data-8b-motion="rise" style={{ '--rise-delay': "0.14s" } as CSSProperties} data-8b-enter="90%">
          <div className="cl-name">
            <h3 className="m-text-6">Handbuilding weekend</h3>
            <span className="m-mark" aria-hidden="true" data-8b-motion="turn">+</span>
          </div>
          <p className="cl-when">
            <span className="m-text">First weekend of the month</span>
            <span className="m-text-5">2 days</span>
          </p>
          <p className="cl-desc m-text">Pinch, coil and slab. No wheel needed, just patience and a rolling pin.</p>
          <div className="cl-buy">
            <span className="cl-price m-text-6">£165</span>
            <a className="m-link" href="#contact">
              <span className="m-link__plus" aria-hidden="true">+</span>
              <span className="m-link__label">Book</span>
            </a>
          </div>
        </li>
        <li className="cl-row" data-8b-motion="rise" style={{ '--rise-delay': "0.21s" } as CSSProperties} data-8b-enter="90%">
          <div className="cl-name">
            <h3 className="m-text-6">Private lesson</h3>
            <span className="m-mark-2" aria-hidden="true" data-8b-motion="turn">+</span>
          </div>
          <p className="cl-when">
            <span className="m-text">By appointment</span>
            <span className="m-text-5">2 hours</span>
          </p>
          <p className="cl-desc m-text">One potter, one wheel and every question you have been saving up.</p>
          <div className="cl-buy">
            <span className="cl-price m-text-6">£95</span>
            <a className="m-link" href="#contact">
              <span className="m-link__plus" aria-hidden="true">+</span>
              <span className="m-link__label">Book</span>
            </a>
          </div>
        </li>
      </ul>
    </section>
  );
}
