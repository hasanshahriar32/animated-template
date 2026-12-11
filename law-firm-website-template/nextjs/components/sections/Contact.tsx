import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: closing statement, four office photos dealt into a row, a contact form (no back end yet) and phone, email and out-of-hours line (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="contact" data-8b-section="contact">
      <h2 className="m-text-3 contact__statement" data-8b-motion="ink" data-8b-split="words">Tell us where you need to stand. A partner will call you back within one working day.</h2>
      <div className="contact__fan" data-8b-items=":scope > figure">
        <figure className="contact__photo" style={{ '--contact-figure-contact-photo-rotate-from': "-9deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1719220231909-e79c5c9d4871?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8b2ZmaWNlJTIwaW50ZXJpb3IlMjBtaW5pbWFsJTIwd2hpdGV8ZW58MXwxfHx8MTc5MTQwMTM1OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="A quiet meeting corner in the Edinburgh office" width="1200" height="1600" loading="lazy" />
        </figure>
        <figure className="contact__photo" style={{ '--contact-figure-contact-photo-rotate-from': "6deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1765371512707-9e0e96fd9e5b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8b2ZmaWNlJTIwaW50ZXJpb3IlMjBtaW5pbWFsJTIwd2hpdGV8ZW58MXwxfHx8MTc5MTQwMTM1OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=260&amp;q=60" alt="A client room with wood panelling in the London office" width="1115" height="1600" loading="lazy" />
        </figure>
        <figure className="contact__photo" style={{ '--contact-figure-contact-photo-rotate-from': "-4deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1771270759486-1f7703945072?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fG1lZXRpbmclMjByb29tJTIwbWluaW1hbHxlbnwxfDF8fHwxNzkxNDAxMzU5fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" alt="The boardroom of the Dublin office" width="1067" height="1600" loading="lazy" />
        </figure>
        <figure className="contact__photo" style={{ '--contact-figure-contact-photo-rotate-from': "8deg" } as CSSProperties}>
          <img src="https://images.unsplash.com/photo-1662261896193-b4f8a02a9773?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bWVldGluZyUyMHJvb20lMjBtaW5pbWFsfGVufDF8MXx8fDE3OTE0MDEzNTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=270&amp;q=60" alt="The open floor where the Edinburgh teams work" width="1200" height="1600" loading="lazy" />
        </figure>
      </div>
      <div className="contact__grid">
        <ContactForm>
          <label className="m-field">
            <span className="m-field__label">Name</span>
            <input className="m-field__input" name="name" type="text" autoComplete="name" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Email</span>
            <input className="m-field__input" name="email" type="email" autoComplete="email" required />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Company</span>
            <input className="m-field__input" name="company" type="text" autoComplete="organization" />
          </label>
          {" "}
          <label className="m-field">
            <span className="m-field__label">Matter</span>
            <select className="m-field__input" name="matter">
              <option>Corporate or a transaction</option>
              <option>A dispute</option>
              <option>Employment</option>
              <option>Real estate or planning</option>
              <option>Not sure yet</option>
            </select>
          </label>
          {" "}
          <label className="m-field contact__wide">
            <span className="m-field__label">What is happening</span>
            <textarea className="m-field__input" name="message" rows={4} />
          </label>
        </ContactForm>
        <div className="contact__details">
          <div>
            <p className="m-text-4">New matters</p>
            <a data-8b-placeholder="phone" className="m-link contact__big" href="tel:+442000000000">+44 20 0000 0000</a>
            <a data-8b-placeholder="email" className="m-link" href="mailto:newmatters@fellgate.example">newmatters@fellgate.example</a>
          </div>
          <div>
            <p className="m-text-4">Urgent, out of hours</p>
            <a data-8b-placeholder="phone" className="m-link" href="tel:+447700000000">+44 7700 000000</a>
          </div>
          <div className="contact__icons">
            <a data-8b-placeholder="social" className="m-icon" href="https://www.linkedin.com/">
              <span className="sr-only">Fellgate on LinkedIn</span>
              <span className="m-icon__glyph" aria-hidden="true">
                <svg viewBox="0 0 18 18">
                  <path d="M2.5 6.5v9M2.5 2.2v1.6M7 15.5v-9M7 10.5c0-2.4 1.4-4 3.4-4 2 0 3.1 1.3 3.1 3.6v5.4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
            </a>
            {" "}
            <a data-8b-placeholder="email" className="m-icon" href="mailto:newmatters@fellgate.example">
              <span className="sr-only">Email Fellgate</span>
              <span className="m-icon__glyph" aria-hidden="true">
                <svg viewBox="0 0 18 18">
                  <path d="M1.5 3.5h15v11h-15zM1.5 3.5 9 10l7.5-6.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
