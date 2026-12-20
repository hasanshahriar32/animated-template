/** statement: a framed statement with a heading, one sentence whose words fill with ink, a line for whom it is for and two buttons (animation: scene:statement) */
export default function Statement() {
  return (
    <section id="statement" data-8b-section="statement" aria-labelledby="statement-title">
      <div className="st__frame">
        <span className="st__mark st__mark--tl" aria-hidden="true" />
        {" "}
        <span className="st__mark st__mark--tc" aria-hidden="true" />
        {" "}
        <span className="st__mark st__mark--tr" aria-hidden="true" />
        {" "}
        <span className="st__mark st__mark--ml" aria-hidden="true" />
        {" "}
        <span className="st__mark st__mark--mr" aria-hidden="true" />
        {" "}
        <span className="st__mark st__mark--bl" aria-hidden="true" />
        {" "}
        <span className="st__mark st__mark--bc" aria-hidden="true" />
        {" "}
        <span className="st__mark st__mark--br" aria-hidden="true" />
        {" "}
        <div className="st__body">
          <h2 className="m-text-3" id="statement-title">The Coast Decides the Lesson</h2>
          <p className="m-text-6 st__text" data-8b-split="words">Wind, tide and the light over the marsh set each day's plan. We read them at seven every morning, then saddle the horses that suit the weather.</p>
          <p className="m-text-7 st__who">For riders, owners and visiting trainers</p>
          <div className="st__actions">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Plan a first ride</span>
              <span className="m-btn__disc" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                </svg>
              </span>
            </a>
            {" "}
            <a className="m-btn-2" href="#livery">
              <span className="m-btn-2__label">Livery</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
