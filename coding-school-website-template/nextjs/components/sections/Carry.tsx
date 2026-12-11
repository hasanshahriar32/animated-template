/** careers: six rows of old job to new job, each with what carried over (animation: scene:carry) */
export default function Carry() {
  return (
    <section id="carry" data-8b-section="careers" aria-labelledby="carry-title">
      <div className="wrap">
        <div className="carry__head">
          <div className="carry__title">
            <span className="m-glyph" aria-hidden="true" data-8b-motion="pixels" data-8b-enter="90%">
              <i />
              <i />
              <i />
              <i />
              <i />
            </span>
            {" "}
            <h2 id="carry-title" className="m-text-3">Your first career isn't dead code.</h2>
          </div>
          <p className="m-text-6 carry__lead">Every adult who joins brings years of tested habits. The course keeps them and points them somewhere new. Six of last year's graduates, before and after:</p>
        </div>
        <ol className="diff" data-8b-items=":scope > li">
          <li className="diff__row">
            <p className="diff__old m-text-6">
              <span className="diff__sign" aria-hidden="true" />
              <span className="visually-hidden">Was: </span>
              <span className="diff__role">Ward nurse, eleven years<span className="diff__strike" aria-hidden="true" /></span>
            </p>
            <p className="diff__new m-text-6">
              <span className="diff__sign" aria-hidden="true" />
              <span className="visually-hidden">Now: </span>
              <span className="diff__role">QA engineer, patient records software</span>
            </p>
            <p className="diff__kept m-text-5"><span className="m-text-4">Kept</span> checking twice before anything reaches a patient.</p>
          </li>
          <li className="diff__row">
            <p className="diff__old m-text-6">
              <span className="diff__sign" aria-hidden="true" />
              <span className="visually-hidden">Was: </span>
              <span className="diff__role">Secondary maths teacher<span className="diff__strike" aria-hidden="true" /></span>
            </p>
            <p className="diff__new m-text-6">
              <span className="diff__sign" aria-hidden="true" />
              <span className="visually-hidden">Now: </span>
              <span className="diff__role">Developer advocate at an API company</span>
            </p>
            <p className="diff__kept m-text-5"><span className="m-text-4">Kept</span> explaining one idea five different ways.</p>
          </li>
          <li className="diff__row">
            <p className="diff__old m-text-6">
              <span className="diff__sign" aria-hidden="true" />
              <span className="visually-hidden">Was: </span>
              <span className="diff__role">Pastry chef<span className="diff__strike" aria-hidden="true" /></span>
            </p>
            <p className="diff__new m-text-6">
              <span className="diff__sign" aria-hidden="true" />
              <span className="visually-hidden">Now: </span>
              <span className="diff__role">Front-end developer, booking systems</span>
            </p>
            <p className="diff__kept m-text-5"><span className="m-text-4">Kept</span> precision with a timer running.</p>
          </li>
          <li className="diff__row">
            <p className="diff__old m-text-6">
              <span className="diff__sign" aria-hidden="true" />
              <span className="visually-hidden">Was: </span>
              <span className="diff__role">Payroll accountant<span className="diff__strike" aria-hidden="true" /></span>
            </p>
            <p className="diff__new m-text-6">
              <span className="diff__sign" aria-hidden="true" />
              <span className="visually-hidden">Now: </span>
              <span className="diff__role">Data engineer for a housing association</span>
            </p>
            <p className="diff__kept m-text-5"><span className="m-text-4">Kept</span> never trusting a total nobody reconciled.</p>
          </li>
          <li className="diff__row">
            <p className="diff__old m-text-6">
              <span className="diff__sign" aria-hidden="true" />
              <span className="visually-hidden">Was: </span>
              <span className="diff__role">Lorry driver, eighteen years<span className="diff__strike" aria-hidden="true" /></span>
            </p>
            <p className="diff__new m-text-6">
              <span className="diff__sign" aria-hidden="true" />
              <span className="visually-hidden">Now: </span>
              <span className="diff__role">Back-end developer, route planning</span>
            </p>
            <p className="diff__kept m-text-5"><span className="m-text-4">Kept</span> knowing the road from the cab.</p>
          </li>
          <li className="diff__row">
            <p className="diff__old m-text-6">
              <span className="diff__sign" aria-hidden="true" />
              <span className="visually-hidden">Was: </span>
              <span className="diff__role">Session drummer<span className="diff__strike" aria-hidden="true" /></span>
            </p>
            <p className="diff__new m-text-6">
              <span className="diff__sign" aria-hidden="true" />
              <span className="visually-hidden">Now: </span>
              <span className="diff__role">Software tester for audio plug-ins</span>
            </p>
            <p className="diff__kept m-text-5"><span className="m-text-4">Kept</span> keeping time for everyone else.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
