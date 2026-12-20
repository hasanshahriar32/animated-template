/** method: five stages of a rider's progress beside a sticky photo with dashed rings that widen (animation: scene:method) */
export default function Method() {
  return (
    <section id="method" data-8b-section="method" aria-labelledby="method-title">
      <figure className="me__fig">
        <img className="me__photo" src="https://images.unsplash.com/photo-1683199841112-597b775b9c54?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHN0YWJsZXMlMjBob3JzZXN8ZW58MXwwfHx8MTc5MTU1MjgxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1200&amp;q=60" alt="Grey horses canter across a misty field" width="1600" height="1067" loading="lazy" />
        {" "}
        <svg className="me__rings" viewBox="0 0 400 600" aria-hidden="true" focusable="false">
          {" "}
          <ellipse className="me__ring" cx="200" cy="300" rx="38" ry="21" />
          {" "}
          <ellipse className="me__ring" cx="200" cy="300" rx="76" ry="41" />
          {" "}
          <ellipse className="me__ring" cx="200" cy="300" rx="114" ry="61" />
          {" "}
          <ellipse className="me__ring" cx="200" cy="300" rx="152" ry="81" />
          {" "}
          <ellipse className="me__ring" cx="200" cy="300" rx="190" ry="101" />
          {" "}
          <circle className="me__dot" cx="200" cy="199" r="8" />
          {" "}
        </svg>
        {" "}
        <figcaption className="m-text-5 me__cap">Fig. C — Five stages, one rider</figcaption>
      </figure>
      <div className="me__panel">
        <h2 className="m-text-3" id="method-title" data-8b-motion="rise">From First Sit to Open Sand</h2>
        <p className="m-text-4 me__lead" data-8b-motion="rise">Every Marram rider follows the same five stages. Nobody is hurried through them, and nobody rides the beach before the yard says they are ready.</p>
        <ol className="me__steps" data-8b-items="" data-8b-fixed="5">
          <li className="me__step">
            <span className="me__num">01</span>
            {" "}
            <div className="me__body">
              <h3 className="me__title">On the lunge</h3>
              <p className="m-text-7 me__text">A steady cob, a long line and an instructor in the middle. Balance first, reins later.</p>
            </div>
          </li>
          <li className="me__step">
            <span className="me__num">02</span>
            {" "}
            <div className="me__body">
              <h3 className="me__title">In the school</h3>
              <p className="m-text-7 me__text">Walk, trot and the first canter in the indoor school, in groups of four or fewer.</p>
            </div>
          </li>
          <li className="me__step">
            <span className="me__num">03</span>
            {" "}
            <div className="me__body">
              <h3 className="me__title">Flatwork</h3>
              <p className="m-text-7 me__text">Transitions, school figures and first lateral work in the outdoor arena.</p>
            </div>
          </li>
          <li className="me__step">
            <span className="me__num">04</span>
            {" "}
            <div className="me__body">
              <h3 className="me__title">Out on the tracks</h3>
              <p className="m-text-7 me__text">Escorted hacks through the dunes and along the marsh wall, two instructors to a ride.</p>
            </div>
          </li>
          <li className="me__step">
            <span className="me__num">05</span>
            {" "}
            <div className="me__body">
              <h3 className="me__title">The strand</h3>
              <p className="m-text-7 me__text">Canter and gallop on open sand at low tide, with guides riding out in front and behind.</p>
            </div>
          </li>
        </ol>
        {" "}
        <a className="m-btn-3 me__cta" href="#contact">
          <span className="m-btn-3__label">Book an assessment ride</span>
        </a>
      </div>
    </section>
  );
}
