/** ownership: two plans side by side: Own it (£3,190, four points) and Ride it monthly (£79 a month, four points) */
export default function Ownership() {
  return (
    <section id="ownership" className="wrap sec" data-8b-section="ownership" aria-labelledby="ow-title">
      <div className="ow-head">
        <h2 className="m-text-3" id="ow-title" data-8b-motion="lines" data-8b-split="lines">Own it outright, or ride it by the month.</h2>
        <p className="m-text">Both paths come with the same moped, the same battery and the same mechanic at your door.</p>
      </div>
      <div className="ow-split" data-8b-items=":scope > .ow-path" data-8b-fixed="2">
        <article className="ow-path ow-path--own" data-8b-motion="dock" data-dock="left">
          <h3 className="m-text-5">Own it</h3>
          <p className="ow-price">£3,190<small>from</small></p>
          <ul className="ow-list m-text" data-8b-items=":scope > li">
            <li>Pay once, or spread it over 36 months at 0%</li>
            <li>Two-year warranty on every part</li>
            <li>Five years on the battery cells</li>
            <li>First service free, at your door</li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Order yours</span>
          </a>
        </article>
        <article className="ow-path ow-path--month" data-8b-motion="dock" data-dock="right">
          <h3 className="m-text-5">Ride it monthly</h3>
          <p className="ow-price">£79<small>a month</small></p>
          <ul className="ow-list m-text" data-8b-items=":scope > li">
            <li>Insurance, servicing and theft cover included</li>
            <li>A spare battery for long days</li>
            <li>Swap models when the seasons change</li>
            <li>Stop any time with a month's notice</li>
          </ul>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Start riding monthly</span>
          </a>
        </article>
      </div>
    </section>
  );
}
