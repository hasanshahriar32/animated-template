/** reviews: "Overheard at the counter": eight short reviews on two ribbons that start crossed like an X, settle to a slight tilt and run in opposite directions (animation: scene:cross) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews" className="reviews">
      <h2 className="m-text-2 reviews__title">Overheard at <span className="m-hl-2">the counter</span></h2>
      <div className="reviews__bands">
        <div className="reviews__band reviews__band--a">
          <ul className="reviews__track" data-8b-items=":scope > .review">
            <li className="review">
              <q className="m-text-4">The plum one tastes like my nan’s garden</q>
              <span className="m-text-5">Iris, here since the first summer</span>
            </li>
            <li className="review">
              <q className="m-text-4">I came for one scoop and left with a pint</q>
              <span className="m-text-5">Dev, on a Tuesday</span>
            </li>
            <li className="review">
              <q className="m-text-4">Best tasting spoons in town, and they mean two</q>
              <span className="m-text-5">Hana, six spoons in</span>
            </li>
            <li className="review">
              <q className="m-text-4">My son now says “ugly is sweeter”</q>
              <span className="m-text-5">Paul, churn school dad</span>
            </li>
          </ul>
        </div>
        <div className="reviews__band reviews__band--b">
          <ul className="reviews__track" data-8b-items=":scope > .review">
            <li className="review">
              <q className="m-text-4">Burnt honey should be illegal</q>
              <span className="m-text-5">Ama, weekly regular</span>
            </li>
            <li className="review">
              <q className="m-text-4">The dry ice made it to my sister’s, forty minutes away</q>
              <span className="m-text-5">Leo, tested it</span>
            </li>
            <li className="review">
              <q className="m-text-4">Finally a dairy-free chocolate that isn’t sad</q>
              <span className="m-text-5">Sam, oat milk forever</span>
            </li>
            <li className="review">
              <q className="m-text-4">We booked the birthday and nobody wanted to leave</q>
              <span className="m-text-5">Nadia, mum of twins</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
