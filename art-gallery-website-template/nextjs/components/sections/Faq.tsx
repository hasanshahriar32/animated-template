import type { CSSProperties } from 'react';

/** faq: vertical rail "Before you come", an intro with three stars and five questions that open and close */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-rail" aria-hidden="true">
        <p className="m-text-9 fq-rail__type" style={{ '--len': "15" } as CSSProperties}>Before <span className="m-text-9__b">you come</span></p>
      </div>
      <div className="fq-intro">
        <h2 className="m-text-4" id="faq-title" data-8b-motion="rise"><span className="m-text-4__ln">Questions</span> <span className="m-text-4__ln m-text-4__b">for the night</span></h2>
        <p className="m-text-2">Anything else: ask at the door, or write to us before the evening.</p>
        <div className="fq-stars" aria-hidden="true">
          <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true" data-8b-motion="turn">
            <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
            <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
          </svg>
          {" "}
          <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true" data-8b-motion="turn">
            <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
            <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
          </svg>
          {" "}
          <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true" data-8b-motion="turn">
            <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
            <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
          </svg>
        </div>
      </div>
      <div className="fq-list" data-8b-items=":scope > .fq-item">
        <details className="fq-item" data-8b-motion="rule">
          <summary>
            <span className="m-text-8">Is it really open until two?</span>
            <span className="fq-sign" aria-hidden="true" />
          </summary>
          <p className="m-text">Yes, Thursday to Sunday. Last entry is at 01:30; the rooms close at 02:00 and the garden bar ten minutes earlier.</p>
        </details>
        <details className="fq-item" data-8b-motion="rule">
          <summary>
            <span className="m-text-8">Do I need a ticket for the Friday screening?</span>
            <span className="fq-sign" aria-hidden="true" />
          </summary>
          <p className="m-text">Seats are free with the Night Pass and €9 at the door. The hall holds ninety people; pass holders can reserve until Thursday noon.</p>
        </details>
        <details className="fq-item" data-8b-motion="rule">
          <summary>
            <span className="m-text-8">Is the building accessible?</span>
            <span className="fq-sign" aria-hidden="true" />
          </summary>
          <p className="m-text">All four rooms and the hall are step-free, with a lift to the first floor. The light stays low, so ask at the door for a hand torch.</p>
        </details>
        <details className="fq-item" data-8b-motion="rule">
          <summary>
            <span className="m-text-8">Can I bring children?</span>
            <span className="fq-sign" aria-hidden="true" />
          </summary>
          <p className="m-text">Before 22:00, with an adult. After that the rooms are for visitors aged sixteen and over.</p>
        </details>
        <details className="fq-item" data-8b-motion="rule">
          <summary>
            <span className="m-text-8">Can I take photographs?</span>
            <span className="fq-sign" aria-hidden="true" />
          </summary>
          <p className="m-text">Yes, without flash. The Red Room asks for no photographs while its installation is running.</p>
        </details>
      </div>
    </section>
  );
}
