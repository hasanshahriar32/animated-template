/** corner: a giant 14 circled by an ellipse that closes in, with a photo, the address, hours, directions and phone (animation: scene:corner) */
export default function Corner() {
  return (
    <section id="corner" data-8b-section="corner" data-ground="light" aria-labelledby="corner-title">
      <div className="m-wave" aria-hidden="true" data-8b-motion="swell">
        <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d="M0 60Q180 8 360 60T720 60T1080 60T1440 60T1800 60T2160 60T2520 60T2880 60V120H0Z" />
        </svg>
      </div>
      <div className="corner__mark">
        <div className="corner__photo">
          <div className="m-pill">
            <img src="https://images.unsplash.com/photo-1668614119151-6ded31ac8a55?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cGl6emVyaWElMjBzdG9yZWZyb250JTIwbmlnaHR8ZW58MXwxfHx8MTc5MTQ0MDg3M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" alt="A red neon pizza sign glowing over the shop front at night" width="900" height="1350" loading="lazy" />
          </div>
        </div>
        <p className="corner__number m-text-3" aria-hidden="true">14</p>
        <div className="corner__ring-box" aria-hidden="true">
          <div className="corner__ring-pos">
            <svg className="corner__ring" viewBox="0 0 220 160">
              <ellipse cx="110" cy="80" rx="104" ry="72" pathLength="1" />
            </svg>
          </div>
        </div>
      </div>
      <div className="corner__info">
        <h2 className="m-text-2" id="corner-title">Find me</h2>
        <p className="corner__address m-text-5">14 Example Street, on the corner <span className="m-lift">with</span> Lime Row</p>
        <dl className="corner__hours" data-8b-items=":scope > div">
          <div>
            <dt className="m-text-4">Monday</dt>
            <dd className="m-text">Closed, the oven rests too</dd>
          </div>
          <div>
            <dt className="m-text-4">Tuesday to Thursday</dt>
            <dd className="m-text">Noon to 10 pm</dd>
          </div>
          <div>
            <dt className="m-text-4">Friday and Saturday</dt>
            <dd className="m-text">Noon to 11.30 pm</dd>
          </div>
          <div>
            <dt className="m-text-4">Sunday</dt>
            <dd className="m-text">Noon to 9 pm</dd>
          </div>
          <div>
            <dt className="m-text-4">Slice window</dt>
            <dd className="m-text">From 11 am until the trays run out</dd>
          </div>
        </dl>
        <div className="corner__actions">
          <a data-8b-placeholder="map" className="m-btn" href="https://maps.google.com/?q=Example+Town">
            <span className="m-btn__label">Get directions</span>
          </a>
          {" "}
          <a data-8b-placeholder="phone" className="m-text-4 m-link" href="tel:+442000000000">020 0000 0000</a>
        </div>
      </div>
    </section>
  );
}
