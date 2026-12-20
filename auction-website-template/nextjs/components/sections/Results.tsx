import type { CSSProperties } from 'react';

/** results: three newspaper clippings of results, black and white photos with a red stamped price each */
export default function Results() {
  return (
    <section id="results" data-8b-section="results">
      <div className="page-wrap">
        <h2 className="res__title m-text-2 fill-head" data-8b-motion="set">
          <span className="line" style={{ '--len': "16" } as CSSProperties}>Sold this season</span>
        </h2>
        <p className="res__lead m-text-5">From the results pages: three lots that went further than anyone in the room expected.</p>
        <div className="clips" data-8b-items="">
          <article className="clip">
            <div className="clip__media">
              <img src="https://images.unsplash.com/photo-1694726556005-d3bdff7b2746?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8b2lsJTIwcG9ydHJhaXQlMjBwYWludGluZ3xlbnwxfDF8fHwxNzkxNDQ2Nzk5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" width="1600" height="1913" alt="Portrait of a woman in a dark dress seated in a chair, printed in black and white" loading="lazy" />
            </div>
            <div className="clip__head">
              <h3 className="clip__title m-text-2">A lady from Holt leaves for a Dutch museum</h3>
              <p className="clip__stamp m-stamp" data-8b-motion="stamp">£18,400</p>
            </div>
            <p className="clip__text m-text">Catalogued as "circle of", she drew eleven telephone bidders and a museum curator who had driven from the ferry. For ninety years she had hung above a sideboard in a farmhouse dining room, looking faintly disappointed in the soup.</p>
          </article>
          <article className="clip">
            <div className="clip__media">
              <img src="https://images.unsplash.com/photo-1606750159182-3b3975faee66?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aGFuZHMlMjBob2xkaW5nJTIwYW50aXF1ZXxlbnwxfDB8fHwxNzkxNDQ2ODMxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1600" height="1067" alt="An old jeweller's hands holding a pocket watch over a table of watches" loading="lazy" />
            </div>
            <div className="clip__head">
              <h3 className="clip__title m-text-2">A shoebox of watches mends a roof</h3>
              <p className="clip__stamp m-stamp" data-8b-motion="stamp">£6,200</p>
            </div>
            <p className="clip__text m-text-4">Forty-one pocket watches, wound by one Norwich jeweller for half a century, sold lot by lot in a single afternoon.</p>
          </article>
          <article className="clip">
            <div className="clip__media">
              <img src="https://images.unsplash.com/photo-1704138031557-bb8c57dc3f86?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGF1Y3Rpb258ZW58MXwwfHx8MTc5MTQ0Njg2OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1600" height="1229" alt="A crowd in caps and hats packed around a sale ring, an old black and white photograph" loading="lazy" />
            </div>
            <div className="clip__head">
              <h3 className="clip__title m-text-2">A farm album finds its way home</h3>
              <p className="clip__stamp m-stamp" data-8b-motion="stamp">£2,350</p>
            </div>
            <p className="clip__text m-text-4">Photographs of the 1950s cattle sales, bought by the grandson of the man in the front row.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
