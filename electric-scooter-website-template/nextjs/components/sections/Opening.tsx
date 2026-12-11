/** opening: short opening on a black panel with a notch cut from the top: the heading "Nothing to hear but the tyres.", three fact cards, an intro and two buttons (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="op-title">
      <div className="op-second">
        <div className="op-field" aria-hidden="true" />
        <h1 className="m-text-3 op-second__title" id="op-title">Nothing to hear but the tyres.</h1>
        <article className="op-fact op-fact--1 m-surface">
          <h2 className="m-text-5">Hub motor</h2>
          <p className="m-text-6">Inside the rear wheel. No chain, no clutch, no oil on your trousers.</p>
        </article>
        <div className="op-fact op-fact--3">
          <p className="m-text-5">Brakes that charge</p>
          <p className="m-text-6">Every stop at a light puts a little back in the battery.</p>
        </div>
        <article className="op-fact op-fact--2 m-surface">
          <h2 className="m-text-5">A battery you carry</h2>
          <p className="m-text-6">Nine kilos with a handle. Lift it out and charge it from any socket.</p>
        </article>
        <div className="op-second__aside">
          <p className="m-text">A Hush moves you across town at 45&nbsp;km/h with no engine note at all: the motor sits in the wheel, the battery sits under the seat and the only sound left is the road.</p>
          <div className="op-second__cta">
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Book a test ride</span>
              <span className="m-btn-2__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
            <a className="m-btn-2" href="#battery">
              <span className="m-btn-2__label">How the battery works</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
