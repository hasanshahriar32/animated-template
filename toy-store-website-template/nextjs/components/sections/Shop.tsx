/** shop: shopfront photo behind four colour shutters, address, directions button and opening hours (animation: scene:shop) */
export default function Shop() {
  return (
    <section id="shop" data-8b-section="shop" aria-labelledby="shop-title">
      <div className="sp-grid u-wrap">
        <figure className="sp-front">
          <img src="https://images.unsplash.com/photo-1761396742176-b6a5f17f9620?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dG95JTIwc3RvcmUlMjB3aW5kb3d8ZW58MXwwfHx8MTc5MTQxNDUwMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=900&amp;q=60" alt="A toy shop window with a red and yellow frame and pink flowers in front" width="4288" height="2848" loading="lazy" />
          {" "}
          <span className="sp-shutters" aria-hidden="true">
            <span className="sp-shutter" />
            <span className="sp-shutter" />
            <span className="sp-shutter" />
            <span className="sp-shutter" />
          </span>
        </figure>
        <div className="sp-title m-surface-2">
          <h2 id="shop-title" className="m-text-3">1 Example Street</h2>
          <p className="m-text-4">Two floors in the North Laine, one play table, and not a single “do not touch” sign.</p>
          {" "}
          <a data-8b-placeholder="map" className="m-btn-2" href="https://www.google.com/maps/search/?api=1&amp;query=Brighton">
            <span className="m-btn-2__label">
              <span className="m-btn-2__text">Get directions</span>
            </span>
          </a>
        </div>
        <div className="sp-hours m-surface">
          <h3 className="m-text-7">Opening hours</h3>
          <dl className="sp-times">
            <div>
              <dt className="m-text-5">Monday to Friday</dt>
              <dd className="m-text">9:30 – 18:00</dd>
            </div>
            <div>
              <dt className="m-text-5">Saturday</dt>
              <dd className="m-text">9:00 – 18:00</dd>
            </div>
            <div>
              <dt className="m-text-5">Sunday</dt>
              <dd className="m-text">10:30 – 16:30</dd>
            </div>
          </dl>
        </div>
        <figure className="sp-ducks">
          <img src="https://images.unsplash.com/photo-1760888330937-d24ee083878c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dG95JTIwc3RvcmUlMjB3aW5kb3d8ZW58MXwwfHx8MTc5MTQxNDUwMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=740&amp;q=60" alt="Rows of yellow rubber ducks lined up on shelves" width="4032" height="2268" loading="lazy" />
        </figure>
      </div>
    </section>
  );
}
