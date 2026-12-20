/** plans: three care plans with a three-hand or chronograph price switch, and a call strip */
export default function Plans() {
  return (
    <section id="plans" className="l-cut" data-8b-section="plans">
      <div className="l-wrap l-grid">
        <div className="plans__head">
          <h2 className="plans__title m-text-3" data-8b-motion="rise" data-8b-items=""><span>Care plans</span> <span className="m-tone">for one watch or forty.</span></h2>
          <p className="plans__lead m-text">A chronograph has twice the parts of a three-hand watch, so it costs more to service. Pick yours and the prices follow.</p>
        </div>
        <fieldset className="plans__switch m-text-6">
          <legend>Your watch</legend>
          {" "}
          <div className="plans__options">
            <input className="u-sr" type="radio" name="calibre" id="plans-three" defaultValue="three" defaultChecked />
            <label htmlFor="plans-three">Three-hand</label>
            {" "}
            <input className="u-sr" type="radio" name="calibre" id="plans-chrono" defaultValue="chrono" />
            <label htmlFor="plans-chrono">Chronograph</label>
          </div>
        </fieldset>
        <ul className="plans__cards" data-8b-items="">
          <li className="plans__card m-surface" data-8b-motion="rise" data-8b-items="">
            <h3 className="plans__name m-text-5">Single service</h3>
            <p className="plans__desc m-text">One watch, one full service, priced before we start.</p>
            <p className="plans__price m-text-5">
              <span data-calibre="three">£240</span>
              <span data-calibre="chrono">£340</span>
              <span className="plans__per m-text-6 m-tone">per service</span>
            </p>
            <ul className="plans__list m-text-6">
              <li>Full strip-down and clean</li>
              <li>72 hours of timing before return</li>
              <li>Old parts returned in a labelled bag</li>
              <li>Two-year guarantee</li>
            </ul>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Book a bench slot</span>
              <span className="m-btn-2__icon" aria-hidden="true">+</span>
            </a>
          </li>
          <li className="plans__card plans__card--pick m-surface" data-8b-motion="rise" data-8b-items="">
            <h3 className="plans__name m-text-5"><span>Collector’s care</span> <span className="m-badge"><span className="m-tone-2">Most chosen</span></span></h3>
            <p className="plans__desc m-text">For a drawer of watches that should all keep running.</p>
            <p className="plans__price m-text-5">
              <span data-calibre="three">£520</span>
              <span data-calibre="chrono">£680</span>
              <span className="plans__per m-text-6 m-tone">a year</span>
            </p>
            <ul className="plans__list m-text-6">
              <li>Up to six watches checked and timed each year</li>
              <li>One full service included</li>
              <li>Priority bench: started within a week</li>
              <li>Insured collection in Edinburgh</li>
            </ul>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Start a plan</span>
              <span className="m-btn__icon" aria-hidden="true">+</span>
            </a>
          </li>
          <li className="plans__card m-surface" data-8b-motion="rise" data-8b-items="">
            <h3 className="plans__name m-text-5">Heirloom restoration</h3>
            <p className="plans__desc m-text">For the watch that stopped with someone you miss.</p>
            <p className="plans__price m-text-5">
              <span>£450</span>
              <span className="plans__per m-text-6 m-tone">to start, then quoted</span>
            </p>
            <ul className="plans__list m-text-6">
              <li>Inspection and a written plan</li>
              <li>Period parts found or made</li>
              <li>Dial and case left original unless you ask</li>
              <li>Photographed at every stage</li>
            </ul>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Ask for a quote</span>
              <span className="m-btn-2__icon" aria-hidden="true">+</span>
            </a>
          </li>
        </ul>
        <div className="plans__talk m-surface">
          <figure className="plans__face" data-8b-motion="sweep">
            <img src="https://images.unsplash.com/photo-1772442125220-7704f9b78e66?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fHdvbWFuJTIwamV3ZWxlciUyMHdvcmtiZW5jaHxlbnwxfDF8fHwxNzkxNDcxMjA4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=120&q=60" alt="Ines Calder working at her bench under a lamp" width="1200" height="1600" loading="lazy" />
          </figure>
          <div className="plans__talk-text">
            <p className="m-text-5">Not sure which?</p>
            <p className="m-text">Send Ines three photos and the reference number from the caseback. She replies with an estimate within 48 hours.</p>
          </div>
          {" "}
          <a data-8b-placeholder="phone" className="m-btn" href="tel:+441310000000">
            <span className="m-btn__label">Call the bench</span>
            <span className="m-btn__icon" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
