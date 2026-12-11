import BookForm from '@/components/ui/BookForm';

/** visit: night photo, address, hours, contact lines and a booth booking form */
export default function Visit() {
  return (
    <section id="visit" className="vs" data-8b-section="visit" aria-labelledby="visit-title">
      <figure className="vs-photo" data-8b-motion="checks" data-8b-enter="85%">
        <img src="https://images.unsplash.com/photo-1784941142269-0c2d197f8d27?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZGluZXIlMjBib290aHxlbnwxfDB8fHwxNzkxNTcwNTI0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A diner window at night: red stools along a lime counter and reflections of the street" width="1600" height="900" loading="lazy" />
      </figure>
      <div className="vs-info">
        <h2 id="visit-title" className="m-text-2" data-8b-motion="slam" data-8b-enter="82%">Come in, or book for six.</h2>
        <div className="vs-facts">
          <div>
            <h3 className="m-text-8">Find us</h3>
            <p className="m-text">1 Example Street, Merchant City, Glasgow G1</p>
            <a data-8b-placeholder="map" className="m-link" href="https://www.google.com/maps/search/?api=1&amp;query=Glasgow">Open in maps</a>
          </div>
          <div>
            <h3 className="m-text-8">Hours</h3>
            <dl className="vs-hours m-text-5">
              <div>
                <dt>Mon to Thu</dt>
                <dd>12:00–22:00</dd>
              </div>
              <div>
                <dt>Fri and Sat</dt>
                <dd>12:00–00:00</dd>
              </div>
              <div>
                <dt>Sun</dt>
                <dd>12:00–21:00</dd>
              </div>
            </dl>
          </div>
          <div>
            <h3 className="m-text-8">Talk to us</h3>
            <a data-8b-placeholder="phone" className="m-link" href="tel:+441410000000">0141 000 0000</a>
            <a data-8b-placeholder="email" className="m-link" href="mailto:hello@dillys.example">hello@dillys.example</a>
          </div>
        </div>
        <BookForm />
      </div>
    </section>
  );
}
