/** reviews: rating line with five large diamonds, one large quote and three overlapping review cards (animation: scene:reviews-ink) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <div className="reviews__rating">
          <span className="diamonds" aria-hidden="true" data-8b-items=":scope > .m-diamond">
            <span className="m-diamond" />
            <span className="m-diamond" />
            <span className="m-diamond" />
            <span className="m-diamond" />
            <span className="m-diamond" />
          </span>
          {" "}
          <h2 id="reviews-title" className="m-text-3">4.9 from 2,140 students</h2>
          {" "}
          <span className="m-badge-2">Reviews</span>
        </div>
        <figure className="reviews__quote">
          <blockquote className="m-text-5" data-8b-split="words">“I had played the same four chords for ten years. Six months with Daniel and I wrote my first song, then played it to a room full of strangers.”</blockquote>
          <figcaption className="m-text-6"><span className="m-diamond" aria-hidden="true" />Mara Lindqvist, guitar student since spring</figcaption>
        </figure>
        <ul className="reviews__cards" data-8b-items=":scope > .review">
          <li className="review m-surface" data-8b-motion="echo" data-8b-enter="90%">
            <span className="diamonds" aria-hidden="true">
              <span className="m-diamond" />
              <span className="m-diamond" />
              <span className="m-diamond" />
              <span className="m-diamond" />
              <span className="m-diamond" />
            </span>
            {" "}
            <p className="m-text">My son used to hide from piano practice. Now he books the lesson himself and plays Arjun his own tunes.</p>
            <footer className="m-text-4">
              <span>Priya, parent</span>
              <span>Piano</span>
            </footer>
          </li>
          <li className="review m-surface" data-8b-motion="echo" data-8b-enter="90%">
            <span className="diamonds" aria-hidden="true">
              <span className="m-diamond" />
              <span className="m-diamond" />
              <span className="m-diamond" />
              <span className="m-diamond" />
              <span className="m-diamond" />
            </span>
            {" "}
            <p className="m-text">I was sure online drum lessons could not work. Ama hears every ghost note through a laptop microphone.</p>
            <footer className="m-text-4">
              <span>Tom, 41</span>
              <span>Drums</span>
            </footer>
          </li>
          <li className="review m-surface" data-8b-motion="echo" data-8b-enter="90%">
            <span className="diamonds" aria-hidden="true">
              <span className="m-diamond" />
              <span className="m-diamond" />
              <span className="m-diamond" />
              <span className="m-diamond" />
              <span className="m-diamond" />
            </span>
            {" "}
            <p className="m-text">The stage night was terrifying for four minutes and then the best evening of my year.</p>
            <footer className="m-text-4">
              <span>Yuki, 17</span>
              <span>Voice</span>
            </footer>
          </li>
        </ul>
      </div>
    </section>
  );
}
