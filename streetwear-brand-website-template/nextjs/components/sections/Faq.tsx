import type { CSSProperties } from 'react';

/** questions: heading splash with an email link beside five native details questions */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="questions">
      <div className="fq-splash" data-8b-motion="slap" data-turn="-8" style={{ '--slap-rotate-from': "-8deg", '--slap-rotate-to': "0deg", '--slap-delay': "0s" } as CSSProperties}>
        <svg className="fq-bg" viewBox="0 0 420 420" preserveAspectRatio="none" aria-hidden="true">
          <path d="M376.1 189.1C374.8 212.9 360 241.4 349 273.7C338 306 342.2 335.1 321.2 350.5C300.1 366 270.7 337.5 243.7 350.9C216.7 364.3 213.5 424.5 186.3 417.5C159 410.5 129.6 346.4 107.3 315.9C84.9 285.3 86.4 287.2 74.5 264.7C62.6 242.3 51 232.1 47.9 203.6C44.7 175.1 42.3 145.6 58.7 122.3C75.2 99.1 103.6 101 130.3 87.5C157 74 170.4 66.2 192.3 54.8C214.1 43.4 215.7 29.1 239.7 30.7C263.6 32.2 289 37.8 312.1 62.7C335.2 87.5 342.5 129.8 355.3 155.1C368.1 180.4 377.4 165.4 376.1 189.1Z" />
        </svg>
        {" "}
        <h2 className="m-text-2">Ask us<br />anything</h2>
        {" "}
        <svg className="fq-arrow" viewBox="0 0 90 40" aria-hidden="true" data-8b-motion="scrawl" data-8b-enter="82.5%" style={{ '--scrawl-len': "118px" } as CSSProperties}>
          <path d="M4 30c24-14 46-18 76-14M66 4l14 12-14 12" />
        </svg>
        {" "}
        <a data-8b-placeholder="email" className="m-link" href="mailto:hello@scrawl.example">
          <span className="m-link__label">hello@scrawl.example</span>
          <svg className="m-link__line" viewBox="0 0 120 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M2 6c14-5 22 4 36 0s24-5 38 0 26 4 42-1" />
          </svg>
        </a>
      </div>
      <div className="fq-list" data-8b-items=":scope > details">
        <details>
          <summary>
            <span className="m-text-6">When do drops land?</span>
            <span className="m-btn-3" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M10 4v12M4 10h12" />
              </svg>
            </span>
          </summary>
          <p className="m-text">Every other Friday at 6 pm CET, online and in the studio shop at the same minute. The calendar above lists the next five.</p>
        </details>
        <details>
          <summary>
            <span className="m-text-6">How do I send a doodle?</span>
            <span className="m-btn-3" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M10 4v12M4 10h12" />
              </svg>
            </span>
          </summary>
          <p className="m-text">Photograph it in daylight and email it to doodles@scrawl.example before the last Sunday of the month. Paper, napkins and phone sketches all count.</p>
        </details>
        <details>
          <summary>
            <span className="m-text-6">What if my doodle is picked?</span>
            <span className="m-btn-3" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M10 4v12M4 10h12" />
              </svg>
            </span>
          </summary>
          <p className="m-text">You get a fee, ten percent of the print's sales, a box of the finished pieces and your name on every tag.</p>
        </details>
        <details>
          <summary>
            <span className="m-text-6">Shipping and returns</span>
            <span className="m-btn-3" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M10 4v12M4 10h12" />
              </svg>
            </span>
          </summary>
          <p className="m-text">We ship worldwide in recycled mailers. Returns are free within 30 days, unworn and unwashed.</p>
        </details>
        <details>
          <summary>
            <span className="m-text-6">How do the sizes run?</span>
            <span className="m-btn-3" aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M10 4v12M4 10h12" />
              </svg>
            </span>
          </summary>
          <p className="m-text">Boxy and a touch long. Take your usual size for the intended fit, one down for a closer one.</p>
        </details>
      </div>
    </section>
  );
}
