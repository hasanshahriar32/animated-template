import type { CSSProperties } from 'react';

/** faq: questions and answers (native <details>) with the asterisk as the toggle, beside a heading and a phone line */
export default function Faq() {
  return (
    <section id="faq" className="l-clip" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq__grid">
        <div className="fq__side">
          <h2 className="fq__title m-text-2" id="faq-title" data-8b-motion="relay" data-8b-items=":scope > span">
            <span style={{ '--len': "6" } as CSSProperties}>Before</span>
            <span style={{ '--len': "7" } as CSSProperties}>you ask</span>
          </h2>
          <p className="m-text-6">Anything else, <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">call 0114 000 0000</a> and a person will answer.</p>
        </div>
        <div className="fq__list" data-8b-items=":scope > details">
          <details className="fq__item">
            <summary className="fq__q">
              <span className="fq__rule" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
              <span className="m-text-5">Do you charge for quotes?</span>
              <svg className="m-star" viewBox="-60 -60 120 120" aria-hidden="true">
                <path d="M-13 -22.52L-13 -44A13 13 0 0 1 13 -44L13 -22.52L31.61 -33.26A13 13 0 0 1 44.61 -10.74L26 0L44.61 10.74A13 13 0 0 1 31.61 33.26L13 22.52L13 44A13 13 0 0 1 -13 44L-13 22.52L-31.61 33.26A13 13 0 0 1 -44.61 10.74L-26 0L-44.61 -10.74A13 13 0 0 1 -31.61 -33.26Z" />
              </svg>
            </summary>
            <div className="fq__a">
              <p className="m-text">No. Surveys and written quotes are free anywhere inside the ring road and £45 beyond it, taken off the bill if you go ahead.</p>
            </div>
          </details>
          <details className="fq__item">
            <summary className="fq__q">
              <span className="fq__rule" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
              <span className="m-text-5">Is everyone Gas Safe registered?</span>
              <svg className="m-star" viewBox="-60 -60 120 120" aria-hidden="true">
                <path d="M-13 -22.52L-13 -44A13 13 0 0 1 13 -44L13 -22.52L31.61 -33.26A13 13 0 0 1 44.61 -10.74L26 0L44.61 10.74A13 13 0 0 1 31.61 33.26L13 22.52L13 44A13 13 0 0 1 -13 44L-13 22.52L-31.61 33.26A13 13 0 0 1 -44.61 10.74L-26 0L-44.61 -10.74A13 13 0 0 1 -31.61 -33.26Z" />
              </svg>
            </summary>
            <div className="fq__a">
              <p className="m-text">Every engineer who works on gas is, and their number is on the text we send the evening before. Ask to see the card at the door; they expect it.</p>
            </div>
          </details>
          <details className="fq__item">
            <summary className="fq__q">
              <span className="fq__rule" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
              <span className="m-text-5">How long does a new boiler take?</span>
              <svg className="m-star" viewBox="-60 -60 120 120" aria-hidden="true">
                <path d="M-13 -22.52L-13 -44A13 13 0 0 1 13 -44L13 -22.52L31.61 -33.26A13 13 0 0 1 44.61 -10.74L26 0L44.61 10.74A13 13 0 0 1 31.61 33.26L13 22.52L13 44A13 13 0 0 1 -13 44L-13 22.52L-31.61 33.26A13 13 0 0 1 -44.61 10.74L-26 0L-44.61 -10.74A13 13 0 0 1 -31.61 -33.26Z" />
              </svg>
            </summary>
            <div className="fq__a">
              <p className="m-text">A like-for-like combi swap is one day. Moving it or converting from a system boiler is two. You're never left without hot water overnight.</p>
            </div>
          </details>
          <details className="fq__item">
            <summary className="fq__q">
              <span className="fq__rule" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
              <span className="m-text-5">Do you work weekends?</span>
              <svg className="m-star" viewBox="-60 -60 120 120" aria-hidden="true">
                <path d="M-13 -22.52L-13 -44A13 13 0 0 1 13 -44L13 -22.52L31.61 -33.26A13 13 0 0 1 44.61 -10.74L26 0L44.61 10.74A13 13 0 0 1 31.61 33.26L13 22.52L13 44A13 13 0 0 1 -13 44L-13 22.52L-31.61 33.26A13 13 0 0 1 -44.61 10.74L-26 0L-44.61 -10.74A13 13 0 0 1 -31.61 -33.26Z" />
              </svg>
            </summary>
            <div className="fq__a">
              <p className="m-text">Saturdays for booked work, and the emergency line runs every hour of every day at the same rate.</p>
            </div>
          </details>
          <details className="fq__item">
            <summary className="fq__q">
              <span className="fq__rule" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
              <span className="m-text-5">Can you sort the heat pump grant?</span>
              <svg className="m-star" viewBox="-60 -60 120 120" aria-hidden="true">
                <path d="M-13 -22.52L-13 -44A13 13 0 0 1 13 -44L13 -22.52L31.61 -33.26A13 13 0 0 1 44.61 -10.74L26 0L44.61 10.74A13 13 0 0 1 31.61 33.26L13 22.52L13 44A13 13 0 0 1 -13 44L-13 22.52L-31.61 33.26A13 13 0 0 1 -44.61 10.74L-26 0L-44.61 -10.74A13 13 0 0 1 -31.61 -33.26Z" />
              </svg>
            </summary>
            <div className="fq__a">
              <p className="m-text">Yes. We're an accredited installer, so we check you qualify, apply for you and take the grant off the price before you pay.</p>
            </div>
          </details>
          <details className="fq__item">
            <summary className="fq__q">
              <span className="fq__rule" data-8b-motion="leader" aria-hidden="true" data-8b-enter="92%" />
              <span className="m-text-5">What guarantee do I get?</span>
              <svg className="m-star" viewBox="-60 -60 120 120" aria-hidden="true">
                <path d="M-13 -22.52L-13 -44A13 13 0 0 1 13 -44L13 -22.52L31.61 -33.26A13 13 0 0 1 44.61 -10.74L26 0L44.61 10.74A13 13 0 0 1 31.61 33.26L13 22.52L13 44A13 13 0 0 1 -13 44L-13 22.52L-31.61 33.26A13 13 0 0 1 -44.61 10.74L-26 0L-44.61 -10.74A13 13 0 0 1 -31.61 -33.26Z" />
              </svg>
            </summary>
            <div className="fq__a">
              <p className="m-text">Two years on our workmanship for everything, and up to ten on boilers through the manufacturer, registered in your name on the day.</p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
