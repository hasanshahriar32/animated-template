import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: closing photo band, a giant three-line heading with a call-back tagline, phone and email pills, the address and a call-back form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" className="l-clip" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct__frame">
        <figure className="ct__band m-band">
          <img src="https://images.unsplash.com/photo-1696154994502-93dd97495a4f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y29wcGVyJTIwcGlwZSUyMGJsdWV8ZW58MXwwfHx8MTc5MTQwNTAxMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" width="1600" height="900" alt="A red valve wheel on a blue pipe running down a white wall" loading="lazy" />
        </figure>
      </div>
      <div className="ct__type">
        <h2 className="ct__title m-text-2" id="contact-title">
          <span className="ct__l1" style={{ '--len': "14" } as CSSProperties}>Tell us what's</span>
          <span className="ct__l2" style={{ '--len': "16" } as CSSProperties}>leaking, banging</span>
          <span className="ct__l3" style={{ '--len': "7" } as CSSProperties}>or cold</span>
        </h2>
        <div className="ct__tag">
          <p className="m-text-3">We call back within<br />the working hour</p>
          <p className="m-text-4">Monday to Saturday, 7 a.m. to 9 p.m.</p>
        </div>
      </div>
      <div className="ct__body">
        <div className="ct__ways">
          <a data-8b-placeholder="phone" className="m-btn-3" href="tel:+441140000000">
            <span>0114 000 0000</span>
          </a>
          {" "}
          <a data-8b-placeholder="email" className="m-btn-3" href="mailto:hello@ferrule.example">
            <span>hello@ferrule.example</span>
          </a>
          {" "}
          <p className="m-text-4">1 Example Street, Sheffield S3 0ZZ. Emergencies any hour on the same number.</p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
