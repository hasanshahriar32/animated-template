/** reviews: one long review quoted large beside a photo, then three short review cards (animation: scene:straighten) */
export default function Reviews() {
  return (
    <section id="reviews" className="reviews" data-8b-section="reviews">
      <div className="wrap reviews__inner">
        <h2 className="m-text-3 reviews__title" data-8b-motion="rise" data-8b-enter="90%">Said by the fire afterwards</h2>
        <div className="reviews__feature">
          <figure className="reviews__main">
            <blockquote className="reviews__quote">
              <p className="m-text-7 reviews__text" data-8b-split="lines">“They found a cracked liner two other companies had missed, showed me the footage on my own couch and relined it the following Tuesday. The stove has never drawn better.”</p>
            </blockquote>
            <figcaption className="m-text-5 reviews__by">Marisol Keane · Rhinebeck · stove and liner</figcaption>
          </figure>
          <figure className="m-frame reviews__ph" data-8b-motion="veil" data-8b-enter="90%">
            <img src="https://images.unsplash.com/photo-1717497043712-e197abe15c28?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGZpcmVwbGFjZSUyMGZpcmV8ZW58MXwwfHx8MTc5MTQ3NDU3NXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" alt="A living room with a lit fireplace, a sofa and a coffee table" width="6240" height="4160" loading="lazy" />
          </figure>
        </div>
        <div className="reviews__grid" data-8b-items="">
          <figure className="reviews__card" data-8b-motion="rise" data-8b-enter="90%">
            <blockquote className="reviews__card-quote">
              <p className="m-text">“Booked on Thursday, swept on Saturday, and not a speck on the white rug. They even cleared a bird's nest without making a fuss.”</p>
            </blockquote>
            <figcaption className="m-text-5 reviews__card-by">Owen Pratt · Woodstock</figcaption>
          </figure>
          <figure className="reviews__card" data-8b-motion="rise" data-8b-enter="90%">
            <blockquote className="reviews__card-quote">
              <p className="m-text">“The camera showed exactly why our fireplace smoked. A new cap and a taller pot, and the problem we had lived with for six years was gone.”</p>
            </blockquote>
            <figcaption className="m-text-5 reviews__card-by">Hannah and Luis Ortega · Saugerties</figcaption>
          </figure>
          <figure className="reviews__card" data-8b-motion="rise" data-8b-enter="90%">
            <blockquote className="reviews__card-quote">
              <p className="m-text">“We needed a level 2 inspection to close on the house. Report in our inbox the same evening, with photos the inspector actually read.”</p>
            </blockquote>
            <figcaption className="m-text-5 reviews__card-by">Dev Raman · New Paltz</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
