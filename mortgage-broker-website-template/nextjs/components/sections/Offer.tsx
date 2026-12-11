/** offer: a photo with a glass panel comparing two monthly payments beside the free review offer (animation: scene:offer) */
export default function Offer() {
  return (
    <section id="offer" className="offer" data-8b-section="offer" aria-labelledby="offer-title">
      <div className="container offer__grid">
        <div className="offer__frame">
          <img className="offer__img" src="https://images.unsplash.com/photo-1641753914745-d62bd463d021?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bWFuJTIwcG9ydHJhaXQlMjB3aW5kb3clMjBsaWdodCUyMGNhcmRpZ2FufGVufDF8MXx8fDE3OTE0NDM2NDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=730&amp;q=60" alt="A man leaning on a sunlit window sill at home" width="1600" height="2400" loading="lazy" />
          {" "}
          <div className="offer__panel m-surface-2">
            <p className="m-text-5">Same house, better deal</p>
            <p className="offer__figure"><data value="1286">£1,286</data> <span className="m-text-7">a month</span></p>
            <p className="m-text-7">His bank's offer: <del className="offer__old">£1,412</del></p>
            {" "}
            <svg className="offer__chart" viewBox="0 0 120 64" aria-hidden="true">
              <polyline points="2,8 30,12 58,26 88,40 118,56" pathLength="1" />
            </svg>
          </div>
        </div>
        <div className="offer__copy">
          <h2 id="offer-title" className="m-text-3" data-8b-motion="rise" data-8b-enter="87.8%" data-8b-split="lines">Start with a free mortgage review.</h2>
          <p className="m-text">Tell us where you are: buying, moving, or with a deal about to end. We'll show you what you can borrow, what it will cost and which lenders will say yes.</p>
          <p className="offer__price">
            <span className="offer__amount">£0</span>
            <span className="m-text-6">no fee for most buyers, against up to £995 elsewhere</span>
          </p>
          <ul className="offer__checks" role="list" data-8b-items=":scope > li">
            <li>A written borrowing figure within a day</li>
            <li>A soft credit check with no footprint</li>
            <li>94 lenders ranked by total cost</li>
            <li>An agreement in principle the same week</li>
            <li>One adviser from first call to completion</li>
            <li>A call six months before your deal ends</li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a free call</span>
          </a>
          {" "}
          <p className="m-text-6">Calls from 8am to 8pm on weekdays, and 10 to 4 on Saturdays.</p>
        </div>
      </div>
    </section>
  );
}
