import VisitForm from '@/components/ui/VisitForm';

/** visit: "Lights up. Come and visit.": night photo, address, opening hours, contacts and a message form; the section brightens from dark to white (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit" aria-labelledby="visit-title">
      <div className="visit__head">
        <h2 className="m-text-3" id="visit-title">Lights up.<br />Come and visit.</h2>
        <p className="m-text-7">Five minutes' walk from the Shore, two stops from the tram.</p>
      </div>
      <div className="visit__grid">
        <div className="m-window visit__window">
          <div className="m-window__pane">
            <img src="https://images.unsplash.com/photo-1761709872843-a5a2b933bf7b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8b2xkJTIwY2luZW1hJTIwYnVpbGRpbmclMjBmYWNhZGUlMjBuaWdodCUyMGJsYWNrJTIwYW5kJTIwd2hpdGV8ZW58MXwwfHx8MTc5MTQwNjM5Mnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=860&amp;q=60" alt="A corner building at night with its windows lit" width="1600" height="900" loading="lazy" />
          </div>
        </div>
        <div className="visit__facts" data-8b-items=":scope > div">
          <div className="m-surface-3 visit__tile">
            <h3 className="m-text-4">Address</h3>
            <p className="m-text">1 Example Street<br />Leith, Edinburgh EH6 0ZZ</p>
            {" "}
            <a data-8b-placeholder="map" className="m-link m-text-5" href="https://www.openstreetmap.org/search?query=Leith%20Edinburgh">Open the map</a>
          </div>
          <div className="m-surface-3 visit__tile">
            <h3 className="m-text-4">Box office and bar</h3>
            <p className="m-text">Tuesday to Friday 17:00 – 23:30<br />Saturday and Sunday 10:30 – 23:30<br />Closed on Mondays</p>
          </div>
          <div className="m-surface-3 visit__tile">
            <h3 className="m-text-4">Call or write</h3>
            <p className="m-text">
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441310000000">+44 131 000 0000</a>
              <br />
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@halide.example">hello@halide.example</a>
            </p>
          </div>
        </div>
        <VisitForm />
      </div>
    </section>
  );
}
