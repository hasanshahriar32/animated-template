/** club: "The Pint Club": a paragraph with a tub photo and three plan cards (Solo, Duo, Freezer full) that spread from a stack (animation: scene:fan) */
export default function Club() {
  return (
    <section id="club" data-8b-section="club" className="club">
      <div className="club__sheet">
        <div className="club__head">
          <h2 className="m-text-2 club__title">The Pint Club</h2>
          <div className="club__intro">
            <p className="m-text">One delivery a month, picked by us from that week’s twelve. Collect it on your way home or we cycle it over in a cold bag. Skip a month whenever you like.</p>
            <div className="club__photo m-photo">
              <img src="https://images.unsplash.com/photo-1609915436944-3c8780d7dc78?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2hvY29sYXRlJTIwZ2VsYXRvfGVufDF8MXx8fDE3OTE0NDAwNjV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=60" alt="A tub of chocolate ice cream with a spoon resting in it" width="600" height="600" loading="lazy" />
            </div>
          </div>
        </div>
        <ul className="club__plans" data-8b-items=":scope > .plan" data-8b-fixed="3">
          <li className="plan m-surface">
            <h3 className="m-text-4 plan__name">Solo</h3>
            <p className="plan__price">£11 a month</p>
            <p className="m-text">One pint of whatever is best that week.</p>
            {" "}
            <a className="m-btn-2 plan__action" href="#visit">
              <span className="m-btn-2__label">Join solo</span>
            </a>
          </li>
          <li className="plan m-surface-3">
            <h3 className="m-text-4 plan__name">Duo</h3>
            <p className="plan__price">£20 a month</p>
            <p className="m-text">Two pints: one fruit, one cream, never the same twice.</p>
            {" "}
            <a className="m-btn-2 plan__action" href="#visit">
              <span className="m-btn-2__label">Join as a duo</span>
            </a>
          </li>
          <li className="plan m-surface">
            <h3 className="m-text-4 plan__name">Freezer full</h3>
            <p className="plan__price">£36 a month</p>
            <p className="m-text">Four pints and a jar of our hot fudge for the shelf.</p>
            {" "}
            <a className="m-btn-2 plan__action" href="#visit">
              <span className="m-btn-2__label">Fill my freezer</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
