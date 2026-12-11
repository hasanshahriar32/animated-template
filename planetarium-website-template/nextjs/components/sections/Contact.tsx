import ContactForm from '@/components/ui/ContactForm';

/** contact: a heading in a closing ring that lifts out of the night, four details and a message form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct__night" aria-hidden="true" />
      <div className="ct__head">
        <div className="ct__ring" aria-hidden="true" />
        <h2 className="ct__title m-text-3" id="contact-title"><span>Come and</span> <span>lie down</span></h2>
      </div>
      <dl className="ct__facts">
        <div className="ct__fact">
          <dt className="m-text-5">Address</dt>
          <dd className="m-text">Zenith Planetarium<br />1 Example Street, Glasgow G3 0ZZ</dd>
        </div>
        <div className="ct__fact">
          <dt className="m-text-5">Opening hours</dt>
          <dd className="m-text">Tuesday to Sunday, 10:00 to 22:00. Fridays and Saturdays until 23:30. Closed on Mondays.</dd>
        </div>
        <div className="ct__fact">
          <dt className="m-text-5">Getting here</dt>
          <dd className="m-text">Five minutes on foot from Partick station. Buses 6, 7 and 17 stop at the door, and bicycle racks sit under the east tower.</dd>
        </div>
        <div className="ct__fact">
          <dt className="m-text-5">Box office</dt>
          <dd className="m-text">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441410000000">+44 141 000 0000</a>
            <br />
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@zenith.example">hello@zenith.example</a>
          </dd>
        </div>
      </dl>
      <ContactForm />
    </section>
  );
}
