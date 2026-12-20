import type { CSSProperties } from 'react';

/** opening: two screens: a newspaper front page (two lots, the next sale, a large masthead bar, a dateline), then an ink screen with lot one and four ruled lines (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="front page-wrap" data-8b-box="opening-front@section">
        <div className="front__strip">
          <article className="strip__col strip__teaser">
            <a className="teaser__media" href="#lots" tabIndex={-1} aria-hidden="true">
              <img fetchPriority="high" src="https://images.unsplash.com/photo-1687642568931-78e6d774e606?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YW50aXF1ZSUyMHNpbHZlciUyMHRlYXBvdHxlbnwxfDB8fHwxNzkxNDQ2ODAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" width="1600" height="1066" alt="" />
            </a>
            {" "}
            <div className="teaser__title">
              <h3 className="m-text-3">Lot 112</h3>
              <span className="m-badge">New</span>
            </div>
            <p className="teaser__text m-text-4">Six Georgian coffee pots from one Norfolk family, polished by four generations and never once used for coffee. <b>Estimate £1,200–1,800.</b></p>
          </article>
          <div className="strip__col strip__lead">
            <h2 className="lead__title m-text-2">Next sale!</h2>
            <p className="lead__text m-text-5">Furniture, silver &amp; pictures — Thursday 22 October, from ten.</p>
            <div className="lead__actions">
              <a className="m-btn" href="#lots">
                <span className="m-btn__label">See the lots</span>
              </a>
              {" "}
              <a className="m-link m-text-3" href="#valuation">Book a free valuation</a>
            </div>
            <p className="lead__tip m-text-4"><b className="m-text-3">Tip!</b> Every lot can be handled on Tuesday and Wednesday, ten till six.</p>
          </div>
          <article className="strip__col strip__teaser">
            <a className="teaser__media" href="#lots" tabIndex={-1} aria-hidden="true">
              <img src="https://images.unsplash.com/photo-1780277528423-0e9b4dcd52fc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YW50aXF1ZSUyMHNob3AlMjBpbnRlcmlvcnxlbnwxfDB8fHwxNzkxNDQ2ODMwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=420&amp;q=60" width="1600" height="1068" alt="" />
            </a>
            {" "}
            <div className="teaser__title">
              <h3 className="m-text-3">Lot 208</h3>
              <span className="m-badge">New</span>
            </div>
            <p className="teaser__text m-text-4">Eleven mantel clocks from a rectory attic. All complete, every one of them wrong. <b>Estimate £600–900.</b></p>
          </article>
        </div>
        <div className="masthead__press">
          <h1 className="masthead m-surface-2" data-8b-box="opening-mast@section">
            <span className="masthead__ink" aria-hidden="true">
              <span className="masthead__sheen" />
            </span>
            <span className="masthead__word m-text-2" style={{ '--len': "10" } as CSSProperties}>Pellbridge</span>
            <span className="sr-only"> Rooms — auctioneers and valuers in Norwich</span>
          </h1>
        </div>
        <p className="front__dateline m-text-3">
          <span>Auctioneers &amp; valuers</span>
          <span>The Corn Hall, Norwich</span>
          <span>Every Thursday since 1911</span>
        </p>
      </div>
      <div className="lot-one page-wrap">
        <div className="lot-one__col">
          <h2 className="lot-one__title m-text-2 fill-head">
            <span className="line" style={{ '--len': "3" } as CSSProperties}>Lot</span>
            <span className="line" style={{ '--len': "4" } as CSSProperties}>one!</span>
          </h2>
          <p className="lot-one__text m-text-7">Found face down behind a wardrobe in a Swaffham attic, this gentleman in a fur-lined coat has waited three centuries for a buyer. Our pictures specialist cleaned one corner on Tuesday; on Thursday he opens the sale.</p>
          <p className="m-text-4">Portrait of a man in a black hat. Dutch school, oil on canvas, 74 × 61 cm. Estimate £3,000–5,000.</p>
          <p className="m-text-3">
            <a className="m-link-2" href="#hammer">Leave a commission bid</a>
          </p>
        </div>
        <div className="lot-one__main">
          <figure className="lot-one__figure">
            <div className="lot-one__lamp" aria-hidden="true" />
            <div className="lot-one__frame">
              <img src="https://images.unsplash.com/photo-1701958213864-2307a737e853?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8b2lsJTIwcG9ydHJhaXQlMjBwYWludGluZ3xlbnwxfDF8fHwxNzkxNDQ2Nzk5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=790&amp;q=60" width="1600" height="1990" alt="Oil portrait of a bearded man in a black hat and a fur-lined brown coat, lit from the left against a dark ground" loading="lazy" />
            </div>
          </figure>
          <p className="lot-one__lines m-text-2 ruled">
            <span className="line">Furniture, silver,</span>
            <span className="line">pictures &amp; books</span>
            <span className="line">under the hammer</span>
            <span className="line">every Thursday.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
