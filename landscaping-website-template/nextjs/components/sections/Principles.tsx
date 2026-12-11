/** principles: four rule bands (Compost, Rainwater, Habitat, Local), each a panel with a heading, a paragraph and a corner tab (animation: scene:principles) */
export default function Principles() {
  return (
    <section id="principles" data-8b-section="principles" aria-labelledby="principles-title">
      <div className="l-head">
        <h2 className="m-text-3" id="principles-title" data-8b-motion="rise" data-8b-split="lines">Soil first. Everything else follows.</h2>
        <p className="m-text-5">Four rules every loam garden is built on, whether it is a courtyard behind a terrace or three acres on the edge of the Downs.</p>
      </div>
      <ol className="pr__bands" data-8b-items=":scope > .pr__band" data-8b-fixed="4">
        <li className="pr__band">
          <div className="pr__inner m-plot__ground">
            <div className="pr__panel m-plot m-surface">
              <h3 className="m-text-2 pr__title">Feed the soil, not the plant.</h3>
              <p className="m-text pr__text">We mulch with compost made from our own green waste, never peat, and leave out chemical feeds. Living soil holds water, stores carbon and does the feeding for you.</p>
            </div>
            {" "}
            <span className="pr__tab m-plot__tab m-plot__tab--tl m-text-4">Compost</span>
          </div>
        </li>
        <li className="pr__band">
          <div className="pr__inner m-plot__ground">
            <div className="pr__panel m-plot m-surface-2">
              <h3 className="m-text-2 pr__title">Keep every drop that falls.</h3>
              <p className="m-text pr__text">Rain gardens, gravel instead of tarmac and a water butt on every downpipe. A loam garden sends almost nothing into the drain and needs little watering by its second summer.</p>
            </div>
            {" "}
            <span className="pr__tab m-plot__tab m-plot__tab--tl m-text-4">Rainwater</span>
          </div>
        </li>
        <li className="pr__band">
          <div className="pr__inner m-plot__ground">
            <div className="pr__panel m-plot m-surface-3">
              <h3 className="m-text-2 pr__title">Plant for the whole food web.</h3>
              <p className="m-text pr__text">Native hedges, borders that flower from March to November and seedheads left standing through winter: food and shelter in every month of the year.</p>
            </div>
            {" "}
            <span className="pr__tab m-plot__tab m-plot__tab--tl m-text-4">Habitat</span>
          </div>
        </li>
        <li className="pr__band">
          <div className="pr__inner m-plot__ground">
            <div className="pr__panel m-plot m-surface-4">
              <h3 className="m-text-2 pr__title">Build from close by.</h3>
              <p className="m-text pr__text">Sussex flint, local oak and reclaimed brick from within thirty miles. No plastic edging, no imported stone, nothing that will not age well.</p>
            </div>
            {" "}
            <span className="pr__tab m-plot__tab m-plot__tab--tl m-text-4">Local</span>
          </div>
        </li>
      </ol>
    </section>
  );
}
