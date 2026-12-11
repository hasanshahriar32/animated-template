/** prices: three price rows, each with a shape, a name, a line, a price and a button (demo: Group course £260, Private lessons £38 an hour, Club pass £45 a term) */
export default function Prices() {
  return (
    <section id="prices" data-8b-section="prices" aria-labelledby="prices-title">
      <div className="wrap">
        <div className="pr-head" data-8b-motion="rise" data-8b-enter="90%">
          <h2 className="m-text-3" id="prices-title">Three ways in</h2>
          <p className="m-text">Prices include materials. Pay per course or per hour, and switch between them whenever your weeks change.</p>
        </div>
        <ul className="pr-list" data-8b-items=":scope > .pr-row">
          <li className="pr-row" data-8b-motion="rise" data-8b-enter="90%">
            <span className="pr-cap" aria-hidden="true">
              <span className="m-shape-2" data-8b-motion="pop" data-8b-enter="92%" />
            </span>
            {" "}
            <div className="pr-what">
              <h3 className="m-text-6">Group course</h3>
              <p className="m-text-7">Ten weeks, two evenings a week, six people, all materials.</p>
            </div>
            <p className="pr-price">
              <span className="m-text-3 pr-amount">£260</span>
              <span className="m-text-7">a course</span>
            </p>
            {" "}
            <a data-8b-placeholder="email" className="m-btn-2" href="mailto:hello@saylo.example?subject=Group%20course">Book a place</a>
          </li>
          <li className="pr-row" data-8b-motion="rise" data-8b-enter="90%">
            <span className="pr-cap" aria-hidden="true">
              <span className="pr-pop" data-8b-motion="pop" data-8b-enter="92%">
                <svg className="m-shape-3" viewBox="0 0 100 100">
                  <use href="#shape-scallop" />
                </svg>
              </span>
            </span>
            {" "}
            <div className="pr-what">
              <h3 className="m-text-6">Private lessons</h3>
              <p className="m-text-7">One to one, at the hours you choose, in the school or online.</p>
            </div>
            <p className="pr-price">
              <span className="m-text-3 pr-amount">£38</span>
              <span className="m-text-7">an hour</span>
            </p>
            {" "}
            <a data-8b-placeholder="email" className="m-btn" href="mailto:hello@saylo.example?subject=Private%20lessons">
              <span className="m-btn__label">Book a lesson</span>
              <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>
          </li>
          <li className="pr-row" data-8b-motion="rise" data-8b-enter="90%">
            <span className="pr-cap" aria-hidden="true">
              <span className="m-shape-4" data-8b-motion="pop" data-8b-enter="92%" />
            </span>
            {" "}
            <div className="pr-what">
              <h3 className="m-text-6">Club pass</h3>
              <p className="m-text-7">Every Friday club and Saturday walk for a term, in any language.</p>
            </div>
            <p className="pr-price">
              <span className="m-text-3 pr-amount">£45</span>
              <span className="m-text-7">a term</span>
            </p>
            {" "}
            <a data-8b-placeholder="email" className="m-btn-2" href="mailto:hello@saylo.example?subject=Club%20pass">Get a pass</a>
          </li>
        </ul>
      </div>
    </section>
  );
}
