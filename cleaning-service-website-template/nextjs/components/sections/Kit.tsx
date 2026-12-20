/** kit: what the crew brings: a bottle photo beside six notes, one with five colour swatches */
export default function Kit() {
  return (
    <section id="kit" data-8b-section="kit">
      <div className="wrap">
        <div className="kit__head">
          <h2 className="m-text-3">What's in the caddy.</h2>
          <p className="m-text-4">We bring everything, so there is nothing to buy and nothing to store. Tell us if you'd rather we used your own.</p>
        </div>
        <div className="kit__body">
          <figure className="kit__photo">
            <img src="https://images.unsplash.com/photo-1650964336602-f60274c5a94d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZWNvJTIwY2xlYW5pbmclMjBwcm9kdWN0c3xlbnwxfDJ8fHwxNzkxNDQzOTkzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="Refillable aluminium bottles of cleaning spray beside folded cloths" width="900" height="1125" loading="lazy" />
          </figure>
          <ul className="kit__notes" data-8b-items="" data-8b-motion="rise">
            <li className="kit__note">
              <p>
                <span className="m-badge">Colour-coded cloths</span>
              </p>
              <div className="kit__swatches" aria-hidden="true" data-8b-motion="pop">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <p className="m-text">Orange never leaves the kitchen, blue never leaves the bathroom. Five colours for five rooms, washed hot after every visit.</p>
            </li>
            <li className="kit__note">
              <p>
                <span className="m-badge">Plant-based sprays</span>
              </p>
              <p className="m-text">All-purpose, glass and floor sprays made from plant surfactants, refilled from bulk drums at our depot in Southeast Portland.</p>
            </li>
            <li className="kit__note">
              <p>
                <span className="m-badge">HEPA vacuums</span>
              </p>
              <p className="m-text">Sealed filters keep the dust in the bag and out of the air, which matters if anyone at home has allergies or a cat.</p>
            </li>
            <li className="kit__note">
              <p>
                <span className="m-badge">Steam for grout</span>
              </p>
              <p className="m-text">Hot steam lifts what scrubbing can't reach and leaves no residue behind for the next shower to wash into the drain.</p>
            </li>
            <li className="kit__note">
              <p>
                <span className="m-badge">Fragrance-free on request</span>
              </p>
              <p className="m-text">Clean shouldn't have a smell. Ask once and every product we bring to your home will be unscented from then on.</p>
            </li>
            <li className="kit__note">
              <p>
                <span className="m-badge">Your products, if you prefer</span>
              </p>
              <p className="m-text">Got a favourite wood polish or a stone-safe cleaner? Leave it out and we will use it, and tell you when it's running low.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
