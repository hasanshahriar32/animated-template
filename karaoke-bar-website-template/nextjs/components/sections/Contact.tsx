import type { CSSProperties } from 'react';

/** contact: booking form with three photo columns above it and the address, hours, phone and email beside it (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct-head">
        <h2 className="m-text-3" data-8b-motion="sing" data-8b-split="words" data-sing-from="color-4">Book a room</h2>
        <p className="m-text-5">Pick a night and a room size. We confirm by email within the hour and hold your room for fifteen minutes past your start time.</p>
      </div>
      <div className="ct-levels" data-8b-items="" data-8b-fixed="3">
        <figure className="ct-col" style={{ '--contact-figure-ct-col-clippath-at20': "38%", '--contact-figure-ct-col-clippath-at40': "66%", '--contact-figure-ct-col-clippath-at60': "22%", '--contact-figure-ct-col-clippath-at80': "48%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1768854092740-6c7057311eac?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c2luZ2VyJTIwZHJhbWF0aWMlMjByZWQlMjBsaWdodGluZ3xlbnwxfDF8fHwxNzkxNDY3NTU5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" alt="A woman stands in front of a round red spotlight" width="1280" height="1600" loading="lazy" />
        </figure>
        <figure className="ct-col" style={{ '--contact-figure-ct-col-clippath-at20': "62%", '--contact-figure-ct-col-clippath-at40': "18%", '--contact-figure-ct-col-clippath-at60': "54%", '--contact-figure-ct-col-clippath-at80': "12%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1669181339677-0f646762be03?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bWljcm9waG9uZSUyMHN0YWdlJTIwc3BvdGxpZ2h0fGVufDF8MXx8fDE3OTE0Njc1NTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=390&amp;q=60" alt="A microphone on a stand in golden stage haze" width="900" height="1600" loading="lazy" />
        </figure>
        <figure className="ct-col" style={{ '--contact-figure-ct-col-clippath-at20': "26%", '--contact-figure-ct-col-clippath-at40': "50%", '--contact-figure-ct-col-clippath-at60': "8%", '--contact-figure-ct-col-clippath-at80': "34%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1749988674009-515a57954bc2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGR1ZXQlMjBzaW5naW5nJTIwbWljcm9waG9uZXN8ZW58MXwwfHx8MTc5MTQ2NzU4Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=750&amp;q=60" alt="Close-up of two microphones ready for the next singer" width="1600" height="1067" loading="lazy" />
        </figure>
      </div>
      <div className="ct-grid">
        <div className="ct-visit">
          <dl className="m-text">
            <dt className="m-text-4">Find us</dt>
            <dd>1 Example Street, Leeds LS1 0ZZ</dd>
            <dt className="m-text-4">Open</dt>
            <dd>Mon–Thu 5pm–1am · Fri–Sat 3pm–3am · Sun 3pm–midnight</dd>
            <dt className="m-text-4">Call</dt>
            <dd>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
            </dd>
            <dt className="m-text-4">Write</dt>
            <dd>
              <a data-8b-placeholder="email" className="m-link" href="mailto:bookings@key-change.example">bookings@key-change.example</a>
            </dd>
          </dl>
        </div>
        <form data-8b-placeholder="form" className="ct-form" action="#">
          <label className="m-field">
            <span className="m-field__label">Your name</span>
            <input className="m-field__control" type="text" name="name" autoComplete="name" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Email</span>
            <input className="m-field__control" type="email" name="email" autoComplete="email" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Phone</span>
            <input className="m-field__control" type="tel" name="phone" autoComplete="tel" />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Date</span>
            <input className="m-field__control" type="date" name="date" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Start time</span>
            <select className="m-field__control" name="time" defaultValue="8pm">
              <option>5pm</option>
              <option>6pm</option>
              <option>7pm</option>
              <option>8pm</option>
              <option>9pm</option>
              <option>10pm</option>
              <option>11pm</option>
              <option>Midnight</option>
            </select>
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Room</span>
            <select className="m-field__control" name="room" defaultValue="The Velvet, 6–12">
              <option>The Booth, 2–5</option>
              <option>The Velvet, 6–12</option>
              <option>The Neon, 8–14</option>
              <option>The Ballroom, 14–30</option>
            </select>
          </label>
          {" "}
          <label className="m-field ct-wide">
            <span className="m-field__label">Anything we should know</span>
            <textarea className="m-field__control" name="notes" rows={4} />
          </label>
          {" "}
          <div className="ct-send ct-wide">
            <button className="m-btn" type="submit">
              <span className="m-btn__label">Request a booking</span>
            </button>
            {" "}
            <p className="m-text-4 ct-status" role="status" hidden>Thanks. We’ll confirm by email within the hour.</p>
            {" "}
            <template className="ct-error" dangerouslySetInnerHTML={{ __html: "<span>Please add your name, an email address and a date.</span>" }} />
          </div>
        </form>
      </div>
    </section>
  );
}
