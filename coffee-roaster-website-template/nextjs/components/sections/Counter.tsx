/** counter: a drinks board of seven rows that fans open, and a photo of the counter (animation: scene:counter) */
export default function Counter() {
  return (
    <section id="counter" data-8b-section="counter" className="counter">
      <div className="counter__board">
        <h2 className="lockup lockup--flood lockup--left" data-8b-motion="lockup" data-8b-items=":scope > *">
          <span className="m-text-4">At the</span>
          <span className="m-text-2">Counter</span>
          <span className="m-text-4">Espresso, filter and cake</span>
        </h2>
        <ul className="counter__list" data-8b-items=":scope > li" data-8b-fixed="7">
          <li className="counter__row">
            <p className="counter__in">
              <span className="m-text-6">Espresso</span>
              <span className="m-text-5">2.40</span>
            </p>
          </li>
          <li className="counter__row">
            <p className="counter__in">
              <span className="m-text-6">Macchiato</span>
              <span className="m-text-5">2.60</span>
            </p>
          </li>
          <li className="counter__row">
            <p className="counter__in">
              <span className="m-text-6">Flat white</span>
              <span className="m-text-5">3.30</span>
            </p>
          </li>
          <li className="counter__row">
            <p className="counter__in">
              <span className="m-text-6">Filter of the week</span>
              <span className="m-text-5">3.10</span>
            </p>
          </li>
          <li className="counter__row">
            <p className="counter__in">
              <span className="m-text-6">Batch brew, free top-up</span>
              <span className="m-text-5">2.80</span>
            </p>
          </li>
          <li className="counter__row">
            <p className="counter__in">
              <span className="m-text-6">Iced filter</span>
              <span className="m-text-5">3.40</span>
            </p>
          </li>
          <li className="counter__row">
            <p className="counter__in">
              <span className="m-text-6">Cake of the day</span>
              <span className="m-text-5">3.00</span>
            </p>
          </li>
        </ul>
        <p className="counter__note m-text">Oat milk at no extra cost. Every drink uses this week's roast, and any bag on the shelf can be brewed as a filter while you choose.</p>
      </div>
      <figure className="counter__photo">
        <img src="https://images.unsplash.com/photo-1595475038705-1af15f928681?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8YmFyaXN0YSUyMHBvcnRyYWl0fGVufDF8MHx8fDE3OTE1Njc3OTZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1140&q=60" alt="Pour-overs being made at a white tiled counter" width="1600" height="1067" loading="lazy" />
        {" "}
        <figcaption className="m-text-4">Six seats at the counter, two outside on the bench.</figcaption>
      </figure>
    </section>
  );
}
