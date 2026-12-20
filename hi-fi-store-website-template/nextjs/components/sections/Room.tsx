import type { CSSProperties } from 'react';

/** room: listening room: heading and lead line, a large photo with a free-hour note, and a booking form (day, system, time chips, name, email) */
export default function Room() {
  return (
    <section id="room" className="section" data-8b-section="room" aria-labelledby="room-title">
      <div className="wrap">
        <div className="rm-head">
          <h2 className="m-text-3" id="room-title">The listening room</h2>
          <p className="m-text-6">A quiet room behind the shop with two systems, a sofa in the sweet spot and the door shut. Book an hour, bring your records and swap anything you like.</p>
        </div>
        <div className="rm-body">
          <div data-8b-motion="rise">
            <div className="rm-panel m-panel">
              <img className="m-photo" src="https://images.unsplash.com/photo-1786501135822-65c1df3703e6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3RlcmVvJTIwcmVjZWl2ZXIlMjB2aW50YWdlfGVufDF8MHx8fDE3OTE0NDU4MzZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1230&amp;q=60" alt="A low shelf of amplifiers, turntables and records between two pairs of loudspeakers" width="1600" height="1028" loading="lazy" />
              {" "}
              <p className="rm-note m-surface-2 m-text-4">Free · sixty minutes · up to three people</p>
            </div>
          </div>
          <form data-8b-placeholder="form" className="rm-form m-surface" action="#" method="post" data-8b-motion="slot" style={{ '--slot-delay': "0s" } as CSSProperties}>
            <h3 className="m-text-5">Book an hour</h3>
            <div className="rm-row">
              <label className="m-field">
                <span className="m-field__label">Day</span>
                <input type="date" name="day" required min="2026-12-03" />
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">System</span>
                <select name="system">
                  <option>Valve system</option>
                  <option>Horn towers</option>
                  <option>Headphone bar</option>
                </select>
              </label>
            </div>
            <fieldset className="rm-times">
              <legend className="m-field__label">Time</legend>
              {" "}
              <div className="rm-chips" data-8b-items="">
                <label className="m-chip">
                  <input type="radio" name="time" defaultValue="11:00" defaultChecked />
                  <span>11:00</span>
                </label>
                {" "}
                <label className="m-chip">
                  <input type="radio" name="time" defaultValue="13:00" />
                  <span>13:00</span>
                </label>
                {" "}
                <label className="m-chip">
                  <input type="radio" name="time" defaultValue="15:00" />
                  <span>15:00</span>
                </label>
                {" "}
                <label className="m-chip">
                  <input type="radio" name="time" defaultValue="17:00" />
                  <span>17:00</span>
                </label>
              </div>
            </fieldset>
            <div className="rm-row">
              <label className="m-field">
                <span className="m-field__label">Name</span>
                <input type="text" name="name" autoComplete="name" required />
              </label>
              {" "}
              <label className="m-field">
                <span className="m-field__label">Email</span>
                <input type="email" name="email" autoComplete="email" required />
              </label>
            </div>
            <p>
              <button className="m-btn-2" type="submit">
                <span className="m-btn__label">Book the hour</span>
                <span className="m-btn__disc" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </span>
              </button>
            </p>
            <p className="rm-done" role="status" hidden>Thank you. We'll email to confirm your hour within a day.</p>
          </form>
        </div>
      </div>
    </section>
  );
}
