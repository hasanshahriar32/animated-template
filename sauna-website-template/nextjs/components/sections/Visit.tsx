import type { CSSProperties } from 'react';
import RequestForm from '@/components/ui/RequestForm';

/** contact: how to get there and contact details beside a day-request form, closed by a large name that condenses out of mist (animation: scene:visit-name) */
export default function Visit() {
  return (
    <section id="visit" className="l-sec" data-8b-section="contact" aria-labelledby="visit-title">
      <p className="m-rail">Visit</p>
      <div className="vs-grid">
        <div className="vs-info">
          <h2 id="visit-title" className="m-text-3">
            <span>Forty minutes</span>
            <span>from the city</span>
          </h2>
          <p className="m-text" data-8b-motion="steam">Take the train to Holm, then our shuttle from the station (six minutes) or the shore path on foot (twenty-five). There is parking for twelve cars behind the woodshed.</p>
          <dl className="vs-facts m-text">
            <div>
              <dt className="m-text-4">Address</dt>
              <dd>
                <address>Example Lane 1<br />Holm, on Ellery Water</address>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Hours</dt>
              <dd>Daily 08:00–22:00<br />Smoke sauna Thu–Sun from 15:00</dd>
            </div>
            <div>
              <dt className="m-text-4">Phone</dt>
              <dd>
                <a data-8b-placeholder="phone" href="tel:+442000000000">+44 20 0000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Email</dt>
              <dd>
                <a data-8b-placeholder="email" href="mailto:hello@brume.example">hello@brume.example</a>
              </dd>
            </div>
          </dl>
        </div>
        <RequestForm />
      </div>
      <p className="vs-name m-text-2" aria-hidden="true" data-8b-split="chars" style={{ '--len': "5" } as CSSProperties}>Brume</p>
    </section>
  );
}
