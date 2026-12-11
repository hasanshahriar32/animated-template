import type { CSSProperties } from 'react';

/** membership: a photo of studio shelves and the open studio offer with price and five benefits */
export default function Membership() {
  return (
    <section id="membership" data-8b-section="membership" aria-labelledby="membership-title">
      <div className="ms-grid cols">
        <figure className="ms-photo">
          <img src="https://images.unsplash.com/photo-1610206349499-c932c3b3aacb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Z2xhemluZyUyMGNlcmFtaWNzfGVufDF8MHx8fDE3OTE0MTQ0NjF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1070&q=60" alt="Studio shelves full of members' unglazed work" width="1600" height="1067" loading="lazy" />
        </figure>
        <div className="ms-body">
          <h2 className="ms-title m-text-2" id="membership-title" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">Open studio membership</h2>
          <p className="m-text-3" data-8b-motion="rise" style={{ '--rise-delay': "0.07s" } as CSSProperties} data-8b-enter="90%">For anyone who has finished a course and cannot stop. Your own shelf, wheel time six days a week and a kiln that fires every Friday.</p>
          <p className="ms-price" data-8b-motion="rise" style={{ '--rise-delay': "0.14s" } as CSSProperties} data-8b-enter="90%">
            <span className="m-text-6">£95</span>
            <span className="m-text-5">a month, no fixed term</span>
          </p>
          <ul className="ms-list" data-8b-items=":scope > li">
            <li data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">
              <span className="m-mark" aria-hidden="true" data-8b-motion="turn">+</span>
              <span className="m-text">Wheel time Tuesday to Sunday, booked online</span>
            </li>
            <li data-8b-motion="rise" style={{ '--rise-delay': "0.07s" } as CSSProperties} data-8b-enter="90%">
              <span className="m-mark" aria-hidden="true" data-8b-motion="turn">+</span>
              <span className="m-text">A shelf of your own for work in progress</span>
            </li>
            <li data-8b-motion="rise" style={{ '--rise-delay': "0.14s" } as CSSProperties} data-8b-enter="90%">
              <span className="m-mark" aria-hidden="true" data-8b-motion="turn">+</span>
              <span className="m-text">12.5 kg of clay a month, more at cost</span>
            </li>
            <li data-8b-motion="rise" style={{ '--rise-delay': "0.21s" } as CSSProperties} data-8b-enter="90%">
              <span className="m-mark" aria-hidden="true" data-8b-motion="turn">+</span>
              <span className="m-text">Bisque and glaze firings for anything that fits the shelf</span>
            </li>
            <li data-8b-motion="rise" style={{ '--rise-delay': "0.28s" } as CSSProperties} data-8b-enter="90%">
              <span className="m-mark" aria-hidden="true" data-8b-motion="turn">+</span>
              <span className="m-text">All four house glazes, plus your own tests</span>
            </li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__fill" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="m-btn__label">Join the waiting list</span>
          </a>
        </div>
      </div>
    </section>
  );
}
