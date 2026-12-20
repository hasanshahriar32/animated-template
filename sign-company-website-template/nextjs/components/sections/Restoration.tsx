/** restoration: a ghost sign photo restored by scroll, labelled As found and As left, with three method points (animation: scene:restoration) */
export default function Restoration() {
  return (
    <section id="restoration" data-8b-section="restoration">
      <div className="rs-head">
        <h2 className="m-text-3" data-8b-motion="shade">Faded is not finished</h2>
        <p className="m-text-5">We record an old wall sign before anyone touches it, match each colour from what is left and repaint only what the weather has taken. Sometimes the right job is to leave a ghost alone and mend the wall around it.</p>
      </div>
      <figure className="rs-figure">
        <div className="rs-photo m-photo" data-8b-box="restoration-m2@section">
          <img src="https://images.unsplash.com/photo-1778843212682-a2a28888d823?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z2hvc3QlMjBzaWduJTIwYnJpY2slMjB3YWxsfGVufDF8MHx8fDE3OTE1NTY5ODV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1230&amp;q=60" alt="Faded white lettering of an old painted advertisement on a red brick wall with a handrail" width="1600" height="900" loading="lazy" />
          {" "}
          <span className="rs-veil" aria-hidden="true" />
          {" "}
          <span className="rs-edge" aria-hidden="true" data-8b-box="restoration-m1@section" />
        </div>
        <figcaption className="rs-labels m-text-4">
          <span>As found</span>
          <span>As left</span>
        </figcaption>
      </figure>
      <ul className="rs-facts" data-8b-items="">
        <li>
          <h3 className="m-text-5">Recorded first</h3>
          <p className="m-text">Measured drawings and photographs of every letter before cleaning starts.</p>
        </li>
        <li>
          <h3 className="m-text-5">Colours from the wall</h3>
          <p className="m-text">Paint samples taken from sheltered corners where the original survives.</p>
        </li>
        <li>
          <h3 className="m-text-5">Kind to old brick</h3>
          <p className="m-text">Breathable mineral paints that let the wall dry out the way it always has.</p>
        </li>
      </ul>
    </section>
  );
}
