/** opening: deep coral first screen: large heading, a lead paragraph, a booking button with the first-class prices, and a tall reformer photo (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="o-second">
        <div className="o-second__text">
          <h1 className="o-second__title m-text-3" id="opening-title">Every class opens with the Hundred.</h1>
          <p className="o-second__lead m-text-6">A hundred beats of the arms, in for five and out for five. By the last count your ribs, belly and back know where the work is, and the next fifty minutes go exactly there.</p>
          <div className="o-second__act">
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Book your first class</span>
            </a>
            {" "}
            <p className="m-text-7">First class £15 · One-to-one intro £45</p>
          </div>
        </div>
        <figure className="o-second__photo">
          <img fetchPriority="high" src="https://images.unsplash.com/photo-1747239202356-764770773c9a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cGlsYXRlcyUyMHJlZm9ybWVyfGVufDF8MXx8fDE3OTE1Njc3NjZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" width="3761" height="5320" alt="A woman in a long side reach on a reformer, one arm lifted towards the ceiling, in a sunlit studio" />
        </figure>
      </div>
    </section>
  );
}
