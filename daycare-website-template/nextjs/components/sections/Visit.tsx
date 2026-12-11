import VisitForm from '@/components/ui/VisitForm';

/** visit: open-morning text, a playroom photo, address and contacts beside a booking form */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" aria-labelledby="visit-title">
      <div className="l-wrap vi-grid">
        <div className="vi-info">
          <div className="l-head">
            <h2 id="visit-title" className="m-text-3">Come to an open morning</h2>
            <p className="m-text-6">Saturday mornings in October, ten till twelve. Bring your child, have a coffee in the kitchen and meet the people who would care for them.</p>
          </div>
          <figure className="m-frame vi-photo" data-8b-motion="press">
            <img src="https://images.unsplash.com/photo-1600173868911-23137600bed9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bnVyc2VyeSUyMGNsYXNzcm9vbSUyMHRveXN8ZW58MXwwfHx8MTc5MTQ1NDQwOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" alt="A bright playroom with flowered curtains, a yellow table and small chairs" width="5568" height="3712" loading="lazy" />
          </figure>
          <dl className="vi-facts">
            <div>
              <dt className="m-text-7">Address</dt>
              <dd className="m-text-5">1 Example Street, Chorlton, Manchester M21 0ZZ</dd>
            </div>
            <div>
              <dt className="m-text-7">Hours</dt>
              <dd className="m-text-5">Monday to Friday, 7:30 to 18:00</dd>
            </div>
            <div>
              <dt className="m-text-7">Phone</dt>
              <dd className="m-text-5">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+441610000000">
                  <span className="m-link__label">0161 000 0000</span>
                </a>
              </dd>
            </div>
            <div>
              <dt className="m-text-7">Email</dt>
              <dd className="m-text-5">
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@mallow-house.example">
                  <span className="m-link__label">hello@<wbr />mallow-house.example</span>
                </a>
              </dd>
            </div>
          </dl>
        </div>
        <VisitForm />
      </div>
    </section>
  );
}
