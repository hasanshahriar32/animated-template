import type { CSSProperties } from 'react';

/** sales: the sale calendar: one lead sale with a photo and a Next stamp, and a ruled list of five further sales */
export default function Sales() {
  return (
    <section id="sales" data-8b-section="sales">
      <div className="page-wrap">
        <h2 className="sales__title m-text-2 fill-head" data-8b-motion="set">
          <span className="line" style={{ '--len': "13" } as CSSProperties}>Sale calendar</span>
        </h2>
        <div className="sales__grid">
          <article className="lead-sale">
            <div className="lead-sale__media">
              <img src="https://images.unsplash.com/photo-1768158988974-4fb3e48d9c24?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHJvd3MlMjBvZiUyMGNoYWlycyUyMGhhbGx8ZW58MXwwfHx8MTc5MTQ0Njg3MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" width="1600" height="1200" alt="Rows of rush-seated wooden chairs set out in an empty hall before a sale" loading="lazy" />
            </div>
            <div className="lead-sale__dateline">
              <p className="m-text-3">Thursday 22 October · 10 am</p>
              <p className="lead-sale__stamp m-stamp" data-8b-motion="stamp">Next</p>
            </div>
            <h3 className="lead-sale__title m-text-2">Furniture, Silver &amp; Pictures</h3>
            <p className="lead-sale__lead m-text-5">Four hundred and twelve lots from eleven Norfolk houses, opening with the portrait from the attic.</p>
            <p className="lead-sale__text m-text">View on Tuesday and Wednesday from ten till six, and on the morning of the sale from eight. Bid in the room, on the phone, by commission or live online — the auctioneer takes them all at once.</p>
            <div className="lead-sale__actions">
              <a className="m-btn-2" href="#lots">
                <span className="m-btn-2__label">Read the catalogue</span>
              </a>
              {" "}
              <a className="m-link m-text-3" href="#hammer">How to bid</a>
            </div>
          </article>
          <div className="listings">
            <span className="sales__divider" aria-hidden="true" data-8b-motion="rule" />
            {" "}
            <h3 className="listings__head m-text-3">Further sales this autumn</h3>
            <ol className="listings__list" data-8b-items="">
              <li className="listing">
                <p className="listing__date m-text-3">Thu 29 Oct</p>
                <h4 className="listing__title m-text-2">Books, Maps &amp; Ephemera</h4>
                <p className="listing__text m-text-4">260 lots, among them an early Paris map of New France.</p>
              </li>
              <li className="listing">
                <p className="listing__date m-text-3">Thu 5 Nov</p>
                <h4 className="listing__title m-text-2">Jewellery &amp; Watches</h4>
                <p className="listing__text m-text-4">190 lots, viewing on Monday too. <span className="m-badge">Online</span></p>
              </li>
              <li className="listing">
                <p className="listing__date m-text-3">Thu 12 Nov</p>
                <h4 className="listing__title m-text-2">The Rectory, Little Snoring</h4>
                <p className="listing__text m-text-4">The contents of one house, attic to cellar, 340 lots. <span className="m-badge">Single owner</span></p>
              </li>
              <li className="listing">
                <p className="listing__date m-text-3">Thu 19 Nov</p>
                <h4 className="listing__title m-text-2">Ceramics &amp; Glass</h4>
                <p className="listing__text m-text-4">Lowestoft, Delft and studio pottery, 210 lots.</p>
              </li>
              <li className="listing">
                <p className="listing__date m-text-3">Thu 26 Nov</p>
                <h4 className="listing__title m-text-2">The Winter Fine Sale</h4>
                <p className="listing__text m-text-4">The season's best 150 lots, with a printed catalogue.</p>
              </li>
            </ol>
            <p className="sales__tip m-text-4"><b className="m-text-3">Tip!</b> Consign by the Friday two weeks before a sale to make its catalogue.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
