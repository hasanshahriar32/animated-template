/** the-shop: a photo of the shopfront, a lead, opening hours for three day groups and the address with a directions link */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="the-shop" aria-labelledby="visit-title">
      <div className="visit-grid">
        <div className="m-capsule-2 visit-photo" data-8b-motion="capsuleIn">
          <img src="https://images.unsplash.com/photo-1791297973158-d3a61303e391?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2hpbGRyZW4lMjBjbG90aGluZyUyMHN0b3JlfGVufDF8MHx8fDE3OTE0NjI0Njh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=760&q=60" alt="A narrow shopfront painted yellow with children's coats in the window, on a wet street" width="7728" height="5152" loading="lazy" />
        </div>
        <div className="visit-copy">
          <h2 id="visit-title" className="m-text-3">The shop on Example Street</h2>
          <p className="m-text-5 visit-lead" data-8b-motion="inkFill" data-8b-split="words">A narrow yellow shop in the North Laine, with a fitting room big enough for a buggy, a height chart on the door and a basket of patches by the till.</p>
          <dl className="visit-week" data-8b-items="">
            <div className="visit-row">
              <dt className="m-text-6">Monday to Friday</dt>
              <dd>
                <span className="m-chip" data-8b-motion="roll" data-8b-enter="90%">9:30 – 17:30</span>
              </dd>
            </div>
            <div className="visit-row">
              <dt className="m-text-6">Saturday</dt>
              <dd>
                <span className="m-chip" data-8b-motion="roll" data-8b-enter="90%">9:00 – 18:00</span>
              </dd>
              <dd className="m-text visit-row__note">Story morning at half past ten, with juice.</dd>
            </div>
            <div className="visit-row">
              <dt className="m-text-6">Sunday</dt>
              <dd>
                <span className="m-chip" data-8b-motion="roll" data-8b-enter="90%">11:00 – 16:00</span>
              </dd>
            </div>
          </dl>
          <p className="visit-address">
            <span className="m-text">1 Example Street, Brighton BN1 0ZZ</span>
            <a data-8b-placeholder="map" className="m-link" href="https://www.google.com/maps/search/?api=1&amp;query=Brighton">Get directions</a>
          </p>
        </div>
      </div>
    </section>
  );
}
