/** opening: two screens over one night-road photo: headline, intro and a booking form; then a statement with the founding year and three small photos (animation: scene:opening-beam) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title" data-8b-box="opening">
      <div className="opening__track">
        <div className="opening__media">
          <div className="opening__settle">
            <div className="opening__drift">
              <img className="opening__photo" src="https://images.unsplash.com/photo-1762769665979-52caeade14a1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8bG9uZyUyMGV4cG9zdXJlJTIwY2FyJTIwaGVhZGxpZ2h0cyUyMG1vdW50YWluJTIwcm9hZCUyMG5pZ2h0fGVufDF8MHx8fDE3OTE0NjI2MDR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A single light trail curving along a dark mountain road under snowy peaks at night" width="1600" height="900" fetchPriority="high" />
            </div>
          </div>
        </div>
      </div>
      <div className="opening__first">
        <div className="opening__intro">
          <div className="opening__rise">
            <h1 className="m-text-2" id="opening-title">The long way round, in the right car.</h1>
          </div>
          <p className="m-text opening__lede">Premium car rental from Geneva. We bring the car to the arrivals hall, your hotel or your door, and collect it wherever the trip ends.</p>
        </div>
        <form data-8b-placeholder="form" className="m-surface opening__book" id="booking" action="#booking" method="post">
          <span className="opening__glint" aria-hidden="true" />
          {" "}
          <p className="m-text-8 opening__tag"><span className="opening__dot" aria-hidden="true" />Cars free this week</p>
          <h2 className="m-text-4">Where does the trip begin?</h2>
          <div className="opening__fields">
            <div className="m-field">
              <label className="m-field__label" htmlFor="book-place">Pick-up place</label>
              {" "}
              <select className="m-field__input" id="book-place" name="place" required>
                {" "}
                <option value="airport">Geneva Airport, arrivals</option>
                {" "}
                <option value="hotel">A hotel in Geneva</option>
                {" "}
                <option value="home">My address</option>
                {" "}
                <option value="riviera">Lausanne or Montreux</option>
                {" "}
                <option value="mountains">Chamonix or Verbier</option>
                {" "}
              </select>
            </div>
            <div className="m-field">
              <label className="m-field__label" htmlFor="book-date">Day of pick-up</label>
              {" "}
              <input className="m-field__input" id="book-date" name="date" type="date" required min="2026-12-04" />
            </div>
            <div className="m-field">
              <label className="m-field__label" htmlFor="book-mail">E-mail</label>
              {" "}
              <input className="m-field__input" id="book-mail" name="email" type="email" autoComplete="email" placeholder="name@example.com" required />
            </div>
          </div>
          <div className="opening__foot">
            <p className="m-text-7">We reply within the hour with the cars free that day.</p>
            {" "}
            <button className="m-iconbtn" type="submit" aria-label="Check the cars free that day">
              <svg className="m-iconbtn__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </button>
          </div>
          <p className="m-text-7 opening__status" role="status" data-sent="Thank you. The desk will write within the hour with the cars free on that day." data-missing="Please choose a day and give an e-mail address so we can reply." />
        </form>
      </div>
      <div className="opening__second">
        <p className="m-text-3 opening__statement" data-8b-split="words">Velmont keeps twenty-two cars we would choose for ourselves, and brings each one to wherever your trip begins: the arrivals hall, a hotel forecourt, your own driveway. Fuelled or charged, the vignette on the glass, the route in the screen.</p>
        <div className="opening__below">
          <div className="opening__since">
            <svg viewBox="0 0 44 44" aria-hidden="true">
              <circle cx="22" cy="22" r="20" />
              <path d="M2 22h40M22 2c6 6 6 34 0 40M22 2c-6 6-6 34 0 40" />
            </svg>
            {" "}
            <p className="m-text-8">Since 2014 in Geneva</p>
            <p className="m-text-7">Delivered across Geneva, Vaud, the Valais and Haute-Savoie, seven days a week.</p>
          </div>
          <div className="opening__cluster" data-8b-items="" data-8b-fixed="3">
            <figure className="opening__shot-1">
              <img src="https://images.unsplash.com/photo-1547306220-c0ab7aba52b1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2FyJTIwaW50ZXJpb3IlMjBzdGVlcmluZyUyMHdoZWVsJTIwbGVhdGhlcnxlbnwxfDB8fHwxNzkxNDYyNjA1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" alt="A dark steering wheel and dashboard seen from the driver's seat" width="1600" height="1067" loading="lazy" />
            </figure>
            <figure className="opening__shot-2">
              <img src="https://images.unsplash.com/photo-1608564697071-ddf911d81370?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8aGFuZCUyMGhvbGRpbmclMjBjYXIlMjBrZXklMjBmb2J8ZW58MXwwfHx8MTc5MTQ2Mjg5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=300&amp;q=60" alt="A hand holding a car key in front of a glowing red tail light" width="1600" height="1067" loading="lazy" />
            </figure>
            <figure className="opening__shot-3">
              <img src="https://images.unsplash.com/photo-1516741209949-469839d78f00?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bW91bnRhaW4lMjByb2FkJTIwc3dpdGNoYmFjayUyMGFlcmlhbHxlbnwxfDB8fHwxNzkxNDYyNjA4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=200&amp;q=60" alt="Hairpin bends of a mountain pass seen from above" width="1600" height="1199" loading="lazy" />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
