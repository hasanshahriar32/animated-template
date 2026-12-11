/** reviews: three short reviews on paper slips (demo: Chorlton, Didsbury, Levenshulme) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews" aria-labelledby="reviews-title">
      <div className="rv-head">
        <h2 id="reviews-title" className="m-text-3">Heard over the garden fence</h2>
        <p className="m-note" data-8b-motion="pencil">from owners, and once from a neighbour</p>
      </div>
      <ul className="rv-slips" data-8b-items=":scope > li">
        <li className="rv-slip m-surface" data-8b-motion="snap">
          <figure>
            <blockquote>
              <p>They drew our kitchen on graph paper at our own table, and the finished room matches it square for square.</p>
            </blockquote>
            <figcaption className="m-note">Amara and Tunde, Chorlton</figcaption>
          </figure>
        </li>
        <li className="rv-slip m-surface" data-8b-motion="snap">
          <figure>
            <blockquote>
              <p>The Friday diary was the best part. I always knew what had happened while I was at work.</p>
            </blockquote>
            <figcaption className="m-note">Helen, Didsbury</figcaption>
          </figure>
        </li>
        <li className="rv-slip m-surface" data-8b-motion="snap">
          <figure>
            <blockquote>
              <p>Our neighbours sent a thank-you card for the builders. That has never happened to us before.</p>
            </blockquote>
            <figcaption className="m-note">Rob and Mei, Levenshulme</figcaption>
          </figure>
        </li>
      </ul>
    </section>
  );
}
