/** service: five numbered steps of a job; a blue marker travels along the rule and the step it reaches turns yellow (animation: scene:service) */
export default function Service() {
  return (
    <section id="service" data-8b-section="service" aria-labelledby="service-title">
      <div className="sv__head">
        <h2 id="service-title" className="sv__title m-text-3"><span className="line">From a floor plan</span> <span className="line">to a finished wall</span></h2>
        <p className="m-text">Five steps, in the order we work. You can stop after any of them and take the plan with you.</p>
      </div>
      <div className="sv__rail" aria-hidden="true">
        <span className="sv__marker" />
      </div>
      <ol className="sv__steps" data-8b-items=":scope > li">
        <li className="sv__step">
          <span className="sv__num">1</span>
          <h3 className="m-text-6">Bring the measurements</h3>
          <p className="m-text">A sketch with wall lengths, windows and doors is enough. Or we measure for £40, refunded with your order.</p>
        </li>
        <li className="sv__step">
          <span className="sv__num">2</span>
          <h3 className="m-text-6">We draw the setting-out</h3>
          <p className="m-text">Where the first full tile sits, where the cuts fall and how many boxes it takes, on squared paper, in half an hour.</p>
        </li>
        <li className="sv__step">
          <span className="sv__num">3</span>
          <h3 className="m-text-6">Samples go home</h3>
          <p className="m-text">Up to five pieces, free. Look at them in your light, in the morning and in the evening.</p>
        </li>
        <li className="sv__step">
          <span className="sv__num">4</span>
          <h3 className="m-text-6">You order once</h3>
          <p className="m-text">Boxes by the square metre with a tenth spare for cuts. Unopened boxes come back within 60 days.</p>
        </li>
        <li className="sv__step">
          <span className="sv__num">5</span>
          <h3 className="m-text-6">We lay it</h3>
          <p className="m-text">Our fitters work from the same plan. Most bathrooms take four to six days, grout included.</p>
        </li>
      </ol>
    </section>
  );
}
