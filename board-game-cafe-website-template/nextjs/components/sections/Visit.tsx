import type { CSSProperties } from 'react';
import VisitForm from '@/components/ui/VisitForm';

/** visit: address, hours, contact links and a table request form over a field of arc tiles (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" aria-labelledby="visit-title">
      <div className="vs-field" aria-hidden="true" data-8b-items=":scope > span" data-8b-fixed="16">
        <span data-turn="0" style={{ '--visit-div-vs-field-span-rotate-from': "90deg", '--visit-div-vs-field-span-rotate-to': "0deg" } as CSSProperties} />
        <span data-turn="90" style={{ '--visit-div-vs-field-span-rotate-from': "-180deg", '--visit-div-vs-field-span-rotate-to': "90deg" } as CSSProperties} />
        <span data-turn="0" style={{ '--visit-div-vs-field-span-rotate-from': "-270deg", '--visit-div-vs-field-span-rotate-to': "0deg" } as CSSProperties} />
        <span data-turn="90" style={{ '--visit-div-vs-field-span-rotate-from': "360deg", '--visit-div-vs-field-span-rotate-to': "90deg" } as CSSProperties} />
        <span data-turn="0" style={{ '--visit-div-vs-field-span-rotate-from': "-90deg", '--visit-div-vs-field-span-rotate-to': "0deg" } as CSSProperties} />
        <span data-turn="90" style={{ '--visit-div-vs-field-span-rotate-from': "0deg", '--visit-div-vs-field-span-rotate-to': "90deg" } as CSSProperties} />
        <span data-turn="0" style={{ '--visit-div-vs-field-span-rotate-from': "90deg", '--visit-div-vs-field-span-rotate-to': "0deg" } as CSSProperties} />
        <span data-turn="90" style={{ '--visit-div-vs-field-span-rotate-from': "180deg", '--visit-div-vs-field-span-rotate-to': "90deg" } as CSSProperties} />
        {" "}
        <span data-turn="90" style={{ '--visit-div-vs-field-span-rotate-from': "-180deg", '--visit-div-vs-field-span-rotate-to': "90deg" } as CSSProperties} />
        <span data-turn="0" style={{ '--visit-div-vs-field-span-rotate-from': "-270deg", '--visit-div-vs-field-span-rotate-to': "0deg" } as CSSProperties} />
        <span data-turn="90" style={{ '--visit-div-vs-field-span-rotate-from': "360deg", '--visit-div-vs-field-span-rotate-to': "90deg" } as CSSProperties} />
        <span data-turn="0" style={{ '--visit-div-vs-field-span-rotate-from': "-90deg", '--visit-div-vs-field-span-rotate-to': "0deg" } as CSSProperties} />
        <span data-turn="90" style={{ '--visit-div-vs-field-span-rotate-from': "0deg", '--visit-div-vs-field-span-rotate-to': "90deg" } as CSSProperties} />
        <span data-turn="0" style={{ '--visit-div-vs-field-span-rotate-from': "90deg", '--visit-div-vs-field-span-rotate-to': "0deg" } as CSSProperties} />
        <span data-turn="90" style={{ '--visit-div-vs-field-span-rotate-from': "180deg", '--visit-div-vs-field-span-rotate-to': "90deg" } as CSSProperties} />
        <span data-turn="0" style={{ '--visit-div-vs-field-span-rotate-from': "-270deg", '--visit-div-vs-field-span-rotate-to': "0deg" } as CSSProperties} />
      </div>
      <div className="vs-body">
        <div className="vs-info">
          <p className="m-echo" style={{ '--len': "5" } as CSSProperties}>Visit</p>
          <h2 className="m-text-4" id="visit-title">Come and play</h2>
          <address className="m-text-6 vs-address">1 Example Street<br />Sheffield S0 0AA</address>
          <dl className="vs-hours" data-8b-items=":scope > div">
            <div>
              <dt className="m-text-2">Tuesday–Sunday</dt>
              <dd className="m-text">11:00–23:00</dd>
            </div>
            <div>
              <dt className="m-text-2">Monday</dt>
              <dd className="m-text">Closed</dd>
            </div>
            <div>
              <dt className="m-text-2">Kitchen</dt>
              <dd className="m-text">Until 22:00</dd>
            </div>
          </dl>
          <p className="vs-contact">
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@quarterturn.example">hello@quarterturn.example</a>
            <a data-8b-placeholder="map" className="m-link" href="https://www.google.com/maps/search/?api=1&amp;query=Sheffield">Get directions</a>
          </p>
        </div>
        <VisitForm />
      </div>
    </section>
  );
}
