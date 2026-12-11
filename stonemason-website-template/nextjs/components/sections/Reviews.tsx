import type { CSSProperties } from 'react';

/** reviews: three client quotes on glass panes over a photo of an old stone wall (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews" aria-labelledby="reviews-title">
      <figure className="rv-wall">
        <img src="https://images.unsplash.com/photo-1625335412895-e8133ea7ad85?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8b2xkJTIwc3RvbmUlMjB3YWxsJTIwcmVwYWlyfGVufDF8MHx8fDE3OTE0MDg2ODh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" width="1600" height="1107" alt="" loading="lazy" />
      </figure>
      <div className="rv-shade" aria-hidden="true" />
      <div className="l-wrap">
        <h2 className="rv-head m-text-2" id="reviews-title" data-8b-motion="lines" data-8b-split="lines">What clients say once the scaffold comes down</h2>
        <ul className="rv-list" data-8b-items=":scope > li">
          <li className="rv-item" style={{ '--reviews-figure-rv-quote-translate-from-2': "22vh", '--reviews-figure-rv-quote-rotate-from': "-2.4deg", '--reviews-figure-rv-quote-translate-from-2-m': "22vh" } as CSSProperties}>
            <figure className="rv-quote m-surface">
              <blockquote>
                <p className="m-text-7">“They matched a parapet stone so well that the conservation officer asked which one was new. Nobody could point to it.”</p>
              </blockquote>
              <figcaption className="m-text-4"><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>Helen Marsh, a terrace in Bath</figcaption>
            </figure>
          </li>
          <li className="rv-item" style={{ '--reviews-figure-rv-quote-translate-from-2': "50vh", '--reviews-figure-rv-quote-rotate-from': "2deg", '--reviews-figure-rv-quote-translate-from-2-m': "50vh" } as CSSProperties}>
            <figure className="rv-quote m-surface">
              <blockquote>
                <p className="m-text-7">“Ellie drew my father's stone three times until the spacing was right. It is the only thing in the churchyard that looks written.”</p>
              </blockquote>
              <figcaption className="m-text-4"><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>James Okoro, a memorial at Lacock</figcaption>
            </figure>
          </li>
          <li className="rv-item" style={{ '--reviews-figure-rv-quote-translate-from-2': "36vh", '--reviews-figure-rv-quote-rotate-from': "-1.4deg", '--reviews-figure-rv-quote-translate-from-2-m': "122.864%" } as CSSProperties}>
            <figure className="rv-quote m-surface">
              <blockquote>
                <p className="m-text-7">“The yard told us not to replace half the wall we had been quoted for elsewhere. The repair cost a third and it has been through two winters.”</p>
              </blockquote>
              <figcaption className="m-text-4"><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>Priya and Tom Hale, a farmhouse near Frome</figcaption>
            </figure>
          </li>
        </ul>
      </div>
    </section>
  );
}
