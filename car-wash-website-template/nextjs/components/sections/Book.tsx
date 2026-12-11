import type { CSSProperties } from 'react';
import BookForm from '@/components/ui/BookForm';

/** booking: violet booking ground with drifting bubbles, the address, hours and contacts, and a booking form (animation: scene:book) */
export default function Book() {
  return (
    <section id="book" className="l-foam" data-8b-section="booking" aria-labelledby="book-title">
      <div className="book__bubbles" aria-hidden="true">
        <div className="book__layer">
          <i style={{ '--x': "6%", '--y': "12%", '--s': "120px" } as CSSProperties} />
          <i style={{ '--x': "44%", '--y': "70%", '--s': "60px" } as CSSProperties} />
          <i style={{ '--x': "88%", '--y': "28%", '--s': "90px" } as CSSProperties} />
          <i style={{ '--x': "70%", '--y': "88%", '--s': "140px" } as CSSProperties} />
        </div>
        <div className="book__layer">
          <i style={{ '--x': "30%", '--y': "8%", '--s': "18px" } as CSSProperties} />
          <i style={{ '--x': "92%", '--y': "62%", '--s': "26px" } as CSSProperties} />
          <i style={{ '--x': "12%", '--y': "76%", '--s': "14px" } as CSSProperties} />
          <i style={{ '--x': "58%", '--y': "40%", '--s': "20px" } as CSSProperties} />
        </div>
        <div className="book__layer">
          <i style={{ '--x': "20%", '--y': "44%", '--s': "46px" } as CSSProperties} />
          <i style={{ '--x': "80%", '--y': "6%", '--s': "36px" } as CSSProperties} />
          <i style={{ '--x': "52%", '--y': "96%", '--s': "70px" } as CSSProperties} />
          <i style={{ '--x': "-3%", '--y': "96%", '--s': "84px" } as CSSProperties} />
        </div>
      </div>
      <div className="l-wrap book__inner">
        <div className="book__info">
          <h2 className="m-text-3" id="book-title">Book a wash</h2>
          <p className="m-text-6">Pick a service and a day. We text back within the hour to confirm the slot.</p>
          <dl className="book__facts">
            <div>
              <dt className="m-text-4">Find us</dt>
              <dd className="m-text">Unit 1, Example Yard<br />Sheffield S1 0ZZ</dd>
            </div>
            <div>
              <dt className="m-text-4">Open</dt>
              <dd className="m-text">Mon–Sat 8:00–18:00<br />Sun 9:00–16:00</dd>
            </div>
            <div>
              <dt className="m-text-4">Call</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Email</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:bay@two-buckets.example">bay@two-buckets.example</a>
              </dd>
            </div>
          </dl>
        </div>
        <BookForm />
      </div>
    </section>
  );
}
