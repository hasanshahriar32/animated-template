import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: beige card with the free-lesson form beside a cascade of six squares and email, phone and hours lines (animation: scene:contact-fold) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact__card m-surface-2">
          <div className="contact__form-col">
            <h2 id="contact-title" className="m-text-5" data-8b-motion="rise" data-8b-split="lines">Book your free first lesson</h2>
            <p className="m-text">Thirty minutes with a mentor, no card needed. Tell us what you play, or what you would like to.</p>
            <ContactForm />
          </div>
          <div className="contact__side">
            <div className="contact__cascade" aria-hidden="true">
              <span className="contact__sq" style={{ '--i': "5" } as CSSProperties} />
              {" "}
              <span className="contact__sq" style={{ '--i': "4" } as CSSProperties} />
              {" "}
              <span className="contact__sq" style={{ '--i': "3" } as CSSProperties} />
              {" "}
              <span className="contact__sq" style={{ '--i': "2" } as CSSProperties} />
              {" "}
              <span className="contact__sq" style={{ '--i': "1" } as CSSProperties} />
              {" "}
              <span className="contact__sq" style={{ '--i': "0" } as CSSProperties} />
            </div>
            <dl className="contact__lines">
              <div>
                <dt className="m-text-6">Email</dt>
                <dd className="m-text">
                  <a data-8b-placeholder="email" className="m-link" href="mailto:hello@overtone.example">hello@overtone.example</a>
                </dd>
              </div>
              <div>
                <dt className="m-text-6">Phone</dt>
                <dd className="m-text">
                  <a data-8b-placeholder="phone" className="m-link" href="tel:+14150000000">+1 415 000 0000</a>
                </dd>
              </div>
              <div>
                <dt className="m-text-6">Hours</dt>
                <dd className="m-text">Lessons every day, 7:00–22:00 in your time zone</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
