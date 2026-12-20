import type { CSSProperties } from 'react';

/** visit: a night photo opening from a slit over three address slabs, then hours, directions, access and a trader application form (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" className="g-light" data-8b-section="visit">
      <div className="vi-head l-wrap">
        <h2 className="m-text-2 vi-title">Find the smoke</h2>
      </div>
      <div className="vi-sign l-wrap">
        <figure className="vi-photo">
          <img src="https://images.unsplash.com/photo-1549366970-6b64335a55cb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bmlnaHQlMjBtYXJrZXQlMjBjcm93ZCUyMGZvb2QlMjBzdGFsbHN8ZW58MXwwfHx8MTc5MTQ2Njc2MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1180&q=60" width="1600" height="1067" loading="lazy" alt="Lit market stalls and people in a dark car park at night" />
        </figure>
        <address className="vi-slabs" data-8b-items="">
          <span className="m-slab" style={{ '--visit-span-m-slab-translate-from': "-40vw", '--visit-span-m-slab-rotate-from': "-6deg", '--visit-span-m-slab-translate-from-m': "-50vw" } as CSSProperties}>Lot 9</span>
          <span className="m-slab" style={{ '--visit-span-m-slab-translate-from': "40vw", '--visit-span-m-slab-rotate-from': "6deg", '--visit-span-m-slab-translate-from-m': "50vw" } as CSSProperties}>Arches Road</span>
          <span className="m-slab" style={{ '--visit-span-m-slab-translate-from': "-40vw", '--visit-span-m-slab-rotate-from': "-6deg", '--visit-span-m-slab-translate-from-m': "-50vw" } as CSSProperties}>Under the viaduct</span>
        </address>
      </div>
      <div className="vi-grid l-wrap">
        <dl className="vi-info">
          <div>
            <dt className="m-text-4">Hours</dt>
            <dd className="m-text">Friday 5pm–midnight<br />Saturday 5pm–midnight<br />Sunday 4pm–10pm</dd>
          </div>
          <div>
            <dt className="m-text-4">Getting here</dt>
            <dd className="m-text">Trains to Arches Road station, two minutes on foot. Buses 12, 40 and 86 stop at the gate. Bike racks by the arches.</dd>
          </div>
          <div>
            <dt className="m-text-4">Access</dt>
            <dd className="m-text">Step-free throughout, accessible toilets beside the bar and a quiet bench under arch 3.</dd>
          </div>
        </dl>
        <form data-8b-placeholder="form" id="trade" className="vi-form g-dark">
          <h3 className="m-text-3">Cook with us</h3>
          <p className="m-text vi-form-lede">Tell us what you cook. New traders get a Thursday trial and a pitch for a month.</p>
          <div className="m-field">
            <label className="m-field__label" htmlFor="tr-name">Your name</label>
            <input className="m-field__control" id="tr-name" name="name" type="text" autoComplete="name" required />
          </div>
          <div className="m-field">
            <label className="m-field__label" htmlFor="tr-mail">E-mail</label>
            <input className="m-field__control" id="tr-mail" name="email" type="email" autoComplete="email" required />
          </div>
          <div className="m-field">
            <label className="m-field__label" htmlFor="tr-kind">Kind of stall</label>
            <select className="m-field__control" id="tr-kind" name="kind">
              <option>Hot food</option>
              <option>Sweet</option>
              <option>Drinks</option>
            </select>
          </div>
          <div className="m-field">
            <label className="m-field__label" htmlFor="tr-dish">What do you cook?</label>
            <textarea className="m-field__control" id="tr-dish" name="dish" rows={4} required />
          </div>
          {" "}
          <button className="m-btn-3" type="submit">
            <span className="m-btn__label">Send application</span>
          </button>
          {" "}
          <p className="m-text vi-status" role="status" aria-live="polite" data-ok="Thanks. We read every application on Monday and reply within a week." data-error="Please add your name, a valid e-mail and what you cook." />
        </form>
      </div>
    </section>
  );
}
