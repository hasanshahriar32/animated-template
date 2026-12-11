/** sets: three set menus as cards with a price, what goes on the grill and to finish; the most booked card turns red (animation: scene:sets) */
export default function Sets() {
  return (
    <section id="sets" data-8b-section="sets" className="l-rules" aria-labelledby="sets-title">
      <div className="l-wrap ss-head">
        <h2 id="sets-title" className="ss-title m-text-2" data-8b-motion="drift">Set menus <span className="m-ko" lang="ko">세트</span></h2>
        <p className="ss-lead m-text">Three ways in. Every set comes with the day's banchan, rice, a stew to finish and someone to light your coals.</p>
      </div>
      <div className="l-wrap ss-grid" data-8b-items=":scope > .ss-card" data-8b-fixed="3">
        <article className="ss-card">
          <div className="ss-top">
            <p className="ss-for m-text-4">For two</p>
          </div>
          <h3 className="m-text-3">By the coals</h3>
          <p className="ss-price">
            <span className="m-text-3">£58</span>
            <span className="m-text-4">for two</span>
          </p>
          <p className="ss-group m-text-4">On the grill</p>
          <ul className="ss-items m-text-7" data-8b-items=":scope > li">
            <li>Pork belly, salted twice</li>
            <li>Galbi short rib</li>
            <li>Bulgogi</li>
            <li>A ssam basket</li>
          </ul>
          <p className="ss-group m-text-4">To finish</p>
          <ul className="ss-items m-text-7" data-8b-items=":scope > li">
            <li>Kimchi jjigae</li>
            <li>Fried rice in the last fat</li>
          </ul>
          {" "}
          <a className="m-btn ss-cta" href="#contact">
            <span className="m-btn__label">Book this set</span>
            <span className="m-btn__plus" aria-hidden="true" />
            <span className="m-btn__heat" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </a>
          {" "}
          <p className="ss-time m-text-7">About 90 minutes at the table</p>
        </article>
        <article className="ss-card ss-card--hot">
          <span className="ss-fire" aria-hidden="true" />
          {" "}
          <div className="ss-top">
            <p className="ss-for m-text-4">For two</p>
            <p className="ss-badge m-text-4">Most booked</p>
          </div>
          <h3 className="m-text-3">The butcher's table</h3>
          <p className="ss-price">
            <span className="m-text-3">£84</span>
            <span className="m-text-4">for two</span>
          </p>
          <p className="ss-group m-text-4">On the grill</p>
          <ul className="ss-items m-text-7" data-8b-items=":scope > li">
            <li>Sirloin aged 28 days</li>
            <li>Chadol brisket</li>
            <li>Hanger steak</li>
            <li>Moksal pork neck</li>
            <li>Ox tongue with sesame salt</li>
          </ul>
          <p className="ss-group m-text-4">To finish</p>
          <ul className="ss-items m-text-7" data-8b-items=":scope > li">
            <li>Doenjang jjigae</li>
            <li>Cold naengmyeon</li>
          </ul>
          {" "}
          <a className="m-btn ss-cta" href="#contact">
            <span className="m-btn__label">Book this set</span>
            <span className="m-btn__plus" aria-hidden="true" />
            <span className="m-btn__heat" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </a>
          {" "}
          <p className="ss-time m-text-7">Two hours, the butcher talks you through it</p>
        </article>
        <article className="ss-card">
          <div className="ss-top">
            <p className="ss-for m-text-4">From six guests</p>
          </div>
          <h3 className="m-text-3">The long table</h3>
          <p className="ss-price">
            <span className="m-text-3">£39</span>
            <span className="m-text-4">a head</span>
          </p>
          <p className="ss-group m-text-4">On the grill</p>
          <ul className="ss-items m-text-7" data-8b-items=":scope > li">
            <li>Whole pork shoulder, sliced at the table</li>
            <li>Galbi platter</li>
            <li>Gochujang pork</li>
            <li>Two ssam baskets</li>
          </ul>
          <p className="ss-group m-text-4">To finish</p>
          <ul className="ss-items m-text-7" data-8b-items=":scope > li">
            <li>Two stews for the table</li>
            <li>Fried rice for everyone</li>
          </ul>
          {" "}
          <a className="m-btn ss-cta" href="#contact">
            <span className="m-btn__label">Book this set</span>
            <span className="m-btn__plus" aria-hidden="true" />
            <span className="m-btn__heat" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </a>
          {" "}
          <p className="ss-time m-text-7">Two and a half hours in the back room</p>
        </article>
      </div>
      <p className="l-wrap ss-note m-text-4">Service 10% · A garden set without meat on request</p>
    </section>
  );
}
