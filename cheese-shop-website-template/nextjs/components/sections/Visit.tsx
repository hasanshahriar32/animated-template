import VisitForm from '@/components/ui/VisitForm';

/** visit: a text column with address, hours, phone, email and a message form, beside a shop photo cut into three sliding columns (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" aria-labelledby="visit-title">
      <div className="visit__grid">
        <div className="visit__text">
          <h2 className="m-text-3" id="visit-title">Come downstairs</h2>
          <p className="m-text-8">The shop is on Example Street, a few doors from the river. On Saturdays the cellar is open for a look: just ask at the counter.</p>
          <dl className="visit__facts m-text">
            <dt className="m-text-4">Address</dt>
            <dd>1 Example Street, York YO1 0ZZ</dd>
            <dt className="m-text-4">Hours</dt>
            <dd>Tuesday to Friday 9.30–18.00<br />Saturday 9.00–17.30<br />Sunday 10.00–16.00, closed Monday</dd>
            <dt className="m-text-4">Phone</dt>
            <dd>
              <a data-8b-placeholder="phone" href="tel:+441904000000">01904 000 000</a>
            </dd>
            <dt className="m-text-4">Email</dt>
            <dd>
              <a data-8b-placeholder="email" href="mailto:hello@affina.example">hello@affina.example</a>
            </dd>
          </dl>
          <VisitForm />
        </div>
        <figure className="visit__photo">
          <div className="visit__col">
            <img src="https://images.unsplash.com/photo-1786340716601-01497c49f2bf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2hlZXNlJTIwc2hvcCUyMGNvdW50ZXJ8ZW58MXwwfHx8MTc5MTQxMTgxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=930&amp;q=60" alt="Wheels of cheese in wooden crates on the shop’s shelves" width="6000" height="4000" loading="lazy" />
          </div>
          <div className="visit__col" aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1786340716601-01497c49f2bf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2hlZXNlJTIwc2hvcCUyMGNvdW50ZXJ8ZW58MXwwfHx8MTc5MTQxMTgxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=930&amp;q=60" alt="" width="6000" height="4000" loading="lazy" />
          </div>
          <div className="visit__col" aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1786340716601-01497c49f2bf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2hlZXNlJTIwc2hvcCUyMGNvdW50ZXJ8ZW58MXwwfHx8MTc5MTQxMTgxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=930&amp;q=60" alt="" width="6000" height="4000" loading="lazy" />
          </div>
        </figure>
      </div>
    </section>
  );
}
