/** clinics: photo, four dated clinics for visiting riders, three hire rates and a button */
export default function Clinics() {
  return (
    <section id="clinics" data-8b-section="clinics" aria-labelledby="clinics-title">
      <div className="cl__plate" data-8b-motion="plate">
        <img src="https://images.unsplash.com/photo-1559295928-6964f905e9c7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c2hvdyUyMGp1bXBpbmclMjBob3JzZXxlbnwxfDB8fHwxNzkxNTUyNzY4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A horse clears a white fence during a jumping round" width="1600" height="900" loading="lazy" />
      </div>
      <div className="cl__body">
        <h2 className="m-text-3" id="clinics-title" data-8b-motion="rise">Visiting Riders</h2>
        <p className="m-text-4 cl__lead" data-8b-motion="rise">Bring your own horse to a clinic, hire an arena by the hour, or book a day on the beach permit.</p>
        <ul className="cl__list" data-8b-items="">
          <li className="cl__row" data-8b-motion="rise">
            <span className="cl__rule" data-8b-motion="rule" data-8b-enter="90%" />
            <p className="m-text-5 cl__date">Sat 17 October</p>
            <h3 className="cl__title">Polework for balance</h3>
            <p className="m-text-7 cl__info">With Hannah Reeve · own horse · £45</p>
          </li>
          <li className="cl__row" data-8b-motion="rise">
            <span className="cl__rule" data-8b-motion="rule" data-8b-enter="90%" />
            <p className="m-text-5 cl__date">Sun 1 November</p>
            <h3 className="cl__title">Rhythm and contact on the flat</h3>
            <p className="m-text-7 cl__info">Dressage clinic · own horse · £60</p>
          </li>
          <li className="cl__row" data-8b-motion="rise">
            <span className="cl__rule" data-8b-motion="rule" data-8b-enter="90%" />
            <p className="m-text-5 cl__date">Sat 14 November</p>
            <h3 className="cl__title">Beach fitness morning</h3>
            <p className="m-text-7 cl__info">Guided strand ride for visiting horses · £40</p>
          </li>
          <li className="cl__row" data-8b-motion="rise">
            <span className="cl__rule" data-8b-motion="rule" data-8b-enter="90%" />
            <p className="m-text-5 cl__date">Sun 29 November</p>
            <h3 className="cl__title">Grid work over small fences</h3>
            <p className="m-text-7 cl__info">Show-jumping clinic · own horse · £55</p>
          </li>
        </ul>
        <dl className="cl__hire">
          <div>
            <dt className="m-text-5">Indoor school</dt>
            <dd className="m-text-7">£30 an hour</dd>
          </div>
          <div>
            <dt className="m-text-5">Outdoor arena</dt>
            <dd className="m-text-7">£20 an hour</dd>
          </div>
          <div>
            <dt className="m-text-5">Beach permit day</dt>
            <dd className="m-text-7">£15 a horse</dd>
          </div>
        </dl>
        {" "}
        <a className="m-btn-3 cl__cta" href="#contact">
          <span className="m-btn-3__label">Enquire about a clinic</span>
        </a>
      </div>
    </section>
  );
}
