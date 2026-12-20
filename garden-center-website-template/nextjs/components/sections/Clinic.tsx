/** clinic: mint panel with a photo, the Saturday plant clinic and three steps */
export default function Clinic() {
  return (
    <section id="clinic" className="cl" data-8b-section="clinic">
      <div className="m-surface-3 cl__panel">
        <figure className="m-photo cl__photo" data-8b-motion="drift">
          <img alt="A hand holding up a large green leaf to the light" loading="lazy" src="https://images.unsplash.com/photo-1652640795601-fbacbee7cea2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bGVhZiUyMGNsb3NlJTIwdXAlMjBoYW5kJTIwcGxhbnQlMjBjYXJlfGVufDF8MXx8fDE3OTE0NzQ3MTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=530&amp;q=60" width="1200" height="1811" />
        </figure>
        <div className="cl__body">
          <h2 className="m-text-3">Bring Us a <span className="m-mark" data-8b-motion="mark" data-8b-enter="82%">Leaf</span>.</h2>
          <p className="m-text-6">Yellowing, spotting, curling or just not right? Every Saturday from ten till one, two of our growers run a free plant clinic at the back of the houseplant house.</p>
          <ol className="cl__steps" data-8b-motion="rise" data-8b-items="" data-8b-enter="86%">
            <li>
              <span className="cl__num" aria-hidden="true">1</span>
              <div>
                <h3 className="m-text-4">Bring a leaf, a photo or the pot</h3>
                <p className="m-text-5">A bagged leaf travels best; a phone photo of the whole plant helps.</p>
              </div>
            </li>
            <li>
              <span className="cl__num" aria-hidden="true">2</span>
              <div>
                <h3 className="m-text-4">A grower looks it over with you</h3>
                <p className="m-text-5">Pests, roots, light and watering, usually in about five minutes.</p>
              </div>
            </li>
            <li>
              <span className="cl__num" aria-hidden="true">3</span>
              <div>
                <h3 className="m-text-4">You leave with a plan</h3>
                <p className="m-text-5">If the fix needs nothing from our shelves, we'll tell you so.</p>
              </div>
            </li>
          </ol>
          {" "}
          <a className="m-btn-3" href="#visit">
            <span className="m-btn-3__label">Book a clinic slot</span>
            <svg className="m-btn-3__icon" viewBox="0 0 20 20" aria-hidden="true">
              <path d="M4 10h11m-4-4 4 4-4 4" />
            </svg>
          </a>
          {" "}
          <p className="m-text-5">No booking needed. A slot just skips the queue.</p>
        </div>
      </div>
    </section>
  );
}
