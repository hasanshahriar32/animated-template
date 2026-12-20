import type { CSSProperties } from 'react';

/** opening: two screens: a full-screen photo with a giant three word line, headline, intro, buttons and a card of three products, then a statement and three facts on a light ground (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title" data-ground="dark">
      <div className="op-stage">
        <div className="op-photo">
          <div className="op-drift">
            <div className="op-pane" data-8b-copies="4">
              <div className="op-shift">
                <img src="https://images.unsplash.com/photo-1761591671916-8f4743c68c98?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8b3BlbiUyMHBhdGlvJTIwZG9vcnMlMjBsaXZpbmclMjByb29tfGVufDF8MHx8fDE3OTE0NjY0ODR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A dim living room whose glazed double doors stand open onto green hills" width="6240" height="4160" fetchPriority="high" />
              </div>
              <div className="op-scrim" aria-hidden="true" />
            </div>
          </div>
        </div>
        <div className="op-sheen" aria-hidden="true" />
        <div className="grid-lines" aria-hidden="true" />
      </div>
      <div className="op-first">
        <p className="m-text-2 op-giant" style={{ '--len': "19" } as CSSProperties}><span className="op-w"><span className="op-w-in">Measure.</span></span> <span className="op-w"><span className="op-w-in">Make.</span></span> <span className="op-w"><span className="op-w-in">Fit.</span></span></p>
        <div className="op-meta">
          <p className="m-text op-intro">Windows and doors surveyed by hand, made to the millimetre in our Sheffield workshop and fitted by the people who built them.</p>
          <div className="op-place">
            <p className="m-text-4">Since 2009</p>
            <p className="m-text-4">Kelham Island, Sheffield</p>
          </div>
        </div>
        <div className="op-foot">
          <div className="op-lead">
            <h1 className="m-text-3 op-title" id="opening-title">Openings made for the light you have</h1>
            <div className="op-actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a free survey</span>
                <span className="m-btn__mark" aria-hidden="true" />
              </a>
              {" "}
              <a className="m-link" href="#range">
                <span className="m-link__label">See the range</span>
              </a>
            </div>
          </div>
          <div className="op-card-wrap">
            <div className="m-surface op-card">
              <div className="op-card__media">
                <figure className="m-photo op-thumb" data-for="op-panel-1">
                  <img src="https://images.unsplash.com/photo-1721222202279-4880bf9ee9e5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z2FyZGVuJTIwcm9vbSUyMGdsYXNzJTIwZG9vcnN8ZW58MXwwfHx8MTc5MTQ2NjUzMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="Black-framed sliding glass doors behind two potted palms" width="8256" height="5504" />
                </figure>
                <figure className="m-photo op-thumb" data-for="op-panel-2">
                  <img src="https://images.unsplash.com/photo-1785107132366-e94eaae95039?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c2FzaCUyMHdpbmRvdyUyMGJyaWNrJTIwaG91c2V8ZW58MXwxfHx8MTc5MTQ2NjQ0N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A white timber sash window set in red brick, reflecting the sky" width="2837" height="4256" loading="lazy" />
                </figure>
                <figure className="m-photo op-thumb" data-for="op-panel-3">
                  <img src="https://images.unsplash.com/photo-1692458941455-450cae4632d6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZnJvbnQlMjBkb29yJTIwY29sb3VyZnVsfGVufDF8MXx8fDE3OTE0NjY0NDl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A teal panelled front door with a glazed top in a white brick wall" width="3651" height="5340" loading="lazy" />
                </figure>
              </div>
              <div className="op-card__body">
                <div className="op-tabs">
                  <p className="m-text-4 op-kind">Made to order</p>
                  <div className="op-tabs__list" role="radiogroup" aria-label="Featured products">
                    <label className="op-tab" id="op-tab-1"><input type="radio" name="op-product" aria-controls="op-panel-1" defaultChecked />01</label>
                    {" "}
                    <label className="op-tab" id="op-tab-2"><input type="radio" name="op-product" aria-controls="op-panel-2" />02</label>
                    {" "}
                    <label className="op-tab" id="op-tab-3"><input type="radio" name="op-product" aria-controls="op-panel-3" />03</label>
                  </div>
                </div>
                <div className="op-panel" id="op-panel-1" role="region" aria-labelledby="op-tab-1">
                  <p className="m-text-6">Slim sliding doors</p>
                  <p className="m-text-7">Aluminium, up to six metres wide. Made in five weeks.</p>
                </div>
                <div className="op-panel" id="op-panel-2" role="region" aria-labelledby="op-tab-2">
                  <p className="m-text-6">Timber sash windows</p>
                  <p className="m-text-7">Weights and pulleys, slim double glazing. Made in seven weeks.</p>
                </div>
                <div className="op-panel" id="op-panel-3" role="region" aria-labelledby="op-tab-3">
                  <p className="m-text-6">Front doors</p>
                  <p className="m-text-7">Solid oak or steel, in any colour you can name. Made in four weeks.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="op-second">
        <p className="m-text-5 op-statement">We are fourteen people in one Sheffield workshop. The person who measures your opening draws it, the joiners build it, and the same crew fits it. <span className="m-text-5__quiet">Nobody hands your job to a stranger, from the first tape measure to the last bead of silicone.</span></p>
        <ul className="op-facts" data-8b-items="">
          <li className="op-fact">
            <p className="m-text-6">Surveyed in person</p>
            <p className="m-text-7">Every opening measured inside and out, never from a brochure size.</p>
          </li>
          <li className="op-fact">
            <p className="m-text-6">Made two miles away</p>
            <p className="m-text-7">Frames cut, jointed and glazed in our Kelham Island workshop.</p>
          </li>
          <li className="op-fact">
            <p className="m-text-6">Guaranteed for ten years</p>
            <p className="m-text-7">Frames, glass, hardware and the fitting itself, in writing.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
