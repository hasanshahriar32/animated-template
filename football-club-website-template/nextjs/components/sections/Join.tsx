/** join: four numbered steps from booking a session to the first match (animation: scene:join) */
export default function Join() {
  return (
    <section id="join" data-8b-section="join" aria-labelledby="join-title">
      <div className="join__head">
        <h2 className="m-text-2" id="join-title" data-8b-motion="shift"><span className="line">How to</span> <span className="line">join in</span></h2>
        <p className="m-text join__intro">From the first email to the first match usually takes about two weeks, and nothing in it costs a penny.</p>
      </div>
      <ol className="join__steps" data-8b-items=":scope > .join__step">
        <li className="join__step">
          <p className="join__num">1</p>
          <h3 className="m-text-3 join__title">Book a session</h3>
          <p className="m-text join__text">Pick your child’s age group and a day. No forms, no fee and no commitment.</p>
        </li>
        <li className="join__step">
          <p className="join__num">2</p>
          <h3 className="m-text-3 join__title">Come and play</h3>
          <p className="m-text join__text">Bring shin pads and a water bottle. We lend boots and bibs to anyone who needs them.</p>
        </li>
        <li className="join__step">
          <p className="join__num">3</p>
          <h3 className="m-text-3 join__title">Meet the squad</h3>
          <p className="m-text join__text">The coach introduces your child to the team and walks you through the season.</p>
        </li>
        <li className="join__step">
          <p className="join__num">4</p>
          <h3 className="m-text-3 join__title">First match</h3>
          <p className="m-text join__text">Kit is handed over in the clubhouse, then it’s straight out onto the pitch.</p>
        </li>
      </ol>
    </section>
  );
}
