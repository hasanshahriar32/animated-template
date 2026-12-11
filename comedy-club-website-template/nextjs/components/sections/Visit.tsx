import type { CSSProperties } from 'react';

/** visit: address, box office, email and directions under a call button, ending in a huge wordmark (animation: scene:visit) */
export default function Visit() {
  return (
    <section id="visit" data-8b-section="visit">
      <div className="vs__blob" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="vs__top">
        <h2 className="m-text-2 vs__title">
          <span className="ln">Come round <svg className="ar ar--down" viewBox="0 0 32 42" aria-hidden="true"><path d="M16 1v38M2 25l14 14 14-14" /></svg></span>
          <span className="ln">the arches</span>
        </h2>
        {" "}
        <a data-8b-placeholder="phone" className="m-btn" href="tel:+441130000000">
          <span className="m-btn__label">Call the box office</span>
        </a>
      </div>
      <dl className="vs__info" data-8b-items=":scope > .vs__cell">
        <div className="vs__cell">
          <dt className="m-text-3">Address</dt>
          <dd className="m-text">Arch 1, Example Wharf<br />Leeds LS1 0AA</dd>
          <dd>
            <a data-8b-placeholder="map" className="m-link" href="https://www.google.com/maps/search/?api=1&amp;query=Leeds">
              <span className="m-link__label">Directions</span>
              <svg className="m-link__arrow" viewBox="0 0 24 16" aria-hidden="true">
                <path d="M1 8h20M14 1l7 7-7 7" />
              </svg>
            </a>
          </dd>
        </div>
        <div className="vs__cell">
          <dt className="m-text-3">Box office</dt>
          <dd className="m-text"><a data-8b-placeholder="phone" className="m-link-3" href="tel:+441130000000">0113 000 0000</a><br />Tuesday to Sunday, from 17:00 until the last show starts.</dd>
        </div>
        <div className="vs__cell">
          <dt className="m-text-3">Email</dt>
          <dd className="m-text"><a data-8b-placeholder="email" className="m-link-3" href="mailto:hello@snort.example">hello@snort.example</a><br />Private hire: <a data-8b-placeholder="email" className="m-link-3" href="mailto:hire@snort.example">hire@snort.example</a></dd>
        </div>
        <div className="vs__cell">
          <dt className="m-text-3">Getting here</dt>
          <dd className="m-text">Four minutes’ walk from Leeds station, under the railway on the wharf. Step-free from the canal side.</dd>
        </div>
      </dl>
      <p className="m-text-4 vs__word" style={{ '--len': "5" } as CSSProperties} aria-hidden="true">Snort</p>
    </section>
  );
}
