import type { CSSProperties } from 'react';

/** faq: questions and answers as native details elements beside a sticky heading with a statement (demo: age, kit, helmets, arrival, rain, disabled drivers) (animation: scene:faq) */
export default function Faq() {
  return (
    <section id="faq" className="section fq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq__grid wrap">
        <div className="fq__head" data-8b-box="faq-head@section">
          <h2 className="m-text-2" id="faq-title">Before you race</h2>
          <p className="fq__intro m-text-5" data-8b-motion="fill" data-8b-split="words" data-8b-box="faq-intro@section">Closed shoes, long hair tied back, and twenty minutes early.</p>
        </div>
        <div className="fq__list" data-8b-items="">
          <details className="fq__item m-surface" data-8b-motion="launch" style={{ '--launch-delay': "0s" } as CSSProperties} data-8b-enter="92%">
            <summary className="m-text-3">How old do you have to be?</summary>
            <p className="m-text">Cadet karts from age 8 and 1.3 m tall; adult karts from age 14 and 1.5 m. Under-16s need a parent or guardian to sign them in.</p>
          </details>
          <details className="fq__item m-surface" data-8b-motion="launch" style={{ '--launch-delay': "0.08s" } as CSSProperties} data-8b-enter="92%">
            <summary className="m-text-3">What should I wear?</summary>
            <p className="m-text">Closed shoes and clothes you can move in. We provide the helmet, race suit, gloves and a fresh balaclava.</p>
          </details>
          <details className="fq__item m-surface" data-8b-motion="launch" style={{ '--launch-delay': "0.16s" } as CSSProperties} data-8b-enter="92%">
            <summary className="m-text-3">Can I bring my own helmet?</summary>
            <p className="m-text">Yes, if it carries a current ECE or Snell sticker. A marshal checks it at sign-in.</p>
          </details>
          <details className="fq__item m-surface" data-8b-motion="launch" style={{ '--launch-delay': "0s" } as CSSProperties} data-8b-enter="92%">
            <summary className="m-text-3">How early should I arrive?</summary>
            <p className="m-text">Twenty minutes before your slot for sign-in, kit and the briefing. Late arrivals move to the next free session.</p>
          </details>
          <details className="fq__item m-surface" data-8b-motion="launch" style={{ '--launch-delay': "0.08s" } as CSSProperties} data-8b-enter="92%">
            <summary className="m-text-3">What happens if it rains?</summary>
            <p className="m-text">The indoor half never gets wet, and the yard is floodlit and drained. We only stop for lightning or ice.</p>
          </details>
          <details className="fq__item m-surface" data-8b-motion="launch" style={{ '--launch-delay': "0.16s" } as CSSProperties} data-8b-enter="92%">
            <summary className="m-text-3">Can disabled drivers race?</summary>
            <p className="m-text">Yes. Two hand-control karts and a twin-seat kart are available on request; call us and we will set up the session.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
