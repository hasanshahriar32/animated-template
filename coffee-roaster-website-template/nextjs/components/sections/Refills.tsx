/** refills: the tin refill offer with three terms and a lid that rolls off the tin (animation: scene:refills) */
export default function Refills() {
  return (
    <section id="refills" data-8b-section="refills" className="refills">
      <div className="refills__top">
        <div className="refills__copy">
          <h2 className="lockup lockup--left" data-8b-motion="lockup" data-8b-items=":scope > *">
            <span className="m-text-3">Bring the</span>
            <span className="m-text-2">Tin back</span>
            <span className="m-text-3">Refills on every opening day</span>
          </h2>
          <p className="m-text">Buy a Little Drum tin once and bring it back whenever it is empty. We fill it from the shelf, write the batch on the lid and take a tenth off the price.</p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Get a tin</span>
          </a>
        </div>
        <dl className="refills__terms">
          <div>
            <dt className="m-text-6">The tin, once</dt>
            <dd className="m-text-5">£6</dd>
          </div>
          <div>
            <dt className="m-text-6">Every refill</dt>
            <dd className="m-text-5">10% off</dd>
          </div>
          <div>
            <dt className="m-text-6">Bags saved last year</dt>
            <dd className="m-text-5">4,120</dd>
          </div>
        </dl>
      </div>
      <div className="refills__track">
        <div className="refills__tin">
          <img src="https://images.unsplash.com/photo-1666873903780-396269c73a54?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29mZmVlJTIwdGlufGVufDF8MHx8fDE3OTE1Njc3OTF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=490&q=60" alt="An open tin filled with roasted beans, seen from above" width="1600" height="1200" loading="lazy" />
        </div>
        <div className="refills__lid">
          <div className="m-stamp">
            <svg className="m-stamp__ring" viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="ring-lid" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
              </defs>
              <text>
                <textPath href="#ring-lid" textLength="490">Bring it back · ten off every fill · no new bag ·</textPath>
              </text>
            </svg>
            <span className="m-stamp__word m-text-7">Refill</span>
          </div>
        </div>
      </div>
    </section>
  );
}
