/** opening: two screens: a two-line headline with a small pill, a product label panel, a framed cellar photo, then the dark cellar with three facts (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="opening__first">
        <div className="opening__grid" aria-hidden="true">
          <span />
          <span />
        </div>
        <div className="opening__flood" aria-hidden="true" />
        <div className="opening__ghost" aria-hidden="true">
          <span className="opening__ghost-in" data-word="Rind" data-loop="" />
        </div>
        <div className="opening__text">
          <div className="opening__head">
            <h1 className="m-text-2 opening__title" id="opening-title">
              <span className="opening__line">
                <span className="opening__line-in">Ripened<span className="opening__pill" aria-hidden="true" /></span>
              </span>
              {" "}
              <span className="opening__line">
                <span className="opening__line-in">down here</span>
              </span>
            </h1>
            <div className="opening__actions">
              <a className="m-btn" href="#visit">
                <span className="m-btn__label">Visit the shop</span>
              </a>
            </div>
          </div>
          <div className="opening__aside">
            <p className="m-text-5">Farmhouse cheese from seven makers in Yorkshire, Somerset and the Jura, finished in the cellar under our shop and cut to order at the counter on Example Street.</p>
            {" "}
            <a className="m-link" href="#counter">
              <span className="m-link__label">This week’s wheels</span>
              <span className="m-link__icon" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="opening__product">
          <div className="opening__product-in">
            <div className="m-label">
              <span className="m-label__meta">Cow · raw milk</span>
              <span className="m-label__meta">22 months</span>
              {" "}
              <span className="m-label__name">Fossdyke Cloth Cheddar</span>
              <span className="m-label__price">£38.40 / kg</span>
            </div>
            <figure className="opening__product-photo">
              <img src="https://images.unsplash.com/photo-1788601988339-3741cdab6fe9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y2hlZXNlJTIwc2hvcCUyMGNvdW50ZXJ8ZW58MXwwfHx8MTc5MTQxMTgxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" alt="Three large wheels of hard cheese cut into wedges on the counter" width="3867" height="2415" />
            </figure>
          </div>
        </div>
        <div className="opening__cellar">
          <div className="opening__cellar-in">
            <img fetchPriority="high" srcSet="https://images.unsplash.com/photo-1786284999895-e77d099fb1ec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2hlZXNlJTIwYWdpbmclMjBjZWxsYXJ8ZW58MXwxfHx8MTc5MTQxMTgwOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=760&amp;q=60 760w, https://images.unsplash.com/photo-1786284999895-e77d099fb1ec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2hlZXNlJTIwYWdpbmclMjBjZWxsYXJ8ZW58MXwxfHx8MTc5MTQxMTgwOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=990&amp;q=60 990w" sizes="(max-width: 767px) 253px, 77vw" src="https://images.unsplash.com/photo-1786284999895-e77d099fb1ec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2hlZXNlJTIwYWdpbmclMjBjZWxsYXJ8ZW58MXwxfHx8MTc5MTQxMTgwOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=990&amp;q=60" alt="Blocks of cheese resting on wooden shelves in a dark stone cellar" width="3888" height="5184" data-loop="" />
          </div>
          {" "}
          <span className="m-text-6 opening__word" aria-hidden="true">Cave</span>
        </div>
      </div>
      <div className="opening__second">
        <div className="opening__copy">
          <h2 className="m-text-3">Eleven degrees and a lot of patience</h2>
          <p className="m-text-8">Young wheels come straight from the farms and go downstairs. We wash the rinds, brush them, turn every wheel by hand and taste each one with an iron until it is ready: three weeks for a goat’s log, two years for a cloth-bound Cheddar.</p>
          <dl className="opening__facts m-text">
            <dt className="m-text-4">Temperature</dt>
            <dd>11 °C, all year</dd>
            <dt className="m-text-4">Humidity</dt>
            <dd>92 per cent</dd>
            <dt className="m-text-4">Turned</dt>
            <dd>Every Thursday, by hand</dd>
          </dl>
          {" "}
          <a className="m-link" href="#cellar">
            <span className="m-link__label">How the cellar works</span>
            <span className="m-link__icon" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
