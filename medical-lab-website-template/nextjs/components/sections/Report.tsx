import type { CSSProperties } from 'react';

/** report: a sample lab report that sorts itself: three flagged results rise to the top with a doctor's note beside it (animation: scene:report) */
export default function Report() {
  return (
    <section id="report" data-8b-section="report">
      <div className="slab rp__slab">
        <div className="rp__grid">
          <div className="rp__copy">
            <h2 className="m-text-2 rp__title">Your report, sorted by what matters.</h2>
            <p className="m-text rp__intro">Results arrive in the order you should read them. What needs a conversation sits at the top with the doctor's note; everything in range follows.</p>
            <aside className="rp__note m-surface">
              <p className="m-text-4">Doctor's note on this report</p>
              <p className="m-text">Low iron stores and low vitamin D explain the tiredness. Start both supplements and retest in twelve weeks. LDL is a little high: worth a recheck, not a worry.</p>
            </aside>
          </div>
          <div className="rp__track">
            <div className="rp__sheet">
              <p className="rp__sheet-head m-text-4">
                <span>Sample report · The Whole Picture</span>
                <span>Drawn 14 March</span>
              </p>
              <ol className="rp__list" data-8b-items="" data-8b-fixed="10">
                <li className="rp__group m-text-4">Worth a conversation</li>
                <li className="rp__row is-flag" style={{ '--rp-v': "14", '--rp-lo': "30", '--rp-hi': "400" } as CSSProperties}>
                  <span className="rp__tint" aria-hidden="true" />
                  <span className="rp__name">Ferritin</span>
                  <span className="rp__value"><data className="rp__v" value="14">14</data> <small>µg/L</small></span>
                  <span className="rp__bar" aria-hidden="true">
                    <span className="rp__dot" />
                  </span>
                  <span className="rp__range-text m-text-4"><data className="rp__lo" value="30">30</data>–<data className="rp__hi" value="400">400</data></span>
                  <span className="m-badge-2">Low</span>
                </li>
                <li className="rp__row is-flag" style={{ '--rp-v': "38", '--rp-lo': "50", '--rp-hi': "175" } as CSSProperties}>
                  <span className="rp__tint" aria-hidden="true" />
                  <span className="rp__name">Vitamin D</span>
                  <span className="rp__value"><data className="rp__v" value="38">38</data> <small>nmol/L</small></span>
                  <span className="rp__bar" aria-hidden="true">
                    <span className="rp__dot" />
                  </span>
                  <span className="rp__range-text m-text-4"><data className="rp__lo" value="50">50</data>–<data className="rp__hi" value="175">175</data></span>
                  <span className="m-badge-2">Low</span>
                </li>
                <li className="rp__row is-flag" style={{ '--rp-v': "3.4", '--rp-lo': "0", '--rp-hi': "3" } as CSSProperties}>
                  <span className="rp__tint" aria-hidden="true" />
                  <span className="rp__name">LDL</span>
                  <span className="rp__value"><data className="rp__v" value="3.4">3.4</data> <small>mmol/L</small></span>
                  <span className="rp__bar" aria-hidden="true">
                    <span className="rp__dot" />
                  </span>
                  <span className="rp__range-text m-text-4"><data className="rp__lo" value="0">0</data>–<data className="rp__hi" value="3">3.0</data></span>
                  <span className="m-badge-2">High</span>
                </li>
                <li className="rp__group m-text-4">In range</li>
                <li className="rp__row" style={{ '--rp-v': "21", '--rp-lo': "0", '--rp-hi': "33" } as CSSProperties}>
                  <span className="rp__name">ALT</span>
                  <span className="rp__value"><data className="rp__v" value="21">21</data> <small>U/L</small></span>
                  <span className="rp__bar" aria-hidden="true">
                    <span className="rp__dot" />
                  </span>
                  <span className="rp__range-text m-text-4"><data className="rp__lo" value="0">0</data>–<data className="rp__hi" value="33">33</data></span>
                  <span className="m-badge">In range</span>
                </li>
                <li className="rp__row" style={{ '--rp-v': "72", '--rp-lo': "45", '--rp-hi': "84" } as CSSProperties}>
                  <span className="rp__name">Creatinine</span>
                  <span className="rp__value"><data className="rp__v" value="72">72</data> <small>µmol/L</small></span>
                  <span className="rp__bar" aria-hidden="true">
                    <span className="rp__dot" />
                  </span>
                  <span className="rp__range-text m-text-4"><data className="rp__lo" value="45">45</data>–<data className="rp__hi" value="84">84</data></span>
                  <span className="m-badge">In range</span>
                </li>
                <li className="rp__row" style={{ '--rp-v': "134", '--rp-lo': "120", '--rp-hi': "150" } as CSSProperties}>
                  <span className="rp__name">Haemoglobin</span>
                  <span className="rp__value"><data className="rp__v" value="134">134</data> <small>g/L</small></span>
                  <span className="rp__bar" aria-hidden="true">
                    <span className="rp__dot" />
                  </span>
                  <span className="rp__range-text m-text-4"><data className="rp__lo" value="120">120</data>–<data className="rp__hi" value="150">150</data></span>
                  <span className="m-badge">In range</span>
                </li>
                <li className="rp__row" style={{ '--rp-v': "34", '--rp-lo': "20", '--rp-hi': "41" } as CSSProperties}>
                  <span className="rp__name">HbA1c</span>
                  <span className="rp__value"><data className="rp__v" value="34">34</data> <small>mmol/mol</small></span>
                  <span className="rp__bar" aria-hidden="true">
                    <span className="rp__dot" />
                  </span>
                  <span className="rp__range-text m-text-4"><data className="rp__lo" value="20">20</data>–<data className="rp__hi" value="41">41</data></span>
                  <span className="m-badge">In range</span>
                </li>
                <li className="rp__row" style={{ '--rp-v': "0.6", '--rp-lo': "0", '--rp-hi': "5" } as CSSProperties}>
                  <span className="rp__name">hs-CRP</span>
                  <span className="rp__value"><data className="rp__v" value="0.6">0.6</data> <small>mg/L</small></span>
                  <span className="rp__bar" aria-hidden="true">
                    <span className="rp__dot" />
                  </span>
                  <span className="rp__range-text m-text-4"><data className="rp__lo" value="0">0</data>–<data className="rp__hi" value="5">5.0</data></span>
                  <span className="m-badge">In range</span>
                </li>
                <li className="rp__row" style={{ '--rp-v': "1.8", '--rp-lo': "0.3", '--rp-hi': "4.2" } as CSSProperties}>
                  <span className="rp__name">TSH</span>
                  <span className="rp__value"><data className="rp__v" value="1.8">1.8</data> <small>mIU/L</small></span>
                  <span className="rp__bar" aria-hidden="true">
                    <span className="rp__dot" />
                  </span>
                  <span className="rp__range-text m-text-4"><data className="rp__lo" value="0.3">0.3</data>–<data className="rp__hi" value="4.2">4.2</data></span>
                  <span className="m-badge">In range</span>
                </li>
                <li className="rp__row" style={{ '--rp-v': "412", '--rp-lo': "197", '--rp-hi': "771" } as CSSProperties}>
                  <span className="rp__name">Vitamin B12</span>
                  <span className="rp__value"><data className="rp__v" value="412">412</data> <small>ng/L</small></span>
                  <span className="rp__bar" aria-hidden="true">
                    <span className="rp__dot" />
                  </span>
                  <span className="rp__range-text m-text-4"><data className="rp__lo" value="197">197</data>–<data className="rp__hi" value="771">771</data></span>
                  <span className="m-badge">In range</span>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
