import type { CSSProperties } from 'react';

/** opening: two screens: a landscape with the headline, a price card and opening hours, then a red screen with a statement, three facts and a quote (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op__one" data-8b-box="opening-one@section">
        <div className="op__band">
          <div className="op__band-move">
            <img srcSet="https://images.unsplash.com/photo-1762457189347-9061d9687390?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bWlzdHklMjBoaWxscyUyMHNvZnQlMjBsaWdodHxlbnwxfDB8fHwxNzkxNDcxMzQxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=950&q=60 950w, https://images.unsplash.com/photo-1762457189347-9061d9687390?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bWlzdHklMjBoaWxscyUyMHNvZnQlMjBsaWdodHxlbnwxfDB8fHwxNzkxNDcxMzQxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1340&q=60 1340w" sizes="(max-width: 767px) 316px, 105vw" className="op__band-img" src="https://images.unsplash.com/photo-1762457189347-9061d9687390?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bWlzdHklMjBoaWxscyUyMHNvZnQlMjBsaWdodHxlbnwxfDB8fHwxNzkxNDcxMzQxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1340&q=60" alt="Misty green hills with scattered trees at sunrise" width="1600" height="1067" fetchPriority="high" />
          </div>
        </div>
        <div className="op__copy">
          <h1 className="m-text-2 op__title">
            <span className="op__line">
              <span className="op__line-in m-text-2__dim">One drop<span className="op__dot" data-8b-box="opening-dot@section">.</span></span>
            </span>
            <span className="op__line">
              <span className="op__line-in">The whole picture.</span>
            </span>
          </h1>
          <p className="m-text op__lede">Private blood tests in Marylebone and at home. Forty-eight markers from a single draw, results by the next morning, and every report read by a GP before it reaches you.</p>
          <div className="op__actions">
            <a className="m-btn" href="#contact">
              <span className="m-btn__tile" aria-hidden="true">
                <svg viewBox="0 0 20 20">
                  <path d="M4 5l5 5-5 5M10 5l5 5-5 5" />
                </svg>
              </span>
              <span className="m-btn__label">Book a blood test</span>
            </a>
            {" "}
            <a className="m-link" href="#panels">See the seven panels</a>
          </div>
        </div>
        <div className="op__card-wrap">
          <a className="op__card" href="#panels">
            {" "}
            <span className="op__card-photo">
              <img className="op__card-img" src="https://images.unsplash.com/photo-1656337426953-554b8e5b50f5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Ymxvb2QlMjBzYW1wbGUlMjB0dWJlcyUyMGxhYm9yYXRvcnl8ZW58MXwwfHx8MTc5MTQ3MTE2MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=410&q=60" alt="Rows of sample tubes with red caps in a laboratory rack" width="1600" height="1067" />
            </span>
            {" "}
            <span className="op__card-text">
              <span className="m-text-5">The Whole Picture</span>
              <span className="m-text-4">48 markers · £189</span>
            </span>
            {" "}
          </a>
        </div>
        <p className="m-text-4 op__note">Open every day, 07:00–19:00 · 1 Example Mews, London W1G</p>
        <div className="op__flood" aria-hidden="true" />
      </div>
      <div className="op__two" data-8b-box="opening-two@section">
        <p className="m-text-2 op__statement" data-8b-split="words">Most labs send you a PDF of numbers. We send what they mean: every result read by a doctor, flagged in plain words and set beside your last draw.</p>
        <div className="op__bento" data-8b-items="" data-8b-fixed="4">
          <article className="op__cell m-surface" style={{ '--opening-article-op-cell-translate-from-2': "70px" } as CSSProperties}>
            <h2 className="m-text-5">By tomorrow morning</h2>
            <p className="m-text op__muted">Most panels are reported within a day of the draw, weekends included. Hormones and vitamins can take three.</p>
          </article>
          <article className="op__cell op__cell--photo m-surface-2" style={{ '--opening-article-op-cell-translate-from-2': "100px" } as CSSProperties}>
            <img src="https://images.unsplash.com/photo-1625131135576-97ddbb6f063c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGhsZWJvdG9taXN0JTIwYmxvb2QlMjBkcmF3JTIwYXJtfGVufDF8MHx8fDE3OTE0NzExNjN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=60" alt="A nurse in gloves pressing a plaster onto a patient's arm after a blood draw" width="1600" height="1067" loading="lazy" />
            {" "}
            <p className="m-text op__caption">Drawn by nurses who do forty a day. Most people say they barely felt it.</p>
          </article>
          <article className="op__cell m-surface-2" style={{ '--opening-article-op-cell-translate-from-2': "130px" } as CSSProperties}>
            <h2 className="m-text-5">Read before it reaches you</h2>
            <p className="m-text op__muted">A GP writes a note on every report: what is fine, what to watch and what to do next.</p>
          </article>
          <figure className="op__cell m-surface" style={{ '--opening-article-op-cell-translate-from-2': "160px" } as CSSProperties}>
            <blockquote className="op__quote">
              <p>“Three ‘normal’ results elsewhere. Ferrin’s doctor saw my ferritin had halved in a year.”</p>
            </blockquote>
            <figcaption className="m-text-4 op__muted">Hana R., patient since 2024</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
