/** evenings: dark band: First Thursdays listening evenings as a horizontal track of two photos and four dated album cards (animation: scene:evenings) */
export default function Evenings() {
  return (
    <section id="evenings" data-8b-section="evenings" aria-labelledby="evenings-title">
      <div className="wrap-room">
        <div className="wrap ev-pin">
          <div className="ev-head" data-8b-box="evenings-head@section">
            <h2 className="m-text-3" id="evenings-title">First Thursdays</h2>
            <p className="m-text-6">One album, start to finish, on the big system. Lights low, phones away, talk after. Free, twenty seats, tea at the interval.</p>
          </div>
          <div className="ev-track" data-8b-items="" data-8b-fixed="6" data-8b-box="evenings-track@section">
            <figure className="ev-card ev-card--photo">
              <img className="m-photo" src="https://images.unsplash.com/photo-1671129930758-5c978e578123?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGhpZmklMjBsaXN0ZW5pbmclMjByb29tfGVufDF8MHx8fDE3OTE0NDU4NzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=940&amp;q=60" alt="Four friends sit close together listening in a small room between studio speakers" width="1600" height="1067" loading="lazy" />
            </figure>
            <article className="ev-card">
              <p className="ev-date">Thu 6 Nov</p>
              <div className="ev-album">
                <h3 className="m-text-5">Kind of Blue</h3>
                <p className="m-text-4">Miles Davis · 1959</p>
                <p className="m-text">A mono pressing, played on the valve system.</p>
                <p>
                  <a className="m-link" href="#contact">Save a seat</a>
                </p>
              </div>
            </article>
            <article className="ev-card">
              <p className="ev-date">Thu 4 Dec</p>
              <div className="ev-album">
                <h3 className="m-text-5">Blue Lines</h3>
                <p className="m-text-4">Massive Attack · 1991</p>
                <p className="m-text">Bass that tests the room, not the neighbours.</p>
                <p>
                  <a className="m-link" href="#contact">Save a seat</a>
                </p>
              </div>
            </article>
            <figure className="ev-card ev-card--photo">
              <img className="m-photo" src="https://images.unsplash.com/photo-1770587899537-23e617e17767?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZnJpZW5kcyUyMGxpc3RlbmluZyUyMHRvJTIwcmVjb3JkcyUyMGxpdmluZyUyMHJvb218ZW58MXwwfHx8MTc5MTQ0NjIzOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=940&amp;q=60" alt="A living room with records, framed prints and a guitar, someone stretched out on the sofa" width="1600" height="1067" loading="lazy" />
            </figure>
            <article className="ev-card">
              <p className="ev-date">Thu 8 Jan</p>
              <div className="ev-album">
                <h3 className="m-text-5">Hounds of Love</h3>
                <p className="m-text-4">Kate Bush · 1985</p>
                <p className="m-text">Side two, the whole of The Ninth Wave, without a break.</p>
                <p>
                  <a className="m-link" href="#contact">Save a seat</a>
                </p>
              </div>
            </article>
            <article className="ev-card">
              <p className="ev-date">Thu 5 Feb</p>
              <div className="ev-album">
                <h3 className="m-text-5">Rumours</h3>
                <p className="m-text-4">Fleetwood Mac · 1977</p>
                <p className="m-text">A first pressing a customer has lent us for the night.</p>
                <p>
                  <a className="m-link" href="#contact">Save a seat</a>
                </p>
              </div>
            </article>
          </div>
        </div>
        <div className="wrap-room-space" aria-hidden="true" hidden />
      </div>
    </section>
  );
}
