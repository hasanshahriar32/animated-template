import type { CSSProperties } from 'react';
import ContactForm from '@/components/ui/ContactForm';

/** contact: "Come in" headline closing onto a dash, workroom address, hours, phone, email, a photo and a fitting request form (animation: scene:contact-close) */
export default function Contact() {
  return (
    <section id="contact" className="co" data-8b-section="contact">
      <div className="co-title-row">
        <h2 className="m-text-4 co-title" style={{ '--len': "7" } as CSSProperties}><span className="co-word co-word--a"><span className="co-word__in">Come</span></span> <span className="co-dash" aria-hidden="true"><span className="co-dash__bar" /></span> <span className="co-word co-word--b"><span className="co-word__in">in</span></span></h2>
        <p className="m-text-2 co-caption">A first fitting takes an hour, and the kettle is always on</p>
      </div>
      <div className="co-body">
        <div className="co-details">
          <div className="co-block">
            <p className="m-text-6">Workroom</p>
            <p className="m-text-2">1 Example Street<br />Edinburgh EH1 0ZZ</p>
          </div>
          <div className="co-block">
            <p className="m-text-6">Hours</p>
            <p className="m-text-2">Tuesday to Saturday, 10:00–18:00<br />Evenings by appointment</p>
          </div>
          <div className="co-block">
            <p className="m-text-6">Call</p>
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">+44 131 000 0000</a>
          </div>
          <div className="co-block">
            <p className="m-text-6">Write</p>
            <a data-8b-placeholder="email" className="m-link" href="mailto:fittings@haldane.example">fittings@haldane.example</a>
          </div>
          <figure className="m-pill co-photo">
            <img src="https://images.unsplash.com/photo-1768645116245-2dd044c7cdba?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dGFpbG9yJTIwY3V0dGluZyUyMGNsb3RofGVufDF8MHx8fDE3OTE0MDUwNDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="The workroom: a long cutting table under a window and shelves of cloth" width="6603" height="4393" loading="lazy" />
          </figure>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
