import type { CSSProperties } from 'react';

/** faq: five questions and answers (native details) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <header className="l-head l-wrap">
        <span className="m-rule" data-8b-motion="rule" data-8b-enter="90%" />
        {" "}
        <div className="l-head__row">
          <h2 className="m-text-3 l-head__title"><span className="m-mark" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%"><span className="m-mark__plus" /></span>Questions</h2>
          <p className="m-text-4 l-head__note" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">Anything else: ring the Station Arches stand, someone is in the workshop all day.</p>
        </div>
      </header>
      <div className="faq__list l-wrap" data-8b-items=":scope > details">
        <details className="faq__item" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">
          <summary>
            <span className="m-text-6">Do I need to be fit to ride one?</span>
            <span className="faq__sign" aria-hidden="true" />
          </summary>
          <p className="m-text">No. The motor helps as soon as you pedal, so you choose how much effort to put in. On the highest assist level most riders climb our steepest streets seated.</p>
        </details>
        <details className="faq__item" data-8b-motion="rise" style={{ '--rise-delay': "0.08s" } as CSSProperties} data-8b-enter="90%">
          <summary>
            <span className="m-text-6">How old do riders have to be?</span>
            <span className="faq__sign" aria-hidden="true" />
          </summary>
          <p className="m-text">Sixteen or over to ride on your own. Children from one to seven can ride on the Hauler's seats with a parent pedalling.</p>
        </details>
        <details className="faq__item" data-8b-motion="rise" style={{ '--rise-delay': "0.16s" } as CSSProperties} data-8b-enter="90%">
          <summary>
            <span className="m-text-6">What if the battery runs low?</span>
            <span className="faq__sign" aria-hidden="true" />
          </summary>
          <p className="m-text">The screen shows the range left. Ride to any stand and we swap the battery in a minute, free. A flat battery still leaves you a normal bike with light gears.</p>
        </details>
        <details className="faq__item" data-8b-motion="rise" style={{ '--rise-delay': "0.24s" } as CSSProperties} data-8b-enter="90%">
          <summary>
            <span className="m-text-6">Can I take a bike on the train?</span>
            <span className="faq__sign" aria-hidden="true" />
          </summary>
          <p className="m-text">The Pocket folds and travels as luggage on every train. The other bikes go on Northern services outside the rush hours, space permitting.</p>
        </details>
        <details className="faq__item" data-8b-motion="rise" style={{ '--rise-delay': "0.32s" } as CSSProperties} data-8b-enter="90%">
          <summary>
            <span className="m-text-6">Do you take a deposit?</span>
            <span className="faq__sign" aria-hidden="true" />
          </summary>
          <p className="m-text">We hold £200 on a card while the bike is out and release it when you return it. Nothing is taken unless there is damage beyond the £50 excess.</p>
        </details>
      </div>
    </section>
  );
}
