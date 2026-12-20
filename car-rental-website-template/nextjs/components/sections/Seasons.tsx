/** seasons: winter and summer set-ups of the same car, side by side; a bright edge sweeps across to reveal summer over winter (animation: scene:seasons-turn) */
export default function Seasons() {
  return (
    <section id="seasons" data-8b-section="seasons" aria-labelledby="seasons-title">
      <div className="seasons__stage">
        <h2 className="m-text-4 seasons__title" id="seasons-title">The same car, set up for the month you arrive</h2>
        <div className="seasons__pair" data-8b-items="" data-8b-fixed="2" data-8b-box="seasons-m2@section">
          <article className="seasons__state seasons__state--winter">
            <figure className="seasons__photo">
              <img src="https://images.unsplash.com/photo-1766918102623-4694dfa94e25?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2FyJTIwZHJpdmluZyUyMG1vdW50YWluJTIwcGFzcyUyMHN3aXR6ZXJsYW5kfGVufDF8MHx8fDE3OTE0NjI3MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A silver estate car on a snow-covered mountain road" width="1600" height="1065" loading="lazy" />
            </figure>
            <div className="seasons__body">
              <h3 className="m-text-6">Winter set-up, October to April</h3>
              <ul className="seasons__items" data-8b-items="">
                <li className="m-text">Winter tyres, with chains in the boot</li>
                <li className="m-text">A ski box or rack, fitted the evening before</li>
                <li className="m-text">Seats and cabin warmed for handover</li>
                <li className="m-text">Screen wash good to minus twenty</li>
              </ul>
            </div>
          </article>
          <article className="seasons__state seasons__state--summer">
            <figure className="seasons__photo">
              <img src="https://images.unsplash.com/photo-1771164580569-8e66f6ae2a92?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YWxwaW5lJTIwbGFrZSUyMHJvYWQlMjBjYXJ8ZW58MXwwfHx8MTc5MTQ2Mjg5NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="Headlight trails along a lakeside road at dusk, pines against the sky" width="1600" height="1065" loading="lazy" />
            </figure>
            <div className="seasons__body">
              <h3 className="m-text-6">Summer set-up, May to September</h3>
              <ul className="seasons__items" data-8b-items="">
                <li className="m-text">Roof stowed or sunroof open, your choice</li>
                <li className="m-text">A cool box with water from the Valais</li>
                <li className="m-text">A rack for two bikes, on request</li>
                <li className="m-text">A parking card for the lake beaches</li>
              </ul>
            </div>
          </article>
          {" "}
          <span className="seasons__edge" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
