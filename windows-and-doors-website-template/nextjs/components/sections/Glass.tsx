/** glass: four kinds of glass listed beside a held photo that is seen through ribbed, frosted and tinted layers in turn (animation: scene:glass) */
export default function Glass() {
  return (
    <section id="glass" data-8b-section="glass" aria-labelledby="glass-title">
      <div className="gl-grid">
        <div className="gl-text">
          <h2 className="m-text-3" id="glass-title">Four kinds of glass, one frame</h2>
          <p className="m-text gl-lede">The frame decides how an opening works; the glass decides what the room feels like. Any of our frames takes any of these.</p>
          <ol className="gl-list" data-8b-items="">
            <li className="gl-item">
              <p className="m-text-4">For halls and inner doors</p>
              <h3 className="m-text-6">Reeded</h3>
              <p className="m-text">Fine vertical ribs that keep the light and blur the shapes behind them. Doors between rooms, shower screens, street-facing halls.</p>
            </li>
            <li className="gl-item">
              <p className="m-text-4">For bathrooms</p>
              <h3 className="m-text-6">Obscured</h3>
              <p className="m-text">Satin-etched glass that turns a view into soft, even daylight. For bathrooms and side windows a metre from the neighbours.</p>
            </li>
            <li className="gl-item">
              <p className="m-text-4">For south-facing rooms</p>
              <h3 className="m-text-6">Solar control</h3>
              <p className="m-text">A coating that keeps a glass extension cool in July without dimming it in January.</p>
            </li>
            <li className="gl-item">
              <p className="m-text-4">For views</p>
              <h3 className="m-text-6">Low-iron</h3>
              <p className="m-text">Glass without the green edge of ordinary float glass, so white walls stay white and the garden stays the colour it is.</p>
            </li>
          </ol>
        </div>
        <figure className="gl-view">
          <div className="m-photo gl-frame">
            <img src="https://images.unsplash.com/photo-1721222203980-9bd247e68588?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Z2FyZGVuJTIwcm9vbSUyMGdsYXNzJTIwZG9vcnN8ZW58MXwwfHx8MTc5MTQ2NjUzMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=960&amp;q=60" alt="A long timber table under a tall gabled glass wall with trees outside" width="8256" height="5504" loading="lazy" />
            {" "}
            <span className="gl-layer" data-glass="reeded" aria-hidden="true" />
            {" "}
            <span className="gl-layer" data-glass="obscured" aria-hidden="true" />
            {" "}
            <span className="gl-layer" data-glass="solar" aria-hidden="true" />
          </div>
        </figure>
      </div>
    </section>
  );
}
