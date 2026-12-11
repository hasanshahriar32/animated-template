import type { CSSProperties } from 'react';

/** run-clubs: weekly free group runs: a photo and a list of six cities, each with a meeting point and a start time */
export default function Clubs() {
  return (
    <section id="clubs" className="l-panel m-surface" data-8b-section="run-clubs">
      <div className="m-notch">
        <h2 className="m-text-2" data-8b-motion="stretch">Sunday<br />clubs</h2>
      </div>
      <div className="cl-grid l-panel__body">
        <figure className="cl-photo">
          <img src="https://images.unsplash.com/photo-1750089440313-5c6d8b5248e0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d29tYW4lMjBqb2dnaW5nJTIwcGFyayUyMG1vcm5pbmd8ZW58MXwwfHx8MTc5MTIzMjM3M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=780&q=60" alt="Runner on a waterfront path with city towers behind" width="6000" height="4000" loading="lazy" />
        </figure>
        <div>
          <p className="cl-lead m-text-5">Once a week the app goes outside. Free group runs at an easy pace, a coach at the front and coffee at the end.</p>
          <ul className="cl-list" data-8b-items=":scope > li">
            <li>
              <h3 className="m-text-3">London</h3>
              <p className="m-text">Southbank, by the riverside steps</p>
              <span className="m-badge" data-8b-motion="drop" style={{ '--drop-rotate-from': "28deg" } as CSSProperties}>08:30</span>
            </li>
            <li>
              <h3 className="m-text-3">Berlin</h3>
              <p className="m-text">Tempelhofer Feld, north gate</p>
              <span className="m-badge" data-8b-motion="drop" style={{ '--drop-rotate-from': "-28deg" } as CSSProperties}>09:00</span>
            </li>
            <li>
              <h3 className="m-text-3">Lisbon</h3>
              <p className="m-text">Belém, the lawn by the tower</p>
              <span className="m-badge" data-8b-motion="drop" style={{ '--drop-rotate-from': "28deg" } as CSSProperties}>08:00</span>
            </li>
            <li>
              <h3 className="m-text-3">Toronto</h3>
              <p className="m-text">Trillium Park, lake entrance</p>
              <span className="m-badge" data-8b-motion="drop" style={{ '--drop-rotate-from': "-28deg" } as CSSProperties}>09:30</span>
            </li>
            <li>
              <h3 className="m-text-3">Melbourne</h3>
              <p className="m-text">The Tan, Anderson Street gate</p>
              <span className="m-badge" data-8b-motion="drop" style={{ '--drop-rotate-from': "28deg" } as CSSProperties}>07:30</span>
            </li>
            <li>
              <h3 className="m-text-3">Austin</h3>
              <p className="m-text">Lady Bird Lake, Zilker side</p>
              <span className="m-badge" data-8b-motion="drop" style={{ '--drop-rotate-from': "-28deg" } as CSSProperties}>07:00</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
