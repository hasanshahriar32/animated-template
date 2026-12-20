import type { CSSProperties } from 'react';

/** regions: black card with a ring of 16 city codes, a sweeping hand and the rule for when a page goes out (animation: scene:regions) */
export default function Regions() {
  return (
    <section className="regions" id="regions" data-8b-section="regions" aria-labelledby="regions-title">
      <div className="u-wrap">
        <div className="rg-card m-surface-2">
          <div className="rg-copy">
            <h2 className="m-text-2 rg-title" id="regions-title">Checked from 16 cities. <span className="m-text-2__dim">Every 30 seconds.</span></h2>
            <p className="m-text-4 rg-lead">One failed check is a hiccup. Two regions agreeing is an outage. Quietpage only pages when a second city confirms, so the alert that wakes you is real.</p>
            <ul className="rg-rules" data-8b-items="">
              <li>
                <strong className="m-text-6">One region fails</strong>
                <span>Three others retry within ten seconds.</span>
              </li>
              <li>
                <strong className="m-text-6">Two regions agree</strong>
                <span>The incident opens and on-call is paged.</span>
              </li>
              <li>
                <strong className="m-text-6">Every region passes</strong>
                <span>Resolved on its own, timeline saved.</span>
              </li>
            </ul>
          </div>
          <div className="rg-track">
            <div className="rg-stage">
              <div className="rg-ring" style={{ '--rg-n': "16" } as CSSProperties}>
                <svg className="rg-svg" viewBox="0 0 400 400" aria-hidden="true">
                  <circle className="rg-base" cx="200" cy="200" r="150" />
                  <path className="rg-arc" d="M200 50a150 150 0 1 1-.01 0" pathLength="1" />
                </svg>
                {" "}
                <span className="rg-hand" aria-hidden="true" />
                {" "}
                <ol className="rg-cities" data-8b-items="" data-8b-fixed="16" aria-label="Check regions, clockwise from the top">
                  <li className="rg-city" style={{ '--i': "0" } as CSSProperties}>
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="Virginia">IAD</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "1" } as CSSProperties}>
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="Toronto">YYZ</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "2" } as CSSProperties}>
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="London">LHR</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "3" } as CSSProperties} data-fails="">
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="Paris">CDG</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "4" } as CSSProperties} data-fails="">
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="Frankfurt">FRA</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "5" } as CSSProperties}>
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="Stockholm">ARN</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "6" } as CSSProperties}>
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="Johannesburg">JNB</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "7" } as CSSProperties}>
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="Dubai">DXB</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "8" } as CSSProperties}>
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="Mumbai">BOM</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "9" } as CSSProperties}>
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="Singapore">SIN</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "10" } as CSSProperties}>
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="Hong Kong">HKG</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "11" } as CSSProperties}>
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="Tokyo">NRT</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "12" } as CSSProperties}>
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="Sydney">SYD</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "13" } as CSSProperties}>
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="Oregon">PDX</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "14" } as CSSProperties}>
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="Chicago">ORD</abbr>
                  </li>
                  <li className="rg-city" style={{ '--i': "15" } as CSSProperties}>
                    <span className="rg-dot" aria-hidden="true" />
                    <abbr className="m-text-3 rg-code" title="São Paulo">GRU</abbr>
                  </li>
                </ol>
                <div className="rg-center">
                  <p className="m-text-5 rg-ok">All 16 regions up</p>
                  <p className="m-text-5 rg-alert">Two regions agree: down</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
