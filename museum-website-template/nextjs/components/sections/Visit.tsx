import type { CSSProperties } from 'react';

/** visit: visiting information in a two-by-two table beside a gallery photo that narrows into its column (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit">
      <figure className="vs-photo">
        <img src="https://images.unsplash.com/photo-1764097879371-0ab2e29588b1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bXVzZXVtJTIwaW50ZXJpb3IlMjBoYWxsfGVufDF8MHx8fDE3OTE0NTU2MjF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1280&amp;q=60" alt="A long museum gallery under an arched roof, lined with glass cabinets" width="1600" height="1067" loading="lazy" />
      </figure>
      <div className="vs-body">
        <h2 className="m-text-4">Free, Tuesday to Sunday.</h2>
        <div className="vs-table" data-8b-items=":scope > .vs-col">
          <div className="vs-col" style={{ '--visit-div-vs-col-translate-from-2': "50px" } as CSSProperties}>
            <h3 className="m-text-2">Opening times</h3>
            <p className="m-text">Tuesday to Sunday, 10:00 to 17:30. Last entry 17:00. Closed on Mondays, 24 to 26 December and 1 January.</p>
          </div>
          <div className="vs-col" style={{ '--visit-div-vs-col-translate-from-2': "70px" } as CSSProperties}>
            <h3 className="m-text-2">Admission</h3>
            <p className="m-text">The six halls are free. The Colour of Flight is £9; drawer tours £8; Lates £12. Members go free to all three.</p>
          </div>
          <div className="vs-col" style={{ '--visit-div-vs-col-translate-from-2': "90px" } as CSSProperties}>
            <h3 className="m-text-2">Getting here</h3>
            <p className="m-text">1 Example Street, Kingsbridge KB1 0ZZ. Six minutes’ walk from Kingsbridge station; buses 12 and 14 stop outside. Bike racks by the east door.</p>
          </div>
          <div className="vs-col" style={{ '--visit-div-vs-col-translate-from-2': "110px" } as CSSProperties}>
            <h3 className="m-text-2">Access</h3>
            <p className="m-text">Step-free throughout, lifts to every floor, wheelchairs to borrow. Quiet mornings on the first Sunday of the month, 10:00 to 12:00.</p>
          </div>
        </div>
        <div className="vs-act">
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__icon" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M8 3v10M3 8h10" />
              </svg>
            </span>
            <span className="m-btn-2__label">Book a free ticket</span>
          </a>
          {" "}
          <a data-8b-placeholder="map" className="m-btn" href="https://www.openstreetmap.org/">
            <span className="m-btn__icon" aria-hidden="true">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </span>
            <span className="m-btn__label">Open the map</span>
          </a>
        </div>
      </div>
    </section>
  );
}
