import type { CSSProperties } from 'react';

/** visit: address, hours, phone, email, directions and a square photo behind the counter (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" className="visit">
      <div className="visit__info">
        <h2 className="lockup lockup--flood" data-8b-motion="lockup" data-8b-items=":scope > *">
          <span className="m-text-4">Come to</span>
          <span className="m-text-2">The counter</span>
          <span className="m-text-4">Kelham Island, Sheffield</span>
        </h2>
        <dl className="visit__list">
          <div>
            <dt className="m-text-4">Address</dt>
            <dd className="m-text-6">1 Example Street, Kelham Island, Sheffield S3 0ZZ</dd>
          </div>
          <div>
            <dt className="m-text-4">Hours</dt>
            <dd className="m-text-6">Tue–Sat 8 am – 5 pm, Sun 9 am – 2 pm, closed Monday</dd>
          </div>
          <div>
            <dt className="m-text-4">Phone</dt>
            <dd className="m-text-6">
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>
            </dd>
          </div>
          <div>
            <dt className="m-text-4">Email</dt>
            <dd className="m-text-6">
              <a data-8b-placeholder="email" className="m-link" href="mailto:counter@little-drum.example">counter@little-drum.example</a>
            </dd>
          </div>
        </dl>
        <div className="visit__actions">
          <a data-8b-placeholder="map" className="m-btn-2" href="https://www.google.com/maps/search/?api=1&amp;query=Sheffield">
            <span className="m-btn-2__label">Get directions</span>
          </a>
          {" "}
          <a data-8b-placeholder="email" className="m-link m-text-4" href="mailto:counter@little-drum.example?subject=Wholesale">Wholesale enquiries</a>
        </div>
      </div>
      <div className="visit__side">
        <div className="visit__window">
          <img src="https://images.unsplash.com/photo-1764584503115-3fca2f40700a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y29mZmVlJTIwc2hvcCUyMGNvdW50ZXJ8ZW58MXwwfHx8MTc5MTQ3MTUwOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1090&q=60" alt="Behind the counter on a quiet morning, drinks being made" width="1600" height="1067" loading="lazy" />
        </div>
        <div className="visit__stamp" data-8b-motion="stamp" style={{ '--stamp-rotate-from': "-44deg", '--stamp-rotate-at0_002': "-34deg", '--stamp-rotate-to': "-10deg" } as CSSProperties}>
          <div className="m-stamp">
            <svg className="m-stamp__ring" viewBox="0 0 200 200" aria-hidden="true">
              <defs>
                <path id="ring-visit" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
              </defs>
              <text>
                <textPath href="#ring-visit" textLength="490">Roasting from seven · come and smell it ·</textPath>
              </text>
            </svg>
            <span className="m-stamp__word m-text-7">Thu</span>
          </div>
        </div>
      </div>
    </section>
  );
}
