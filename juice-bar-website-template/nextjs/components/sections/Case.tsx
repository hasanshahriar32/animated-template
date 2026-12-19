/** case: the weekly case on an ink ground: a crate of twelve bottles that fills while you read the two options (animation: scene:case) */
export default function Case() {
  return (
    <section id="case" className="x-wrap" data-8b-section="case">
      <div className="c-grid">
        <div className="c-stage">
          <h2 className="m-text-2" data-8b-motion="ink">The weekly case</h2>
          <div className="c-crate" role="img" aria-label="A crate of twelve bottles from above" data-8b-items="" data-8b-fixed="12">
            <span className="c-slot">
              <span className="c-dot">02</span>
            </span>
            {" "}
            <span className="c-slot">
              <span className="c-dot c-dot--b">05</span>
            </span>
            {" "}
            <span className="c-slot">
              <span className="c-dot c-dot--c">01</span>
            </span>
            {" "}
            <span className="c-slot">
              <span className="c-dot">07</span>
            </span>
            {" "}
            <span className="c-slot">
              <span className="c-dot c-dot--b">03</span>
            </span>
            {" "}
            <span className="c-slot">
              <span className="c-dot">06</span>
            </span>
            {" "}
            <span className="c-slot">
              <span className="c-dot c-dot--c">04</span>
            </span>
            {" "}
            <span className="c-slot">
              <span className="c-dot">02</span>
            </span>
            {" "}
            <span className="c-slot">
              <span className="c-dot c-dot--b">09</span>
            </span>
            {" "}
            <span className="c-slot">
              <span className="c-dot c-dot--c">05</span>
            </span>
            {" "}
            <span className="c-slot">
              <span className="c-dot">08</span>
            </span>
            {" "}
            <span className="c-slot">
              <span className="c-dot c-dot--b">01</span>
            </span>
          </div>
        </div>
        <div className="c-copy">
          <p className="m-text-6">Six or twelve bottles, chosen by you or by us, on your step on Monday and Thursday mornings anywhere in Edinburgh.</p>
          <div className="c-option">
            <h3 className="c-option__name m-text-2">Six bottles</h3>
            <p className="m-text">Two deliveries of three. Right for one person who drinks one most days and keeps Sunday for coffee.</p>
            <dl className="m-spec">
              <div className="m-spec__row">
                <dt className="m-text-3">A week</dt>
                <dd className="m-text-4">£30</dd>
              </div>
              <div className="m-spec__row">
                <dt className="m-text-3">Arrives</dt>
                <dd className="m-text-4">Mon and Thu by 9</dd>
              </div>
              <div className="m-spec__row">
                <dt className="m-text-3">Pause</dt>
                <dd className="m-text-4">Any week</dd>
              </div>
            </dl>
          </div>
          <div className="c-option">
            <h3 className="c-option__name m-text-2">Twelve bottles</h3>
            <p className="m-text">For a household or an office fridge. Pick by number, or let us fill it with whatever the growers sent that week.</p>
            <dl className="m-spec">
              <div className="m-spec__row">
                <dt className="m-text-3">A week</dt>
                <dd className="m-text-4">£56</dd>
              </div>
              <div className="m-spec__row">
                <dt className="m-text-3">Arrives</dt>
                <dd className="m-text-4">Mon and Thu by 9</dd>
              </div>
              <div className="m-spec__row">
                <dt className="m-text-3">Bottles back</dt>
                <dd className="m-text-4">Collected each delivery</dd>
              </div>
            </dl>
            <div className="c-actions">
              <a className="m-btn-3" href="#visit">
                <span className="m-btn-3__label">Start a case</span>
              </a>
              {" "}
              <a className="m-link-2" href="#questions">Delivery questions</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
