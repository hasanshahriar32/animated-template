/** rules: five house rules, each a crossed-out polite rule and the real rule under it (animation: scene:rules) */
export default function Rules() {
  return (
    <section id="rules" data-8b-section="rules">
      <div className="rl__head">
        <h2 className="m-text-2 rl__title" data-8b-motion="arrowLine">
          <span className="ln">House rules <svg className="ar ar--down" viewBox="0 0 32 42" aria-hidden="true"><path d="M16 1v38M2 25l14 14 14-14" /></svg></span>
          <span className="ln">(the real ones)</span>
        </h2>
        <p className="m-text-5 rl__lead">We printed the polite version once. Nobody read it. Here is what actually happens in the arch.</p>
      </div>
      <ol className="rl__list" data-8b-items=":scope > .rl__item">
        <li className="rl__item">
          <p className="m-text-2 rl__old">
            <del>No heckling</del>
            <svg className="rl__strike" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
              <path d="M6 24C120 14 300 10 594 16" strokeWidth="12" />
              <path d="M40 31c160-8 330-10 520-6" strokeWidth="5" />
            </svg>
          </p>
          <p className="m-text-4 rl__new">Heckle at your own risk</p>
          <p className="m-text rl__why">The comic has the microphone, the lights and ten years of comebacks. You have half a pint.</p>
        </li>
        <li className="rl__item">
          <p className="m-text-2 rl__old">
            <del>Phones on silent</del>
            <svg className="rl__strike" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
              <path d="M6 24C120 14 300 10 594 16" strokeWidth="12" />
              <path d="M40 31c160-8 330-10 520-6" strokeWidth="5" />
            </svg>
          </p>
          <p className="m-text-4 rl__new">Phones in the pouch</p>
          <p className="m-text rl__why">We lock them in a pouch at the door. The jokes stay in the room, and so do you.</p>
        </li>
        <li className="rl__item">
          <p className="m-text-2 rl__old">
            <del>Sit anywhere</del>
            <svg className="rl__strike" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
              <path d="M6 24C120 14 300 10 594 16" strokeWidth="12" />
              <path d="M40 31c160-8 330-10 520-6" strokeWidth="5" />
            </svg>
          </p>
          <p className="m-text-4 rl__new">The front row gets talked to</p>
          <p className="m-text rl__why">Seats are unallocated, so choose like an adult: the front row is part of the show.</p>
        </li>
        <li className="rl__item">
          <p className="m-text-2 rl__old">
            <del>Arrive on time</del>
            <svg className="rl__strike" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
              <path d="M6 24C120 14 300 10 594 16" strokeWidth="12" />
              <path d="M40 31c160-8 330-10 520-6" strokeWidth="5" />
            </svg>
          </p>
          <p className="m-text-4 rl__new">Latecomers become material</p>
          <p className="m-text rl__why">Walk in after the MC starts and the MC will want to know exactly where you’ve been.</p>
        </li>
        <li className="rl__item">
          <p className="m-text-2 rl__old">
            <del>Laugh if it’s funny</del>
            <svg className="rl__strike" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
              <path d="M6 24C120 14 300 10 594 16" strokeWidth="12" />
              <path d="M40 31c160-8 330-10 520-6" strokeWidth="5" />
            </svg>
          </p>
          <p className="m-text-4 rl__new">Laugh at the new ones too</p>
          <p className="m-text rl__why">New material is fragile. A kind laugh on a Wednesday builds the hour you’ll pay to see in May.</p>
        </li>
      </ol>
    </section>
  );
}
