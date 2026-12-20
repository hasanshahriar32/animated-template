import type { CSSProperties } from 'react';

/** contact: dark card with coloured ink bands behind a heading, a lead line and a taster button, and a row of four contact details (animation: scene:contact-bands) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-card l-ink">
        <div className="ct-rays" aria-hidden="true" data-8b-items="">
          <span className="ct-ray" style={{ '--ct-a': "-168deg", '--ct-c': "var(--color-4)" } as CSSProperties}>
            <span className="ct-swing">
              <span className="ct-band" />
            </span>
          </span>
          {" "}
          <span className="ct-ray" style={{ '--ct-a': "-136deg", '--ct-c': "var(--color-8)" } as CSSProperties}>
            <span className="ct-swing">
              <span className="ct-band" />
            </span>
          </span>
          {" "}
          <span className="ct-ray" style={{ '--ct-a': "-104deg", '--ct-c': "var(--color-7)" } as CSSProperties}>
            <span className="ct-swing">
              <span className="ct-band" />
            </span>
          </span>
          {" "}
          <span className="ct-ray" style={{ '--ct-a': "-66deg", '--ct-c': "var(--color-6)" } as CSSProperties}>
            <span className="ct-swing">
              <span className="ct-band" />
            </span>
          </span>
          {" "}
          <span className="ct-ray" style={{ '--ct-a': "-28deg", '--ct-c': "var(--color-4)" } as CSSProperties}>
            <span className="ct-swing">
              <span className="ct-band" />
            </span>
          </span>
          {" "}
          <span className="ct-ray" style={{ '--ct-a': "14deg", '--ct-c': "var(--color-8)" } as CSSProperties}>
            <span className="ct-swing">
              <span className="ct-band" />
            </span>
          </span>
          {" "}
          <span className="ct-ray" style={{ '--ct-a': "58deg", '--ct-c': "var(--color-7)" } as CSSProperties}>
            <span className="ct-swing">
              <span className="ct-band" />
            </span>
          </span>
          {" "}
          <span className="ct-ray" style={{ '--ct-a': "98deg", '--ct-c': "var(--color-6)" } as CSSProperties}>
            <span className="ct-swing">
              <span className="ct-band" />
            </span>
          </span>
          {" "}
          <span className="ct-ray" style={{ '--ct-a': "138deg", '--ct-c': "var(--color-8)" } as CSSProperties}>
            <span className="ct-swing">
              <span className="ct-band" />
            </span>
          </span>
        </div>
        <div className="ct-inner">
          <h2 className="ct-title m-text-2" id="contact-title">Sit at the table</h2>
          <p className="ct-lead m-text">Come to a free taster evening: an hour with a nib, a pencil and a tutor, every second Monday at 18:30. Write or call and we'll keep you a seat.</p>
          {" "}
          <a data-8b-placeholder="email" className="m-btn" href="mailto:hello@ductus.example?subject=Taster%20evening">
            <span className="m-btn__label">Book a free taster</span>
          </a>
        </div>
      </div>
      <dl className="ct-details" data-8b-items="">
        <div>
          <dt className="m-text-3">studio</dt>
          <dd className="m-text-5">Studio 1, 1 Example Street, Glasgow G1 0AA</dd>
        </div>
        <div>
          <dt className="m-text-3">phone</dt>
          <dd className="m-text-5">
            <a data-8b-placeholder="phone" href="tel:+441410000000">+44 141 000 0000</a>
          </dd>
        </div>
        <div>
          <dt className="m-text-3">email</dt>
          <dd className="m-text-5">
            <a data-8b-placeholder="email" href="mailto:hello@ductus.example">hello@ductus.example</a>
          </dd>
        </div>
        <div>
          <dt className="m-text-3">office</dt>
          <dd className="m-text-5">Mon–Fri, 12:00–18:00</dd>
        </div>
      </dl>
    </section>
  );
}
