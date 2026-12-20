/** handover: four handover places as stacked cards with a photo each (demo: arrivals hall, hotel forecourt, driveway, station) (animation: scene:handover-settle) */
export default function Handover() {
  return (
    <section id="handover" data-8b-section="handover" aria-labelledby="handover-title">
      <div className="handover__head">
        <h2 className="m-text-4" id="handover-title" data-8b-motion="light" data-8b-split="words">Where we hand you the keys</h2>
        <p className="m-text handover__intro">Name the place and the minute. A driver from the desk brings the car, walks you round it and leaves with the paperwork done.</p>
      </div>
      <ol className="handover__list" data-8b-items="" data-8b-fixed="4">
        <li className="m-surface handover__item">
          <div className="handover__text">
            <div className="handover__row">
              <h3 className="m-text-6">Arrivals hall</h3>
              <span className="m-badge">On landing</span>
            </div>
            <p className="m-text handover__desc">Geneva Airport, Swiss or French side. We follow your flight, meet you by the arrivals board, and the car waits ninety seconds from the door.</p>
          </div>
          <figure className="handover__photo">
            <img src="https://images.unsplash.com/photo-1561380263-46623ae537fb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YWlycG9ydCUyMGFycml2YWxzJTIwY2FyJTIwcGlja3VwfGVufDF8MHx8fDE3OTE0NjI2NDR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=890&amp;q=60" alt="The departures and arrivals road beside a glass airport terminal" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
        <li className="m-surface handover__item">
          <div className="handover__text">
            <div className="handover__row">
              <h3 className="m-text-6">Hotel forecourt</h3>
              <span className="m-badge">Before breakfast</span>
            </div>
            <p className="m-text handover__desc">Parked under the canopy with the keys at the concierge desk, the seat set to the height you gave us when you booked.</p>
          </div>
          <figure className="handover__photo">
            <img src="https://images.unsplash.com/photo-1633767319640-d8f5b923aa42?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8aG90ZWwlMjBlbnRyYW5jZSUyMG5pZ2h0JTIwY2FyfGVufDF8MHx8fDE3OTE0NjI2NDZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=950&amp;q=60" alt="A dark saloon parked under the lit canopy of a hotel entrance at night" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
        <li className="m-surface handover__item">
          <div className="handover__text">
            <div className="handover__row">
              <h3 className="m-text-6">Your driveway</h3>
              <span className="m-badge">To the minute</span>
            </div>
            <p className="m-text handover__desc">Delivered at seven so you leave at a quarter past. When you are back, leave the key in the house and we take the car away.</p>
          </div>
          <figure className="handover__photo">
            <img src="https://images.unsplash.com/photo-1766848834880-59e1632d92a8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bW9kZXJuJTIwaG91c2UlMjBkcml2ZXdheSUyMGNhcnxlbnwxfDB8fHwxNzkxNDYyNjQ4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=840&amp;q=60" alt="A modern white house with a car parked under its carport" width="1600" height="1131" loading="lazy" />
          </figure>
        </li>
        <li className="m-surface handover__item">
          <div className="handover__text">
            <div className="handover__row">
              <h3 className="m-text-6">The station</h3>
              <span className="m-badge">Off the train</span>
            </div>
            <p className="m-text handover__desc">Geneva Cornavin, Lausanne and Montreux. Step off the train, walk to the taxi rank and look for the driver with your name.</p>
          </div>
          <figure className="handover__photo">
            <img src="https://images.unsplash.com/photo-1598881298757-0724dc0f905a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dHJhaW4lMjBzdGF0aW9uJTIwY2FyJTIwbmlnaHR8ZW58MXwwfHx8MTc5MTQ2MjY0OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=900&amp;q=60" alt="A train waiting at a quiet station platform at night" width="1600" height="1064" loading="lazy" />
          </figure>
        </li>
      </ol>
    </section>
  );
}
