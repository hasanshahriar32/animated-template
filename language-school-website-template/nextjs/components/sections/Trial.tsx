/** trial: a panel with a heap of coloured shapes, a heading, a sentence and a Book a free class button (demo: sit in on a real class before you pay) (animation: scene:trial-pile) */
export default function Trial() {
  return (
    <section id="trial" data-8b-section="trial" aria-labelledby="trial-title">
      <div className="wrap">
        <div className="tr-panel">
          <div className="tr-pile" aria-hidden="true">
            <div className="tr-piece tr-piece--bowl">
              <span className="m-shape-2" />
            </div>
            <div className="tr-piece tr-piece--flower">
              <svg className="m-shape-3" viewBox="0 0 100 100">
                <use href="#shape-scallop" />
              </svg>
            </div>
            <div className="tr-piece tr-piece--ring">
              <span className="m-shape-6 tr-ring" />
            </div>
            <div className="tr-piece tr-piece--bars">
              <span className="m-shape tr-bars">
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className="tr-piece tr-piece--rect">
              <span className="tr-rect" />
            </div>
            <div className="tr-piece tr-piece--star">
              <span className="m-shape-5" />
            </div>
            <div className="tr-piece tr-piece--play">
              <span className="m-shape tr-play" />
            </div>
          </div>
          <div className="tr-copy">
            <h2 className="m-text-3" id="trial-title">Sit in on a real class before you pay a penny</h2>
            <p className="m-text">Pick a language and an evening. You join a group that is already running, say a few things, and decide afterwards.</p>
            {" "}
            <a data-8b-placeholder="email" className="m-btn" href="mailto:hello@saylo.example?subject=Free%20class">
              <span className="m-btn__label">Book a free class</span>
              <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
