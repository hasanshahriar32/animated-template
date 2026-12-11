/** reviews: a rating line and eight review cards in two rows sliding in opposite directions (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" className="l-foam" data-8b-section="reviews" aria-labelledby="reviews-title">
      <div className="l-wrap reviews__head">
        <h2 className="m-text-3" id="reviews-title">What Sheffield says</h2>
        <p className="m-text-6">Rated <b>4.9 out of 5</b> across more than 640 Google reviews, most of them from people who came back.</p>
      </div>
      <div className="reviews__rows">
        <ul className="reviews__row" data-8b-items=":scope > li">
          <li className="reviews__card m-surface">
            <blockquote>
              <p>Dropped the Golf off after a week in the Peak District and got back a car I didn't recognise.</p>
            </blockquote>
            <footer className="m-text-4">
              <b>Hannah P.</b>
              <span>Volkswagen Golf</span>
            </footer>
          </li>
          <li className="reviews__card m-surface">
            <blockquote>
              <p>Two years of dog in the boot. No smell, no hair. I don't know how.</p>
            </blockquote>
            <footer className="m-text-4">
              <b>Marcus D.</b>
              <span>Skoda Octavia estate</span>
            </footer>
          </li>
          <li className="reviews__card m-surface">
            <blockquote>
              <p>They really do use two buckets. I watched. Not one new swirl on black paint since.</p>
            </blockquote>
            <footer className="m-text-4">
              <b>Priya S.</b>
              <span>BMW 3 Series</span>
            </footer>
          </li>
          <li className="reviews__card m-surface">
            <blockquote>
              <p>Same-day slot on a Tuesday, waited with a coffee, done in forty minutes. Proper job.</p>
            </blockquote>
            <footer className="m-text-4">
              <b>Tom W.</b>
              <span>Ford Transit Custom</span>
            </footer>
          </li>
        </ul>
        <ul className="reviews__row" data-8b-items=":scope > li">
          <li className="reviews__card m-surface">
            <blockquote>
              <p>Ceramic coat in November and the salt just slides off. Worth every penny.</p>
            </blockquote>
            <footer className="m-text-4">
              <b>Ellie R.</b>
              <span>Mazda MX-5</span>
            </footer>
          </li>
          <li className="reviews__card m-surface">
            <blockquote>
              <p>Kemi talked me out of a polish I didn't need. That's why I keep coming back.</p>
            </blockquote>
            <footer className="m-text-4">
              <b>Graham B.</b>
              <span>Volvo XC60</span>
            </footer>
          </li>
          <li className="reviews__card m-surface">
            <blockquote>
              <p>Got the kids' juice out of the back seats. I had honestly given up on them.</p>
            </blockquote>
            <footer className="m-text-4">
              <b>Sophie L.</b>
              <span>Kia Sportage</span>
            </footer>
          </li>
          <li className="reviews__card m-surface">
            <blockquote>
              <p>The work van goes in on the Wash Club every fortnight. Customers notice.</p>
            </blockquote>
            <footer className="m-text-4">
              <b>Dev K.</b>
              <span>Volkswagen Crafter</span>
            </footer>
          </li>
        </ul>
      </div>
    </section>
  );
}
