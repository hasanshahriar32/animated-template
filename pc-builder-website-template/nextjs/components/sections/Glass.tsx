/** glass: held screen where two words part to open a window onto a photo, then a copy block about cable craft with a four row list and a photo (animation: scene:glass-window) */
export default function Glass() {
  return (
    <section id="glass" data-8b-section="glass">
      <div className="gl-track">
        <div className="gl-stage" data-8b-box="glass-stage@section">
          <figure className="gl-window">
            <img src="https://images.unsplash.com/photo-1597049097286-c9e77151bf01?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d2F0ZXIlMjBjb29saW5nJTIwcGN8ZW58MXwwfHx8MTc5MTQ2MjQ5N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Custom water loop glowing red, blue and green behind a glass side panel" width="1600" height="900" loading="lazy" />
          </figure>
          <h2 className="gl-title m-text-3"><span className="gl-word" data-8b-box="glass-w1@section">Nothing</span> <span className="gl-word" data-8b-box="glass-w2@section">hidden.</span></h2>
        </div>
      </div>
      <div className="l-wrap">
        <div className="gl-copy">
          <div data-8b-motion="lift">
            <div className="m-head">
              <p className="m-head__label">Cable craft</p>
              <p className="m-head__meta">About six hours a rig</p>
            </div>
            <p className="m-text-5" style={{ marginTop: "26px" }}>The side panel is glass, so the inside has to be as tidy as the outside.</p>
            <p className="m-text">Every cable is measured in the case, cut to length, sleeved and combed by hand. Tubing is bent on the bench, not bought pre-shaped. If you never open the panel, it still runs cooler for it.</p>
          </div>
          <div>
            <ul className="gl-points m-text-7" data-8b-items="">
              <li>
                <span>Sleeving</span>
                <span>Paracord-weave, eleven colours</span>
              </li>
              <li>
                <span>Tubing</span>
                <span>Hand-bent acrylic or soft tubing</span>
              </li>
              <li>
                <span>Lighting</span>
                <span>One controller, off by default</span>
              </li>
              <li>
                <span>Airflow</span>
                <span>Checked with smoke before the panel goes on</span>
              </li>
            </ul>
            <div className="gl-detail" data-8b-motion="drift">
              <img src="https://images.unsplash.com/photo-1704871132518-94cadb901021?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c2xlZXZlZCUyMHBjJTIwY2FibGVzfGVufDF8MHx8fDE3OTE0NjI1MTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=640&amp;q=60" alt="Inside of a case with neatly routed cables and a lit cooler" width="1200" height="750" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
