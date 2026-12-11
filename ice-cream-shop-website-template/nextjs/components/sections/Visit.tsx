import type { CSSProperties } from 'react';
import VisitForm from '@/components/ui/VisitForm';

/** visit: visit: the street address as heading, opening hours, phone and email, a cone photo and a booking form */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" className="visit">
      <div className="visit__grid">
        <div className="visit__info">
          <p className="m-text-3">Come and taste before you choose.</p>
          <h2 className="m-text-2 visit__title">1 Example Street</h2>
          <p className="m-text visit__text">Ten minutes from the station, right by the lock. Twelve seats inside, a bench outside and a hatch for when it rains.</p>
          <dl className="visit__hours m-surface" data-8b-motion="stick" data-8b-items=":scope > .visit__day" style={{ '--stick-rotate-to': "0deg", '--stick-translate-y-to': "0px", '--stick-delay': "0s" } as CSSProperties} data-8b-enter="90%">
            <div className="visit__day">
              <dt>Monday to Thursday</dt>
              <dd>12:00 – 21:00</dd>
            </div>
            <div className="visit__day">
              <dt>Friday and Saturday</dt>
              <dd>12:00 – 22:00</dd>
            </div>
            <div className="visit__day">
              <dt>Sunday</dt>
              <dd>12:00 – 20:00</dd>
            </div>
            <div className="visit__day">
              <dt>Churn school</dt>
              <dd>Saturday 9:00 – 11:00</dd>
            </div>
          </dl>
          <p className="m-text visit__contact"><a data-8b-placeholder="phone" className="m-link" href="tel:+442000000000">020 0000 0000</a> <span aria-hidden="true">·</span> <a data-8b-placeholder="email" className="m-link" href="mailto:hello@melty.example">hello@melty.example</a></p>
          <div className="visit__photo m-photo" data-8b-motion="stick" style={{ '--stick-rotate-to': "-3deg", '--stick-translate-y-to': "0px", '--stick-delay': "0.06s" } as CSSProperties} data-8b-enter="90%">
            <img src="https://images.unsplash.com/photo-1745914412106-dbdcf0a41377?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHdhZmZsZSUyMGNvbmVzfGVufDF8MXx8fDE3OTE0NDAxMzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=770&q=60" alt="A hand holding a tall swirl of vanilla ice cream in a cone" width="800" height="600" loading="lazy" />
          </div>
        </div>
        <VisitForm />
      </div>
    </section>
  );
}
