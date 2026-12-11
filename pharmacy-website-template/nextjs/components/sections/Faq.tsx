import type { CSSProperties } from 'react';

/** faq: seven questions as native details elements, each with a coloured tab naming its part of the pharmacy (animation: scene:faq) */
export default function Faq() {
  return (
    <section id="faq" className="l-folder" data-8b-section="faq" data-tab="5">
      <span className="l-folder__tab l-tab m-tab" aria-hidden="true">Visit</span>
      {" "}
      <div className="faq__head">
        <h2 className="m-text-2 faq__title">Asked at the counter</h2>
        <p className="m-text">The questions we hear most, each filed under the part of the pharmacy that answers it.</p>
      </div>
      <div className="faq__list" data-8b-items=":scope > .faq__item" data-8b-fixed="7">
        <div className="faq__item" style={{ '--l-tab-i': "1" } as CSSProperties}>
          <span className="faq__tab m-tab l-tab" aria-hidden="true" style={{ '--m-tab-ground': "var(--color-4)" } as CSSProperties}>Repeats</span>
          <details className="faq__q">
            <summary>
              <span className="m-text-3">Can you order my repeat from the surgery for me?</span>
              <span className="m-icon" aria-hidden="true">
                <svg className="m-icon__svg" viewBox="0 0 24 24">
                  <path d="M12 5v13M6 12l6 6 6-6" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__answer">Yes. Tell us once which surgery you use and what you take. We request each repeat seven days before you run out and text you when it is packed.</p>
          </details>
        </div>
        <div className="faq__item" style={{ '--l-tab-i': "1" } as CSSProperties}>
          <span className="faq__tab m-tab l-tab" aria-hidden="true" style={{ '--m-tab-ground': "var(--color-4)" } as CSSProperties}>Repeats</span>
          <details className="faq__q">
            <summary>
              <span className="m-text-3">What happens to my weekly pack if a dose changes?</span>
              <span className="m-icon" aria-hidden="true">
                <svg className="m-icon__svg" viewBox="0 0 24 24">
                  <path d="M12 5v13M6 12l6 6 6-6" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__answer">We repack it the same day your GP sends the change, and swap the old pack at your door or at the counter. You never have to pick tablets out yourself.</p>
          </details>
        </div>
        <div className="faq__item" style={{ '--l-tab-i': "2" } as CSSProperties}>
          <span className="faq__tab m-tab l-tab" aria-hidden="true" style={{ '--m-tab-ground': "var(--color-5)" } as CSSProperties}>Clinic</span>
          <details className="faq__q">
            <summary>
              <span className="m-text-3">Do I need an appointment for the walk-in room?</span>
              <span className="m-icon" aria-hidden="true">
                <svg className="m-icon__svg" viewBox="0 0 24 24">
                  <path d="M12 5v13M6 12l6 6 6-6" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__answer">No. Come in, tell the counter what is wrong, and the next free pharmacist sees you, usually within twenty minutes. Jabs are the only thing we book ahead.</p>
          </details>
        </div>
        <div className="faq__item" style={{ '--l-tab-i': "2" } as CSSProperties}>
          <span className="faq__tab m-tab l-tab" aria-hidden="true" style={{ '--m-tab-ground': "var(--color-5)" } as CSSProperties}>Clinic</span>
          <details className="faq__q">
            <summary>
              <span className="m-text-3">Is the flu jab free for me?</span>
              <span className="m-icon" aria-hidden="true">
                <svg className="m-icon__svg" viewBox="0 0 24 24">
                  <path d="M12 5v13M6 12l6 6 6-6" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__answer">It is free at 65 and over, in pregnancy, for carers and with most long-term conditions. Ring us with your situation and we will tell you before you come in.</p>
          </details>
        </div>
        <div className="faq__item" style={{ '--l-tab-i': "3" } as CSSProperties}>
          <span className="faq__tab m-tab l-tab" aria-hidden="true" style={{ '--m-tab-ground': "var(--color-6)" } as CSSProperties}>Shop</span>
          <details className="faq__q">
            <summary>
              <span className="m-text-3">Can you order something you don't stock?</span>
              <span className="m-icon" aria-hidden="true">
                <svg className="m-icon__svg" viewBox="0 0 24 24">
                  <path d="M12 5v13M6 12l6 6 6-6" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__answer">Usually by the next afternoon. Ask at the counter or by email, and we will tell you the price before we order.</p>
          </details>
        </div>
        <div className="faq__item" style={{ '--l-tab-i': "4" } as CSSProperties}>
          <span className="faq__tab m-tab l-tab" aria-hidden="true" style={{ '--m-tab-ground': "var(--color-7)" } as CSSProperties}>People</span>
          <details className="faq__q">
            <summary>
              <span className="m-text-3">Can I speak to a pharmacist in private?</span>
              <span className="m-icon" aria-hidden="true">
                <svg className="m-icon__svg" viewBox="0 0 24 24">
                  <path d="M12 5v13M6 12l6 6 6-6" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__answer">Always. Ask for the clinic room, or just say you would rather talk somewhere else. Nobody at the counter will ask you why.</p>
          </details>
        </div>
        <div className="faq__item" style={{ '--l-tab-i': "5" } as CSSProperties}>
          <span className="faq__tab m-tab l-tab" aria-hidden="true" style={{ '--m-tab-ground': "var(--color-1)" } as CSSProperties}>Visit</span>
          <details className="faq__q">
            <summary>
              <span className="m-text-3">Is there step-free access and somewhere to park?</span>
              <span className="m-icon" aria-hidden="true">
                <svg className="m-icon__svg" viewBox="0 0 24 24">
                  <path d="M12 5v13M6 12l6 6 6-6" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__answer">The door is level with the pavement and wide enough for any wheelchair. There are two twenty-minute bays behind the shop, reached from Hollis Avenue.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
