import type { CSSProperties } from 'react';

/** contact: booking text with phone, email, workshop address and opening hours beside a survey form, and four photos rising along the bottom (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-top">
        <div className="ct-info">
          <h2 className="m-text-3" id="contact-title">Book a free survey</h2>
          <p className="m-text">One of us comes round with a tape, a laser and a box of samples. An hour later you know what is possible and roughly what it costs; the written quote follows within five working days.</p>
          <dl className="ct-details">
            <dt className="m-text-4">Phone</dt>
            <dd>
              <a data-8b-placeholder="phone" href="tel:+441140000000">0114 000 0000</a>
            </dd>
            <dt className="m-text-4">Email</dt>
            <dd>
              <a data-8b-placeholder="email" href="mailto:hello@lintel.example">hello@lintel.example</a>
            </dd>
            <dt className="m-text-4">Workshop</dt>
            <dd>Unit 1, Example Works, Sheffield S1 0ZZ</dd>
            <dt className="m-text-4">Open</dt>
            <dd>Monday to Friday 8:00–17:30, Saturday 9:00–13:00</dd>
          </dl>
        </div>
        <form data-8b-placeholder="form" className="m-surface ct-form" action="#" method="post" data-8b-items="">
          <label className="m-field">
            <span className="m-field__label">Your name</span>
            <input className="m-field__control" type="text" name="name" autoComplete="name" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Phone</span>
            <input className="m-field__control" type="tel" name="phone" autoComplete="tel" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Postcode</span>
            <input className="m-field__control" type="text" name="postcode" autoComplete="postal-code" />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">What needs replacing</span>
            <select className="m-field__control" name="job">
              <option>Windows</option>
              <option>Doors</option>
              <option>Windows and doors</option>
              <option>Roof lights</option>
              <option>Not sure yet</option>
            </select>
          </label>
          {" "}
          <label className="m-field ct-wide">
            <span className="m-field__label">Anything we should know</span>
            <textarea className="m-field__control" name="message" rows={3} />
          </label>
          {" "}
          <div className="ct-send ct-wide">
            <button className="m-btn-2" type="submit">
              <span className="m-btn-2__label">Request a survey</span>
              <span className="m-btn-2__mark" aria-hidden="true" />
            </button>
            {" "}
            <p className="m-text-7">We reply within one working day.</p>
          </div>
        </form>
      </div>
      <ul className="ct-photos" data-8b-items="" data-8b-fixed="4">
        <li className="m-photo ct-photo" style={{ '--contact-li-m-photo-translate-from-2': "70%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1581578731256-de834a1fc8af?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d2luZG93JTIwaW5zdGFsbGF0aW9uJTIwd29ya2VyfGVufDF8MHx8fDE3OTE0NjY1Mjd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=510&amp;q=60" alt="A fitter adjusting a newly hung window in a pale green room" width="4096" height="2731" loading="lazy" />
        </li>
        <li className="m-photo ct-photo" style={{ '--contact-li-m-photo-translate-from-2': "45%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1616769619855-9e642faaa706?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZG9vciUyMGhhbmRsZSUyMGRldGFpbHxlbnwxfDF8fHwxNzkxNDY2NTI5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=360&amp;q=60" alt="A brass lever on a black panelled door" width="3024" height="4032" loading="lazy" />
        </li>
        <li className="m-photo ct-photo" style={{ '--contact-li-m-photo-translate-from-2': "90%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1748027869634-fc2e545cfb0c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d2luZG93JTIwaW5zdGFsbGF0aW9uJTIwd29ya2VyfGVufDF8MHx8fDE3OTE0NjY1Mjd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=740&amp;q=60" alt="A fitter in a hard hat checking a glazed door frame" width="3667" height="2000" loading="lazy" />
        </li>
        <li className="m-photo ct-photo" style={{ '--contact-li-m-photo-translate-from-2': "60%" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1780168009592-8509bf2fa915?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d2hpdGUlMjB3aW5kb3clMjBmcmFtZSUyMHBsYW50c3xlbnwxfDF8fHwxNzkxNDY2NTMwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=350&amp;q=60" alt="A tall white window with open shutters in a grey wall" width="3455" height="5182" loading="lazy" />
        </li>
      </ul>
    </section>
  );
}
