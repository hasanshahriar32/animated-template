/** club: a membership card that turns over: front with price, back with five perks (demo: £39 a month) (animation: scene:club) */
export default function Club() {
  return (
    <section className="club" id="club" data-8b-section="club">
      <div className="club__stage">
        <span className="club__orb" aria-hidden="true" />
        {" "}
        <div className="wrap club__head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">The three-week club</h2>
          <p className="m-text-4">Your next set booked before you leave, every time, for one monthly price.</p>
        </div>
        <div className="wrap club__cards">
          <article className="club__card club__card--front m-surface">
            <div className="club__brand">
              <span className="m-text-5">Glaze club</span>
              <span className="m-text-3">Card one of two</span>
            </div>
            <p className="club__price">
              <span className="m-text-2">£39</span>
              <span className="m-text-3">a month</span>
            </p>
            <p className="m-text">A refill or a new colour every twenty-one days, at a table held in your name.</p>
          </article>
          <article className="club__card club__card--back m-surface">
            <div className="club__brand">
              <h3 className="m-text-5">What it includes</h3>
              <span className="m-text-3">Card two of two</span>
            </div>
            <ul className="club__perks" data-8b-items=":scope > li">
              <li className="m-text">A refill or new colour every three weeks</li>
              <li className="m-text">First pick of the Saturday tables</li>
              <li className="m-text">Your glass file kept here and cleaned each visit</li>
              <li className="m-text">10% off hand-painting and pedicures</li>
              <li className="m-text">Pause any month, leave any time</li>
            </ul>
          </article>
        </div>
        <div className="wrap club__cta">
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Join at your visit</span>
          </a>
        </div>
      </div>
    </section>
  );
}
