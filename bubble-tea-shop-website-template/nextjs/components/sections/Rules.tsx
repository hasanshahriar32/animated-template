/** rules: House rules on a blue band with a scalloped hem and four white cards (animation: scene:rules) */
export default function Rules() {
  return (
    <section id="rules" data-8b-section="rules" aria-labelledby="rules-title">
      <div className="rules__top" aria-hidden="true" />
      <div className="rules__band">
        <h2 className="rules__title m-text-2" id="rules-title">House rules</h2>
        <ul className="rules__cards" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="rules__card m-surface">
            <h3 className="m-text-4">Tea, not powder</h3>
            <p className="m-text">Every base is brewed from loose leaf in small pots, and a pot that turns two hours old is poured away.</p>
          </li>
          <li className="rules__card m-surface">
            <h3 className="m-text-4">Pearls die young</h3>
            <p className="m-text">Cooked in small batches through the day and binned at two hours, cooked or not. No exceptions on a busy Saturday.</p>
          </li>
          <li className="rules__card m-surface">
            <h3 className="m-text-4">Your sweetness, your call</h3>
            <p className="m-text">We will tell you how we like it, then make it exactly how you asked. Zero sugar is a real option here.</p>
          </li>
          <li className="rules__card m-surface">
            <h3 className="m-text-4">Bring the cup back</h3>
            <p className="m-text">Any clean cup up to 700 ml gets 50p off, and our own glass cups come with a free first refill.</p>
          </li>
        </ul>
      </div>
      <div className="rules__hem" aria-hidden="true" />
    </section>
  );
}
