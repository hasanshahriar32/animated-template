import type { CSSProperties } from 'react';

/** panels: giant Panels title and seven priced test panels beside a sticky index of 48 markers (animation: scene:panels) */
export default function Panels() {
  return (
    <section id="panels" data-8b-section="panels">
      <div className="mq" data-8b-motion="marquee">
        <div className="mq__track">
          <div className="mq__pair" data-8b-copies="4">
            <h2 className="m-text-3" style={{ '--len': "6" } as CSSProperties}>Panels</h2>
            <span className="mq__star" aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <g>
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(0 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(30 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(60 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(90 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(120 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(150 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(180 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(210 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(240 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(270 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(300 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(330 50 50)" />
                </g>
              </svg>
            </span>
          </div>
        </div>
      </div>
      <div className="pn__intro">
        <p className="m-text-2 pn__lead">Seven panels, priced in full. <span className="m-text-2__dim">Every marker comes from the same arm in the same ten minutes.</span></p>
      </div>
      <div className="pn__grid">
        <ol className="pn__cards" data-8b-items="">
          <li className="pn__card" data-8b-motion="step" data-8b-enter="60% toggle" data-markers="hb hct rbc wbc plt mcv alt ast ggt alp bili alb creat egfr urea chol ldl hdl trig hba1c glucose">
            <div className="pn__head">
              <h3 className="m-text-5 pn__name">Essentials</h3>
              <span className="m-text-5 pn__price">£79</span>
            </div>
            <p className="m-text pn__desc">The yearly check: blood count, liver, kidneys, cholesterol and sugar.</p>
            <div className="pn__foot">
              <span className="m-badge">Next morning</span>
              <a className="m-link" href="#contact">Book Essentials</a>
            </div>
          </li>
          <li className="pn__card" data-8b-motion="step" data-8b-enter="60% toggle" data-markers="hb rbc mcv ferritin iron tsat tibc vitd b12 folate mg tsh">
            <div className="pn__head">
              <h3 className="m-text-5 pn__name">Energy &amp; Iron</h3>
              <span className="m-text-5 pn__price">£69</span>
            </div>
            <p className="m-text pn__desc">For tiredness that a good night's sleep doesn't fix.</p>
            <div className="pn__foot">
              <span className="m-badge">Next morning</span>
              <a className="m-link" href="#contact">Book Energy &amp; Iron</a>
            </div>
          </li>
          <li className="pn__card" data-8b-motion="step" data-8b-enter="60% toggle" data-markers="tsh ft4 ft3 tpo">
            <div className="pn__head">
              <h3 className="m-text-5 pn__name">Thyroid</h3>
              <span className="m-text-5 pn__price">£49</span>
            </div>
            <p className="m-text pn__desc">For weight, mood and temperature that won't settle.</p>
            <div className="pn__foot">
              <span className="m-badge">Next morning</span>
              <a className="m-link" href="#contact">Book Thyroid</a>
            </div>
          </li>
          <li className="pn__card" data-8b-motion="step" data-8b-enter="60% toggle" data-markers="e2 prog lh fsh testo shbg prl amh tsh ferritin">
            <div className="pn__head">
              <h3 className="m-text-5 pn__name">Women's Hormones</h3>
              <span className="m-text-5 pn__price">£119</span>
            </div>
            <p className="m-text pn__desc">Cycle, fertility and perimenopause, timed to the right day of your cycle.</p>
            <div className="pn__foot">
              <span className="m-badge">Three days</span>
              <a className="m-link" href="#contact">Book Women's Hormones</a>
            </div>
          </li>
          <li className="pn__card" data-8b-motion="step" data-8b-enter="60% toggle" data-markers="testo shbg e2 lh fsh prl psa cortisol hb hct">
            <div className="pn__head">
              <h3 className="m-text-5 pn__name">Men's Hormones</h3>
              <span className="m-text-5 pn__price">£99</span>
            </div>
            <p className="m-text pn__desc">Energy, drive and recovery, drawn before ten in the morning.</p>
            <div className="pn__foot">
              <span className="m-badge">Three days</span>
              <a className="m-link" href="#contact">Book Men's Hormones</a>
            </div>
          </li>
          <li className="pn__card" data-8b-motion="step" data-8b-enter="60% toggle" data-markers="chol ldl hdl trig apob lpa crp hba1c glucose insulin urate">
            <div className="pn__head">
              <h3 className="m-text-5 pn__name">Heart &amp; Metabolism</h3>
              <span className="m-text-5 pn__price">£89</span>
            </div>
            <p className="m-text pn__desc">The risk you can't feel yet, measured while it is still easy to change.</p>
            <div className="pn__foot">
              <span className="m-badge">Next morning</span>
              <a className="m-link" href="#contact">Book Heart &amp; Metabolism</a>
            </div>
          </li>
          <li className="pn__card" data-8b-motion="step" data-8b-enter="60% toggle" data-markers="*">
            <div className="pn__head">
              <h3 className="m-text-5 pn__name">The Whole Picture</h3>
              <span className="m-text-5 pn__price">£189</span>
            </div>
            <p className="m-text pn__desc">Everything above, read together by one doctor, with a ten-minute call to go through it.</p>
            <div className="pn__foot">
              <span className="m-badge">Three days</span>
              <a className="m-link" href="#contact">Book The Whole Picture</a>
            </div>
          </li>
        </ol>
        <div className="pn__index-wrap">
          <div className="pn__index">
            <p className="m-text-4 pn__index-label">Every marker we measure</p>
            <ul className="pn__markers" data-8b-items="">
              <li className="pn__marker" data-id="hb">Haemoglobin</li>
              <li className="pn__marker" data-id="hct">Haematocrit</li>
              <li className="pn__marker" data-id="rbc">Red cells</li>
              <li className="pn__marker" data-id="wbc">White cells</li>
              <li className="pn__marker" data-id="plt">Platelets</li>
              <li className="pn__marker" data-id="mcv">MCV</li>
              <li className="pn__marker" data-id="ferritin">Ferritin</li>
              <li className="pn__marker" data-id="iron">Serum iron</li>
              <li className="pn__marker" data-id="tsat">Transferrin saturation</li>
              <li className="pn__marker" data-id="tibc">TIBC</li>
              <li className="pn__marker" data-id="vitd">Vitamin D</li>
              <li className="pn__marker" data-id="b12">Vitamin B12</li>
              <li className="pn__marker" data-id="folate">Folate</li>
              <li className="pn__marker" data-id="mg">Magnesium</li>
              <li className="pn__marker" data-id="tsh">TSH</li>
              <li className="pn__marker" data-id="ft4">Free T4</li>
              <li className="pn__marker" data-id="ft3">Free T3</li>
              <li className="pn__marker" data-id="tpo">TPO antibodies</li>
              <li className="pn__marker" data-id="chol">Total cholesterol</li>
              <li className="pn__marker" data-id="ldl">LDL</li>
              <li className="pn__marker" data-id="hdl">HDL</li>
              <li className="pn__marker" data-id="trig">Triglycerides</li>
              <li className="pn__marker" data-id="apob">ApoB</li>
              <li className="pn__marker" data-id="lpa">Lipoprotein(a)</li>
              <li className="pn__marker" data-id="crp">hs-CRP</li>
              <li className="pn__marker" data-id="hba1c">HbA1c</li>
              <li className="pn__marker" data-id="glucose">Glucose</li>
              <li className="pn__marker" data-id="insulin">Insulin</li>
              <li className="pn__marker" data-id="urate">Uric acid</li>
              <li className="pn__marker" data-id="alt">ALT</li>
              <li className="pn__marker" data-id="ast">AST</li>
              <li className="pn__marker" data-id="ggt">GGT</li>
              <li className="pn__marker" data-id="alp">ALP</li>
              <li className="pn__marker" data-id="bili">Bilirubin</li>
              <li className="pn__marker" data-id="alb">Albumin</li>
              <li className="pn__marker" data-id="creat">Creatinine</li>
              <li className="pn__marker" data-id="egfr">eGFR</li>
              <li className="pn__marker" data-id="urea">Urea</li>
              <li className="pn__marker" data-id="e2">Oestradiol</li>
              <li className="pn__marker" data-id="prog">Progesterone</li>
              <li className="pn__marker" data-id="lh">LH</li>
              <li className="pn__marker" data-id="fsh">FSH</li>
              <li className="pn__marker" data-id="testo">Testosterone</li>
              <li className="pn__marker" data-id="shbg">SHBG</li>
              <li className="pn__marker" data-id="prl">Prolactin</li>
              <li className="pn__marker" data-id="cortisol">Cortisol</li>
              <li className="pn__marker" data-id="amh">AMH</li>
              <li className="pn__marker" data-id="psa">PSA</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
