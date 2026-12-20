/** reviews: six rider reviews in a row that drifts left without end (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews">
      <div className="rv-head">
        <h2 className="m-text-2" data-8b-motion="stepRise" data-8b-enter="90%">Said on the Way Home</h2>
        <p className="m-text-6">4.9 from 3,180 rides rated this year</p>
      </div>
      <div className="rv-row">
        <ul className="rv-track" data-8b-items="" data-8b-copies="1 children">
          <li className="rv-card m-surface">
            <span className="rv-mark" aria-hidden="true" />
            <p className="m-text">“Landed seventy minutes late from Perth at midnight. The driver was standing there with my name as if nothing had happened.”</p>
            <p className="m-text-4">Priya · T4 to Brunswick</p>
          </li>
          <li className="rv-card m-surface">
            <span className="rv-mark" aria-hidden="true" />
            <p className="m-text">“Two car seats already fitted, a fixed price, and our three-year-old asleep before the Bolte Bridge.”</p>
            <p className="m-text-4">Tom and Ana · T2 to Williamstown</p>
          </li>
          <li className="rv-card m-surface">
            <span className="rv-mark" aria-hidden="true" />
            <p className="m-text">“We book every visiting speaker through the account. One invoice, no chasing receipts, no one left at the kerb.”</p>
            <p className="m-text-4">Office manager · Docklands</p>
          </li>
          <li className="rv-card m-surface">
            <span className="rv-mark" aria-hidden="true" />
            <p className="m-text">“A 4:15 am pickup in the rain. The text came the night before and the car was outside at 4:12.”</p>
            <p className="m-text-4">Grace · Carlton to T3</p>
          </li>
          <li className="rv-card m-surface">
            <span className="rv-mark" aria-hidden="true" />
            <p className="m-text">“Booked a day on the Peninsula for my parents. The driver found them the quiet cellar door and waited without a word.”</p>
            <p className="m-text-4">Luca · South Yarra</p>
          </li>
          <li className="rv-card m-surface">
            <span className="rv-mark" aria-hidden="true" />
            <p className="m-text">“Same fare as the quote, to the dollar, on grand final day. That alone keeps me coming back.”</p>
            <p className="m-text-4">Martin · Box Hill to T1</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
