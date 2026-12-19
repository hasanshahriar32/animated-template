/** opening: two screens: a grid of wordmark tile, headline, intro, a yellow survey button and a tall facade photo, then a yellow screen with a statement, two paragraphs and a second photo (animation: scene:flood) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-first">
        <a className="op-brand m-surface" href="#opening" aria-label="Baylift Scaffolding, back to the top">
          <span className="op-wordmark">BAYLIFT</span>
          <span className="op-dot" aria-hidden="true" />
        </a>
        {" "}
        <div className="op-intro m-surface">
          <h1 className="m-text-2" id="opening-title"><span className="is-muted">Scaffolding that goes up</span> true, tied and tagged.</h1>
          <p className="m-text">Baylift designs, erects and inspects access scaffolding for builders, roofers, housing associations and homeowners across West Yorkshire — from a two-lift chimney job to a twelve-storey façade.</p>
        </div>
        {" "}
        <a className="op-cta m-btn-3" href="#contact" data-8b-box="op-cta@section">
          <span className="m-btn-3__label">Book a site survey</span>
          <span className="m-btn-3__icon" aria-hidden="true" data-loop="">
            <svg viewBox="0 0 20 20">
              <path d="M4 4l6 6-6 6M10 4l6 6-6 6" />
            </svg>
          </span>
        </a>
        {" "}
        <figure className="op-photo">
          <div className="op-photo__pan">
            <img srcSet="https://images.unsplash.com/photo-1580063708220-c2946a7b19b1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2NhZmZvbGRpbmclMjBidWlsZGluZyUyMGZhY2FkZXxlbnwxfDF8fHwxNzkxNDY1Mzk4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=60 600w, https://images.unsplash.com/photo-1580063708220-c2946a7b19b1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2NhZmZvbGRpbmclMjBidWlsZGluZyUyMGZhY2FkZXxlbnwxfDF8fHwxNzkxNDY1Mzk4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=790&q=60 790w" sizes="(max-width: 767px) 200px, 62vw" className="op-photo__img" data-loop="" src="https://images.unsplash.com/photo-1580063708220-c2946a7b19b1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2NhZmZvbGRpbmclMjBidWlsZGluZyUyMGZhY2FkZXxlbnwxfDF8fHwxNzkxNDY1Mzk4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=790&q=60" width="1600" height="2400" alt="A multi-storey building wrapped in a tied scaffold, bay after bay of tubes and red-edged boards up its whole face" fetchPriority="high" />
          </div>
        </figure>
      </div>
      <div className="op-second">
        <div className="op-flood" aria-hidden="true" data-8b-box="op-flood@section" />
        <div className="op-panel">
          <h2 className="op-statement m-text-4"><span className="is-muted">Twenty-two years of tube, fittings and system scaffold.</span> Every bay designed, tied to the building and inspected before a single trade climbs on.</h2>
          <div className="op-copy">
            <p className="m-text">We work to TG20 compliance sheets or to our own engineer's design, with carded crews and our own wagons out of the yard in Stourton.</p>
            <p className="m-text">One contact from the survey to the day we strike it.</p>
          </div>
          <figure className="op-work">
            <img src="https://images.unsplash.com/photo-1636362006544-22445420703f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c2NhZmZvbGRpbmd8ZW58MXwwfHx8MTc5MTQ2NTQwMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&q=60" width="1600" height="1068" alt="A scaffolder in a harness walking a boarded lift high on a building, orange tubes against a blue sky" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
