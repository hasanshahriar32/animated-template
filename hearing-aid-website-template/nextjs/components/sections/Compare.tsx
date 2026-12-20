import type { CSSProperties } from 'react';

/** compare: comparison table of the centre against a typical chain, eight rows, with the centre's column drawn in navy (animation: scene:compare) */
export default function Compare() {
  return (
    <section id="compare" data-8b-section="compare">
      <div className="co__head">
        <h2 className="m-text-3 co__title" data-8b-motion="tune" style={{ '--tune-color-1-to': "11", '--tune-color-2-to': "12", '--tune-color-3-to': "15" } as CSSProperties}>Independent, not a chain.</h2>
        <p className="m-text-4 co__lead">No sales targets, no house brand, no commission. This is what that changes once you sit down with us.</p>
      </div>
      <table className="co__table">
        <caption className="sr-only">Earshot compared with a typical high-street hearing chain</caption>
        {" "}
        <colgroup>
          <col />
          <col />
          <col />
        </colgroup>
        {" "}
        <thead>
          <tr>
            <th scope="col" className="m-text-5">What you get</th>
            <th scope="col" className="co__us">
              <span className="co__brand"><svg viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="14" cy="14" r="3.2" /><path d="M8.3 19.7a8 8 0 0 1 0-11.4M19.7 8.3a8 8 0 0 1 0 11.4" /></svg>Earshot</span>
            </th>
            <th scope="col" className="m-text-5 co__them">A typical chain</th>
          </tr>
        </thead>
        <tbody data-8b-items="">
          <tr>
            <th scope="row">A full hour for your test</th>
            <td className="co__us">
              <svg className="co__mark co__tick" viewBox="0 0 26 26" fill="none" strokeWidth="2" aria-hidden="true">
                <circle cx="13" cy="13" r="12" />
                <path d="m8 13.4 3.4 3.4 6.6-7" />
              </svg>
              <span className="sr-only">Yes</span>
            </td>
            <td className="co__them">
              <svg className="co__mark co__cross" viewBox="0 0 26 26" fill="none" strokeWidth="1.5" aria-hidden="true">
                <circle cx="13" cy="13" r="11.5" />
                <path d="m9.5 9.5 7 7m0-7-7 7" />
              </svg>
              <span className="sr-only">No, often twenty minutes</span>
            </td>
          </tr>
          <tr>
            <th scope="row">The same audiologist at every visit</th>
            <td className="co__us">
              <svg className="co__mark co__tick" viewBox="0 0 26 26" fill="none" strokeWidth="2" aria-hidden="true">
                <circle cx="13" cy="13" r="12" />
                <path d="m8 13.4 3.4 3.4 6.6-7" />
              </svg>
              <span className="sr-only">Yes</span>
            </td>
            <td className="co__them">
              <svg className="co__mark co__cross" viewBox="0 0 26 26" fill="none" strokeWidth="1.5" aria-hidden="true">
                <circle cx="13" cy="13" r="11.5" />
                <path d="m9.5 9.5 7 7m0-7-7 7" />
              </svg>
              <span className="sr-only">No</span>
            </td>
          </tr>
          <tr>
            <th scope="row">Every major manufacturer to choose from</th>
            <td className="co__us">
              <svg className="co__mark co__tick" viewBox="0 0 26 26" fill="none" strokeWidth="2" aria-hidden="true">
                <circle cx="13" cy="13" r="12" />
                <path d="m8 13.4 3.4 3.4 6.6-7" />
              </svg>
              <span className="sr-only">Yes</span>
            </td>
            <td className="co__them">
              <svg className="co__mark co__cross" viewBox="0 0 26 26" fill="none" strokeWidth="1.5" aria-hidden="true">
                <circle cx="13" cy="13" r="11.5" />
                <path d="m9.5 9.5 7 7m0-7-7 7" />
              </svg>
              <span className="sr-only">No, mostly one house brand</span>
            </td>
          </tr>
          <tr>
            <th scope="row">Real-ear measurement at every fitting</th>
            <td className="co__us">
              <svg className="co__mark co__tick" viewBox="0 0 26 26" fill="none" strokeWidth="2" aria-hidden="true">
                <circle cx="13" cy="13" r="12" />
                <path d="m8 13.4 3.4 3.4 6.6-7" />
              </svg>
              <span className="sr-only">Yes</span>
            </td>
            <td className="co__them">
              <svg className="co__mark co__cross" viewBox="0 0 26 26" fill="none" strokeWidth="1.5" aria-hidden="true">
                <circle cx="13" cy="13" r="11.5" />
                <path d="m9.5 9.5 7 7m0-7-7 7" />
              </svg>
              <span className="sr-only">Rarely</span>
            </td>
          </tr>
          <tr>
            <th scope="row">Sixty days to try at home</th>
            <td className="co__us">
              <svg className="co__mark co__tick" viewBox="0 0 26 26" fill="none" strokeWidth="2" aria-hidden="true">
                <circle cx="13" cy="13" r="12" />
                <path d="m8 13.4 3.4 3.4 6.6-7" />
              </svg>
              <span className="sr-only">Yes</span>
            </td>
            <td className="co__them">
              <svg className="co__mark co__cross" viewBox="0 0 26 26" fill="none" strokeWidth="1.5" aria-hidden="true">
                <circle cx="13" cy="13" r="11.5" />
                <path d="m9.5 9.5 7 7m0-7-7 7" />
              </svg>
              <span className="sr-only">No, usually thirty days</span>
            </td>
          </tr>
          <tr>
            <th scope="row">Four years of aftercare in the price</th>
            <td className="co__us">
              <svg className="co__mark co__tick" viewBox="0 0 26 26" fill="none" strokeWidth="2" aria-hidden="true">
                <circle cx="13" cy="13" r="12" />
                <path d="m8 13.4 3.4 3.4 6.6-7" />
              </svg>
              <span className="sr-only">Yes</span>
            </td>
            <td className="co__them">
              <svg className="co__mark co__cross" viewBox="0 0 26 26" fill="none" strokeWidth="1.5" aria-hidden="true">
                <circle cx="13" cy="13" r="11.5" />
                <path d="m9.5 9.5 7 7m0-7-7 7" />
              </svg>
              <span className="sr-only">No, charged per visit</span>
            </td>
          </tr>
          <tr>
            <th scope="row">Home visits when getting out is hard</th>
            <td className="co__us">
              <svg className="co__mark co__tick" viewBox="0 0 26 26" fill="none" strokeWidth="2" aria-hidden="true">
                <circle cx="13" cy="13" r="12" />
                <path d="m8 13.4 3.4 3.4 6.6-7" />
              </svg>
              <span className="sr-only">Yes</span>
            </td>
            <td className="co__them">
              <svg className="co__mark co__cross" viewBox="0 0 26 26" fill="none" strokeWidth="1.5" aria-hidden="true">
                <circle cx="13" cy="13" r="11.5" />
                <path d="m9.5 9.5 7 7m0-7-7 7" />
              </svg>
              <span className="sr-only">No</span>
            </td>
          </tr>
          <tr>
            <th scope="row">Nobody paid on commission</th>
            <td className="co__us">
              <svg className="co__mark co__tick" viewBox="0 0 26 26" fill="none" strokeWidth="2" aria-hidden="true">
                <circle cx="13" cy="13" r="12" />
                <path d="m8 13.4 3.4 3.4 6.6-7" />
              </svg>
              <span className="sr-only">Yes</span>
            </td>
            <td className="co__them">
              <svg className="co__mark co__cross" viewBox="0 0 26 26" fill="none" strokeWidth="1.5" aria-hidden="true">
                <circle cx="13" cy="13" r="11.5" />
                <path d="m9.5 9.5 7 7m0-7-7 7" />
              </svg>
              <span className="sr-only">No</span>
            </td>
          </tr>
        </tbody>
      </table>
    </section>
  );
}
