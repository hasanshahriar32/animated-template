import VisitForm from '@/components/ui/VisitForm';

/** visit: "Through the green gate": a board of tiles (address, photo, getting here, opening hours, phone and email) and a message form (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" aria-labelledby="visit-title">
      <div className="vs-wrap u-wrap">
        <h2 className="m-text-3" id="visit-title">Through the green gate</h2>
        <div className="vs-board">
          <div className="vs-tile vs-tile--address m-surface">
            <h3 className="m-text-4">Find us</h3>
            <address className="m-text">Splosh Lido<br />Example Road<br />Hartfield HF4 0ZZ</address>
            <p className="m-text-5">The green gate on Example Road opens fifteen minutes before the first session.</p>
          </div>
          <div className="vs-tile vs-tile--photo m-photo">
            <img loading="lazy" src="https://images.unsplash.com/photo-1575642530210-984a3db854d1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZGl2aW5nJTIwYm9hcmQlMjBza3l8ZW58MXwwfHx8MTc5MTQ1NDQ2NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=800&amp;q=60" width="1000" height="690" alt="A white diving tower against a pale sky" />
          </div>
          <div className="vs-tile vs-tile--travel m-surface-3">
            <h3 className="m-text-4">Getting here</h3>
            <ul className="vs-list m-text">
              <li>Buses 12 and 38 stop at Example Road</li>
              <li>Forty bike racks inside the gate</li>
              <li>No car park; the streets nearby are free after 10:00</li>
            </ul>
          </div>
          <div className="vs-tile vs-tile--hours m-surface-2">
            <h3 className="m-text-4">Opening hours</h3>
            <dl className="vs-hours m-text">
              <div>
                <dt>May to September</dt>
                <dd className="m-text-8">6:30–21:00</dd>
              </div>
              <div>
                <dt>October to April</dt>
                <dd className="m-text-8">7:00–18:00</dd>
              </div>
              <div>
                <dt>Christmas Day dip</dt>
                <dd className="m-text-8">8:00–11:00</dd>
              </div>
            </dl>
          </div>
          <div className="vs-tile vs-tile--contact m-surface">
            <p className="m-text-5">Call the front desk</p>
            <p className="m-text-8">
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441630000000">01632 000000</a>
            </p>
            <p className="m-text-5">or write to</p>
            <p className="m-text-8">
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@splosh.example">hello@splosh.example</a>
            </p>
          </div>
          <VisitForm />
        </div>
      </div>
    </section>
  );
}
