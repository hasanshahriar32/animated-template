/** opening: the opening statement as the h1 on the light grid, with a covers label, a black-and-white photo, the head of grill's note with a booking button, and a second photo (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-second l-rules">
        <div className="l-wrap op-about">
          <p className="op-note m-text-4">62 covers · 14 grills</p>
          <h1 id="opening-title" className="op-statement m-text-5" data-8b-split="words">We are a charcoal house in Ancoats: one grill sunk into every table, cuts aged behind the counter, and nobody rushing you off the coals.</h1>
          <figure className="op-ph op-ph--a" data-8b-motion="rise" data-8b-enter="90%">
            <img fetchPriority="high" src="https://images.unsplash.com/photo-1716732361381-4033d8257ed7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZnJpZW5kcyUyMGVhdGluZyUyMGtvcmVhbiUyMGJhcmJlY3VlfGVufDF8MHx8fDE3OTE0NzExMDJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" alt="Cooks turning skewers over a street grill at night while friends lean in" width="1600" height="1000" />
          </figure>
          <div className="op-text">
            <p className="m-text">Korean barbecue is a meal you cook together. We bring the coals lit, the meat cut and the banchan full; you bring the people and decide when it is ready.</p>
            <p className="op-sign m-text-7">
              <strong>Min-ji Seo</strong>
              <span>Head of grill, at the coals since the car-park days</span>
            </p>
            {" "}
            <a className="m-btn op-go" href="#contact">
              <span className="m-btn__label">Book a table</span>
              <span className="m-btn__plus" aria-hidden="true" />
              <span className="m-btn__heat" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            </a>
          </div>
          <figure className="op-ph op-ph--b" data-8b-motion="rise" data-8b-enter="90%">
            <img srcSet="https://images.unsplash.com/photo-1614119068601-483274e9dcb7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dG9uZ3MlMjBncmlsbGluZyUyMG1lYXQlMjBjbG9zZXVwfGVufDF8MXx8fDE3OTE0NzExMzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60 230w, https://images.unsplash.com/photo-1614119068601-483274e9dcb7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dG9uZ3MlMjBncmlsbGluZyUyMG1lYXQlMjBjbG9zZXVwfGVufDF8MXx8fDE3OTE0NzExMzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60 340w" sizes="(max-width: 767px) 76px, 27vw" src="https://images.unsplash.com/photo-1614119068601-483274e9dcb7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dG9uZ3MlMjBncmlsbGluZyUyMG1lYXQlMjBjbG9zZXVwfGVufDF8MXx8fDE3OTE0NzExMzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="Tongs lifting a seared steak over open flame on a charcoal grill" width="1600" height="2286" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
