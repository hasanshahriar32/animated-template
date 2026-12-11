import VisitForm from '@/components/ui/VisitForm';

/** visit: full-bleed photo with a big invitation, then address, hours, contact details and a group order form (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" aria-labelledby="visit-title">
      <div className="visit__hero">
        <div className="visit__photo">
          <img src="https://images.unsplash.com/photo-1603354608820-de2b281b8f20?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZnJpZW5kcyUyMGRyaW5raW5nJTIwYnViYmxlJTIwdGVhfGVufDF8MHx8fDE3OTE0NzA5NTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="Two friends laughing over cups of milk tea at a café table" width="1600" height="1067" loading="lazy" />
          {" "}
          <h2 className="visit__title m-text-2" id="visit-title">Come chew it over</h2>
          <div className="visit__bumps" aria-hidden="true">
            <span className="visit__bump" />
            <span className="visit__bump" />
            <span className="visit__bump" />
            <span className="visit__bump" />
            <span className="visit__bump" />
          </div>
        </div>
      </div>
      <div className="visit__info">
        <div className="visit__details">
          <address className="m-text-3">1 Example Street<br />Leeds LS1 0ZZ</address>
          <dl className="visit__hours m-text">
            <dt>Mon to Thu</dt>
            <dd>11:00 to 21:00</dd>
            <dt>Fri and Sat</dt>
            <dd>11:00 to 22:00</dd>
            <dt>Sunday</dt>
            <dd>12:00 to 20:00</dd>
          </dl>
          <p className="visit__lines m-text">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441130000000">0113 000 0000</a>
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@chewsday.example">hello@chewsday.example</a>
          </p>
          {" "}
          <a data-8b-placeholder="map" className="m-btn" href="https://www.google.com/maps/search/?api=1&amp;query=Leeds">
            <span className="m-btn__label">Get directions</span>
          </a>
        </div>
        <VisitForm />
      </div>
    </section>
  );
}
