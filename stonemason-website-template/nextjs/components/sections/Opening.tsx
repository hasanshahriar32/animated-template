/** opening: first screen: h1, intro, two actions, three facts with icons, and a photo of a squared stone slab (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-two">
        <div className="op-two__text">
          <h1 className="op-two__title m-text-2" id="opening-title">Stone is cut once. We take our time over the cut.</h1>
          <p className="op-two__lead m-text-5">Seven masons at one banker in Corsham, cutting Bath stone, Portland and York for old buildings and new ones. Every stone that leaves the yard carries the mark of the hand that dressed it.</p>
          <div className="op-two__actions">
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Book a site visit</span>
            </a>
            {" "}
            <a className="m-link" href="#work">
              <span className="m-link__label">See recent work</span>
            </a>
          </div>
          <ul className="op-two__facts m-text-4" data-8b-items=":scope > li">
            <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 40L24 8L40 40" /></svg>Listed buildings, churches and garden walls</li>
            <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40M24 8V40" /></svg>Bath stone from the mines under our feet</li>
            <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M10 12H38M10 24H38M10 36H38" /></svg>Lime mortar on every repair we make</li>
          </ul>
        </div>
        <figure className="op-slab">
          <img fetchPriority="high" src="https://images.unsplash.com/photo-1631631648773-fbfe9872ca70?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c3RvbmUlMjBibG9jayUyMGlzb2xhdGVkfGVufDF8MHx8fDE3OTE0MDg1MjJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=540&q=60" width="1600" height="1202" alt="A squared slab of buff limestone with a tooled face" />
        </figure>
      </div>
    </section>
  );
}
