/** method: four steps along a diagonal line with a travelling yellow spot, on a white ground (animation: scene:method) */
export default function Method() {
  return (
    <section id="method" data-8b-section="method" aria-labelledby="method-title">
      <div className="md-head">
        <h2 className="m-text-3" id="method-title" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">From spotted to signed</h2>
        <p className="m-text">Four steps, about two months, and nothing to pay at any point. You can stop after any step.</p>
      </div>
      <div className="md-track">
        <div className="md-rail" aria-hidden="true">
          <svg className="md-line" viewBox="0 0 100 100" preserveAspectRatio="none">
            <line x1="6" y1="0" x2="62" y2="100" vectorEffect="non-scaling-stroke" />
          </svg>
          {" "}
          <span className="md-spot" />
        </div>
        <ol className="md-steps" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="md-step">
            <span className="m-text-4 md-num">Step 1</span>
            <h3 className="m-text-3">Spotted</h3>
            <p className="m-text">A scout hands you a card, or you walk into the open call. That is the whole audition.</p>
          </li>
          <li className="md-step">
            <span className="m-text-4 md-num">Step 2</span>
            <h3 className="m-text-3">Test shoot</h3>
            <p className="m-text">A free half-day with our photographer: plain light, no make-up, two or three looks.</p>
          </li>
          <li className="md-step">
            <span className="m-text-4 md-num">Step 3</span>
            <h3 className="m-text-3">Development</h3>
            <p className="m-text">Six weeks of walking, posing and portfolio work at your pace, around school or a job.</p>
          </li>
          <li className="md-step">
            <span className="m-text-4 md-num">Step 4</span>
            <h3 className="m-text-3">First booking</h3>
            <p className="m-text">We send you to clients who book new faces, and a booker stays on set for your first job.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
