/** street: black panel about pavement protection: heading, paragraph, four dark tiles and a wide walkway photo (animation: scene:walkway) */
export default function Street() {
  return (
    <section id="street" className="m-surface-3 is-dark" data-8b-section="street" aria-labelledby="street-title">
      <div className="st-head">
        <h2 className="m-text-3" id="street-title"><span className="is-muted">The pavement</span> stays open.</h2>
        <p className="m-text">Scaffolding beside a road or a shop front needs a licence from the council, light at night and a way for people to walk under it without a second thought. We apply for the licence, put up the protection and keep both in order until we strike.</p>
      </div>
      <ul className="st-items" data-8b-items="" data-8b-motion="lift">
        <li className="m-surface-4">
          <h3 className="m-text-5">Pavement licences</h3>
          <p className="m-text-7">Applied for, displayed on site and renewed before they lapse.</p>
        </li>
        <li className="m-surface-4">
          <h3 className="m-text-5">Lit and hoarded</h3>
          <p className="m-text-7">Lamps on every standard at the kerb, hoarding where the ground floor needs it.</p>
        </li>
        <li className="m-surface-4">
          <h3 className="m-text-5">Fans and gantries</h3>
          <p className="m-text-7">Debris fans overhead and walk-through gantries along the footway.</p>
        </li>
        <li className="m-surface-4">
          <h3 className="m-text-5">Printed wraps</h3>
          <p className="m-text-7">Sheeting printed with the scheme, the client or the shop still trading inside.</p>
        </li>
      </ul>
      <figure className="st-frame">
        <img src="https://images.unsplash.com/photo-1775393711072-485db50955e5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c2NhZmZvbGRpbmclMjBjaXR5JTIwc3RyZWV0fGVufDF8MHx8fDE3OTE0NjU0NjN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" width="1600" height="1067" alt="A pedestrian walking along a city pavement through a covered scaffold walkway, standards lining the kerb" loading="lazy" />
      </figure>
    </section>
  );
}
