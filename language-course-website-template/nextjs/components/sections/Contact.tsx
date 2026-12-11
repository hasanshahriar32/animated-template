import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: address, hours, phone, email, a room photo and a free-trial booking form */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="l-wrap co__grid">
        <div className="co__info">
          <h2 className="m-heading" data-8b-motion="lines" data-8b-enter="90%"><span className="m-heading__line">Say hello</span> <span className="m-heading__line m-heading__accent">in any language</span></h2>
          <p className="m-lead">Book a free trial lesson. Tell us the language and when you can come, and we will find you a seat at the table.</p>
          <dl className="co__facts">
            <div>
              <dt className="m-text-2">Where</dt>
              <dd className="m-text">1 Example Street, second floor, Chicago, IL 60000</dd>
            </div>
            <div>
              <dt className="m-text-2">Office hours</dt>
              <dd className="m-text">Mon–Thu 4–9 pm<br />Sat 9 am–2 pm</dd>
            </div>
            <div>
              <dt className="m-text-2">Call</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+13120000000">(312) 000-0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-2">Write</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@small-talk.example">hello@small-talk.example</a>
              </dd>
            </div>
          </dl>
          <figure className="m-sticker co__room" data-8b-motion="stick" data-8b-enter="90%" style={{ '--motion-stick-turn': "-10deg", '--sticker-tear': "url(#tear-2-clip)" } as CSSProperties}>
            <svg className="m-sticker__rim" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <use href="#tear-2" />
            </svg>
            <img className="m-sticker__img" src="https://images.unsplash.com/photo-1764174861943-a7914825311f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c21hbGwlMjBncm91cCUyMGNvbnZlcnNhdGlvbiUyMGFyb3VuZCUyMHRhYmxlfGVufDF8MHx8fDE3OTEzNjU1ODN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=860&q=60" alt="A small group talking around a table in a bright room with tall windows" width="1600" height="1200" loading="lazy" />
          </figure>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
