import type { CSSProperties } from 'react';

/** trips: three trip rows: a card with name, boat, times and fare, and two photos beside it (animation: scene:trips) */
export default function Trips() {
  return (
    <section id="trips" className="trips" data-8b-section="trips">
      <div className="trips__panel u-panel">
        <div className="trips__head">
          <h2 className="m-text-3 trips__title" data-8b-motion="lines" data-8b-split="lines">Three ways out of the harbour</h2>
          <div className="trips__aside">
            <p className="m-text">Every trip leaves from Pier 3 on North Quay. Tickets online or at the kiosk on the day; children under four sail free on a lap.</p>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Plan your trip</span>
              <span className="m-btn__icon" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <path d="M6 14 14 6M7 6h7v7" />
                </svg>
              </span>
            </a>
          </div>
        </div>
        <div className="trips__rows" data-8b-items=":scope > .trip" data-8b-fixed="3">
          <article className="trip" style={{ '--trips-div-trip-card-translate-from': "-94%", '--trips-figure-trip-photo-translate-from': "-67%", '--trips-figure-trip-photo-translate-2-from': "-40%", '--trips-div-trip-card-translate-from-m': "-52%", '--trips-figure-trip-photo-translate-from-m': "-38%", '--trips-figure-trip-photo-translate-2-from-m': "-24%" } as CSSProperties}>
            <div className="trip__card m-surface">
              <h3 className="m-text-4">Harbour Loop</h3>
              <p className="m-text-7 trip__line">Fifty minutes round the moorings, under the swing bridge and along the fish quay, with the skipper naming every hull you pass.</p>
              <dl className="trip__facts">
                <div>
                  <dt className="m-text-5">Boat</dt>
                  <dd className="m-text-7">Marigold, open deck</dd>
                </div>
                <div>
                  <dt className="m-text-5">Leaves</dt>
                  <dd className="m-text-7">10:00, 11:30, 13:00, 14:30 and 16:00</dd>
                </div>
              </dl>
              <div className="trip__foot">
                <p className="trip__price">
                  <span className="m-text-4">£16</span>
                  <span className="m-text-7">per adult, £9 per child</span>
                </p>
                {" "}
                <a className="m-link" href="#contact">Book the Loop<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7 6h7v7" /></svg></a>
              </div>
            </div>
            <figure className="trip__photo m-photo">
              <img src="https://images.unsplash.com/photo-1588346540031-bb06f709ddb9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZmlzaCUyMG1hcmtldCUyMHF1YXklMjBib2F0c3xlbnwxfDB8fHwxNzkxNDYyNjk3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=580&amp;q=60" alt="Masts and flags of the fishing fleet crowded along the quay" width="900" height="900" loading="lazy" />
            </figure>
            <figure className="trip__photo m-photo">
              <img src="https://images.unsplash.com/photo-1790875341884-eaf1cddaa836?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y29sb3VyZnVsJTIwZmlzaGluZyUyMGJvYXRzJTIwbW9vcmVkJTIwaGFyYm91cnxlbnwxfDF8fHwxNzkxNDYyNjY3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=440&amp;q=60" alt="Small fishing boats resting on the harbour floor at low tide" width="900" height="900" loading="lazy" />
            </figure>
          </article>
          <article className="trip trip--flip" style={{ '--trips-div-trip-card-translate-from': "94%", '--trips-figure-trip-photo-translate-from': "40%", '--trips-figure-trip-photo-translate-2-from': "67%", '--trips-div-trip-card-translate-from-m': "24%", '--trips-figure-trip-photo-translate-from-m': "38%", '--trips-figure-trip-photo-translate-2-from-m': "52%" } as CSSProperties}>
            <div className="trip__card m-surface">
              <h3 className="m-text-4">Lighthouse &amp; Seals</h3>
              <p className="m-text-7 trip__line">Two hours out past the breakwater to Gull Point Light and the ledges where grey seals haul out. Binoculars on every bench.</p>
              <dl className="trip__facts">
                <div>
                  <dt className="m-text-5">Boat</dt>
                  <dd className="m-text-7">Kittiwake, covered and heated</dd>
                </div>
                <div>
                  <dt className="m-text-5">Leaves</dt>
                  <dd className="m-text-7">10:30 and 14:00</dd>
                </div>
              </dl>
              <div className="trip__foot">
                <p className="trip__price">
                  <span className="m-text-4">£32</span>
                  <span className="m-text-7">per adult, £18 per child</span>
                </p>
                {" "}
                <a className="m-link" href="#contact">Book the Light<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7 6h7v7" /></svg></a>
              </div>
            </div>
            <figure className="trip__photo m-photo">
              <img src="https://images.unsplash.com/photo-1745357796003-66cf3de702b6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bGlnaHRob3VzZSUyMHJvY2t5JTIwcG9pbnQlMjBzZWF8ZW58MXwwfHx8MTc5MTQ2MjY5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=580&amp;q=60" alt="A red and white lighthouse on a cliff above calm blue sea" width="900" height="900" loading="lazy" />
            </figure>
            <figure className="trip__photo m-photo">
              <img src="https://images.unsplash.com/photo-1711216809575-1eeb5d69cbe5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c2VhbHMlMjBseWluZyUyMG9uJTIwcm9ja3N8ZW58MXwwfHx8MTc5MTQ2MjY5NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="Seals lying on weed-covered rocks at low water" width="900" height="900" loading="lazy" />
            </figure>
          </article>
          <article className="trip" style={{ '--trips-div-trip-card-translate-from': "-94%", '--trips-figure-trip-photo-translate-from': "-67%", '--trips-figure-trip-photo-translate-2-from': "-40%", '--trips-div-trip-card-translate-from-m': "-52%", '--trips-figure-trip-photo-translate-from-m': "-38%", '--trips-figure-trip-photo-translate-2-from-m': "-24%" } as CSSProperties}>
            <div className="trip__card m-surface">
              <h3 className="m-text-4">Sundown Sail</h3>
              <p className="m-text-7 trip__line">Ninety minutes under tan sails on the ketch Hesper, timed so the sun drops behind the town while you are out. One drink from the bar included.</p>
              <dl className="trip__facts">
                <div>
                  <dt className="m-text-5">Boat</dt>
                  <dd className="m-text-7">Hesper, twelve guests</dd>
                </div>
                <div>
                  <dt className="m-text-5">Leaves</dt>
                  <dd className="m-text-7">An hour before sunset, Thursday to Sunday</dd>
                </div>
              </dl>
              <div className="trip__foot">
                <p className="trip__price">
                  <span className="m-text-4">£38</span>
                  <span className="m-text-7">per guest, twelve and over</span>
                </p>
                {" "}
                <a className="m-link" href="#contact">Book the Sail<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 14 14 6M7 6h7v7" /></svg></a>
              </div>
            </div>
            <figure className="trip__photo m-photo">
              <img src="https://images.unsplash.com/photo-1660681371349-4a39fea59f4c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Z2FmZiUyMHJpZ2dlZCUyMHNhaWxpbmclMjBib2F0fGVufDF8MHx8fDE3OTE0NjI3MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=590&amp;q=60" alt="A ketch with red sails on a flat evening sea" width="900" height="900" loading="lazy" />
            </figure>
            <figure className="trip__photo m-photo">
              <img src="https://images.unsplash.com/photo-1763815271717-e8d2db8e47f0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZnJpZW5kcyUyMGRyaW5raW5nJTIwb24lMjBib2F0JTIwc3Vuc2V0fGVufDF8MHx8fDE3OTE0NjI3MDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=580&amp;q=60" alt="Passengers on deck watching the sun go down over the islands" width="900" height="900" loading="lazy" />
            </figure>
          </article>
        </div>
      </div>
    </section>
  );
}
