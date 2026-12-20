/** reviews: two rows of five review cards that drift sideways in opposite directions (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews">
      <div className="wrap">
        <div className="reviews__head">
          <h2 className="m-text-3">Notes from homes.</h2>
          <p className="m-text-4">What people across Portland write after a visit.</p>
        </div>
      </div>
      <div className="reviews__rows">
        <div className="reviews__row wrap" data-row="1">
          <ul className="reviews__track" data-8b-items="" data-8b-copies="1 children">
            <li className="reviews__card m-surface-2">
              <div className="reviews__who">
                <span className="reviews__avatar" aria-hidden="true">M</span>
                <p className="m-text-6">Maya K.<small>Sellwood · every two weeks</small></p>
              </div>
              <p className="m-text">Rosa noticed our fridge seal was splitting and left a note. Nobody has ever cleaned for us and also looked after us.</p>
            </li>
            <li className="reviews__card m-surface-2">
              <div className="reviews__who">
                <span className="reviews__avatar" aria-hidden="true">T</span>
                <p className="m-text-6">Tom and Ines<small>Alberta Arts · weekly</small></p>
              </div>
              <p className="m-text">Two kids, one dog, one very white sofa. It has been eight months and the sofa is still white.</p>
            </li>
            <li className="reviews__card m-surface-2">
              <div className="reviews__who">
                <span className="reviews__avatar" aria-hidden="true">P</span>
                <p className="m-text-6">Priya S.<small>Pearl District · monthly</small></p>
              </div>
              <p className="m-text">I watched the rooms tick off from my desk at work. Oddly satisfying. Came home to towels folded like a hotel.</p>
            </li>
            <li className="reviews__card m-surface-2">
              <div className="reviews__who">
                <span className="reviews__avatar" aria-hidden="true">G</span>
                <p className="m-text-6">Greg H.<small>Laurelhurst · weekly</small></p>
              </div>
              <p className="m-text">Same three faces every Thursday. My cat, who hates everyone, now waits at the door for June.</p>
            </li>
            <li className="reviews__card m-surface-2">
              <div className="reviews__who">
                <span className="reviews__avatar" aria-hidden="true">A</span>
                <p className="m-text-6">Ana L.<small>Beaverton · just once</small></p>
              </div>
              <p className="m-text">Moving-out clean, and we got the full deposit back. The landlord asked for their number.</p>
            </li>
          </ul>
        </div>
        <div className="reviews__row wrap" data-row="2">
          <ul className="reviews__track" data-8b-items="" data-8b-copies="1 children">
            <li className="reviews__card m-surface-2">
              <div className="reviews__who">
                <span className="reviews__avatar" aria-hidden="true">J</span>
                <p className="m-text-6">Jess W.<small>St. Johns · every two weeks</small></p>
              </div>
              <p className="m-text">Asked for fragrance-free once, and it has been fragrance-free every visit since. That's the whole review.</p>
            </li>
            <li className="reviews__card m-surface-2">
              <div className="reviews__who">
                <span className="reviews__avatar" aria-hidden="true">R</span>
                <p className="m-text-6">Ravi and Sam<small>Hawthorne · weekly</small></p>
              </div>
              <p className="m-text">The colour-coded cloths sold me. I had never thought about the bathroom cloth touching the kitchen until they said it.</p>
            </li>
            <li className="reviews__card m-surface-2">
              <div className="reviews__who">
                <span className="reviews__avatar" aria-hidden="true">L</span>
                <p className="m-text-6">Linda O.<small>Lake Oswego · monthly</small></p>
              </div>
              <p className="m-text">I flagged the shower glass once. Dev was back the next morning before I'd finished my coffee.</p>
            </li>
            <li className="reviews__card m-surface-2">
              <div className="reviews__who">
                <span className="reviews__avatar" aria-hidden="true">C</span>
                <p className="m-text-6">Chris D.<small>Milwaukie · every two weeks</small></p>
              </div>
              <p className="m-text">Booking takes less time than finding the vacuum used to. The tip goes straight to them, which I like.</p>
            </li>
            <li className="reviews__card m-surface-2">
              <div className="reviews__who">
                <span className="reviews__avatar" aria-hidden="true">N</span>
                <p className="m-text-6">Noor A.<small>Kenton · weekly</small></p>
              </div>
              <p className="m-text">They mop towards the door. I didn't know that was a thing. It's a thing. No footprints.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
