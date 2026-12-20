import type { CSSProperties } from 'react';

/** faq: six questions in native details elements beside a help line note */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="l-wrap l-bento fq__grid">
        <div className="m-surface fq__head">
          <h2 className="m-text-2" data-8b-motion="rise">Questions</h2>
          <p className="m-text">Stuck at a bay? The help line answers day and night on <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>.</p>
        </div>
        <div className="fq__list" data-8b-items="">
          <details className="m-surface fq__item" data-8b-motion="dock" style={{ '--dock-translate-x-from': "0px", '--dock-translate-y-from': "56px" } as CSSProperties}>
            <summary className="m-text-3">Do I need an app or an account?<i aria-hidden="true" /></summary>
            <p className="m-text">No. Tap any contactless bank card, phone or watch on the reader. The app is there if you want receipts in one place and Plus prices.</p>
          </details>
          <details className="m-surface fq__item" data-8b-motion="dock" style={{ '--dock-translate-x-from': "0px", '--dock-translate-y-from': "56px" } as CSSProperties}>
            <summary className="m-text-3">Will my car work with your chargers?<i aria-hidden="true" /></summary>
            <p className="m-text">Every rapid bay has a tethered CCS cable, and two bays at each forecourt also carry CHAdeMO for older cars. Kerbside posts take your own Type 2 cable.</p>
          </details>
          <details className="m-surface fq__item" data-8b-motion="dock" style={{ '--dock-translate-x-from': "0px", '--dock-translate-y-from': "56px" } as CSSProperties}>
            <summary className="m-text-3">How long will a charge take?<i aria-hidden="true" /></summary>
            <p className="m-text">Most cars go from 10% to 80% in eighteen to thirty-five minutes at a 150 kW bay. Above 80% the car itself slows the charge down.</p>
          </details>
          <details className="m-surface fq__item" data-8b-motion="dock" style={{ '--dock-translate-x-from': "0px", '--dock-translate-y-from': "56px" } as CSSProperties}>
            <summary className="m-text-3">What if I stay after charging?<i aria-hidden="true" /></summary>
            <p className="m-text">Nothing for fifteen minutes. After that a 20p-a-minute idle fee applies until you unplug, so the bay is free for the next driver.</p>
          </details>
          <details className="m-surface fq__item" data-8b-motion="dock" style={{ '--dock-translate-x-from': "0px", '--dock-translate-y-from': "56px" } as CSSProperties}>
            <summary className="m-text-3">Is it safe to charge at night?<i aria-hidden="true" /></summary>
            <p className="m-text">Every forecourt hub is lit, covered by cameras and has a help button that reaches a person, not a menu, at any hour.</p>
          </details>
          <details className="m-surface fq__item" data-8b-motion="dock" style={{ '--dock-translate-x-from': "0px", '--dock-translate-y-from': "56px" } as CSSProperties}>
            <summary className="m-text-3">Can I book a bay?<i aria-hidden="true" /></summary>
            <p className="m-text">Kerbside and depot bays can be booked overnight in the app. Forecourt bays are first come, first served.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
