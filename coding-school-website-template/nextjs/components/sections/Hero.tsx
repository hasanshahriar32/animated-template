/** opening: one screen: a panel of colour planes with a photo, the h1, a paragraph, a taster button and a row of employers (animation: scene:hero) */
export default function Hero() {
  return (
    <section id="hero" data-8b-section="opening" aria-labelledby="hero-title" data-loop="">
      <div className="hero__stage">
        <div className="hero__panel">
          <div className="hero__frame planes">
            <div className="plane plane--ice">
              <div className="plane__fill" />
            </div>
            <div className="plane plane--orange">
              <div className="plane__fill" />
            </div>
            <div className="plane plane--plum">
              <div className="plane__fill" />
            </div>
            <div className="plane plane--deep">
              <div className="plane__fill" />
            </div>
            <figure className="plane plane--photo">
              <img fetchPriority="high" src="https://images.unsplash.com/photo-1708195886023-3ecb00ac7a49?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bWF0dXJlJTIwd29tYW4lMjBsZWFybmluZyUyMGNvZGluZyUyMGxhcHRvcHxlbnwxfDF8fHwxNzkxNTcxMDMyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=330&q=60" width="2048" height="3072" alt="A woman in a green headscarf works through an exercise on her laptop at a table" />
            </figure>
            <div className="plane plane--chip">
              <div className="plane__fill" />
            </div>
            {" "}
            <a className="plane hero__tour" href="#course">See the<br />course</a>
            {" "}
            <div className="hero__say">
              <h1 id="hero-title" className="m-text-3">Keep what works. Rewrite the rest.</h1>
              <p className="m-text hero__say-text">You don't start from zero. Eleven years on a ward, a decade of lesson plans, a career of reconciled accounts: that is tested code. We help you restructure it around a new language.</p>
              {" "}
              <a className="m-btn-2 hero__cta" href="#taster">
                <span className="m-btn-2__label">Book a free taster</span>
              </a>
            </div>
            <div className="hero__ship">
              <p className="m-text-4 hero__ship-label">Our graduates now ship at</p>
              <ul data-8b-items=":scope > li">
                <li className="ship"><span className="ship__mark ship__mark--square" aria-hidden="true" />Halyard</li>
                <li className="ship ship--light"><span className="ship__mark ship__mark--bars" aria-hidden="true" />Tollgate Health</li>
                <li className="ship"><span className="ship__mark ship__mark--wedge" aria-hidden="true" />Brindle</li>
                <li className="ship ship--light"><span className="ship__mark ship__mark--half" aria-hidden="true" />quaywise</li>
                <li className="ship"><span className="ship__mark ship__mark--step" aria-hidden="true" />Fernmoor Data</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
