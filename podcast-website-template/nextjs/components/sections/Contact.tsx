import type { CSSProperties } from 'react';

/** contact: three colour bands: Write (email), Call (phone), Visit (address) (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct-head">
        <h2 className="m-text-3">Say hello</h2>
        <p className="m-text-6">Press, partnerships and pitches all land in the same inbox. We answer within two working days.</p>
      </div>
      <ul className="ct-bands" data-8b-items=":scope > li">
        <li className="ct-band m-surface fx-echo" style={{ '--contact-li-ct-band-translate-from': "-70%", '--contact-span-m-text-7-translate-from': "-120px" } as CSSProperties}>
          <a data-8b-placeholder="email" href="mailto:hello@gabble.example">
            <span className="m-text-4 ct-label">Write</span>
            <span className="m-text-7 ct-value">hello@gabble.example</span>
            <span className="m-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
          </a>
        </li>
        <li className="ct-band m-surface-2 fx-echo" style={{ '--contact-li-ct-band-translate-from': "70%", '--contact-span-m-text-7-translate-from': "120px" } as CSSProperties}>
          <a data-8b-placeholder="phone" href="tel:+351210000000">
            <span className="m-text-4 ct-label">Call</span>
            <span className="m-text-7 ct-value">+351 21 000 0000</span>
            <span className="m-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
          </a>
        </li>
        <li className="ct-band m-surface-3 fx-echo" style={{ '--contact-li-ct-band-translate-from': "-70%", '--contact-span-m-text-7-translate-from': "-120px" } as CSSProperties}>
          <a data-8b-placeholder="map" href="https://maps.google.com/?q=Lisbon">
            <span className="m-text-4 ct-label">Visit</span>
            <span className="m-text-7 ct-value">Example Street 1, Lisbon</span>
            <span className="m-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </span>
          </a>
        </li>
      </ul>
    </section>
  );
}
