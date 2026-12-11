/** reviews: four comment cards stacked like a deck; each scroll step flings the top card away (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" className="reviews" data-8b-section="reviews">
      <div className="reviews__hold">
        <div className="reviews__panel u-panel">
          <div className="reviews__head">
            <h2 className="m-text-3" data-8b-motion="lines" data-8b-split="lines">Heard on the way back in</h2>
            <p className="m-text">From the comment cards we hand out at the gangway, copied out as they were written.</p>
          </div>
          <div className="reviews__deck" data-8b-items=":scope > .quote">
            <figure className="quote m-surface">
              <blockquote className="m-text-6 quote__text">
                <p>“We went for the seals and came back talking about the skipper. Jonah knew every buoy and half the people waving from the quay.”</p>
              </blockquote>
              <figcaption className="quote__by">
                <span className="m-text-4">Hannah Lowe</span>
                <span className="m-text-5">Lighthouse and seals, in August</span>
              </figcaption>
            </figure>
            <figure className="quote m-surface">
              <blockquote className="m-text-6 quote__text">
                <p>“Booked the evening sail for my dad's seventieth. He took the helm for ten minutes and has not stopped telling people.”</p>
              </blockquote>
              <figcaption className="quote__by">
                <span className="m-text-4">Marcus Bell</span>
                <span className="m-text-5">Sundown on Hesper, in June</span>
              </figcaption>
            </figure>
            <figure className="quote m-surface">
              <blockquote className="m-text-6 quote__text">
                <p>“The children were wrapped in blankets with hot chocolate and their noses on the glass all the way to the light.”</p>
              </blockquote>
              <figcaption className="quote__by">
                <span className="m-text-4">Priya Nair</span>
                <span className="m-text-5">Kittiwake to the light, in October</span>
              </figcaption>
            </figure>
            <figure className="quote m-surface">
              <blockquote className="m-text-6 quote__text">
                <p>“Fifty minutes, sixteen pounds, and I finally understand the harbour I have lived beside for twenty years.”</p>
              </blockquote>
              <figcaption className="quote__by">
                <span className="m-text-4">Tom Ashdown</span>
                <span className="m-text-5">Marigold's loop, in May</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
