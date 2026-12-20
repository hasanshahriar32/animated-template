/** opening: two screens: a full-screen photo of a carer and an older woman with headline, phone button and three facts, then a hello with a close-up photo and a short intro (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op-first on-dark">
        <div className="op-photo">
          <div className="op-photo-in">
            <img src="https://images.unsplash.com/photo-1685608625845-184d982f3f69?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8b2xkZXIlMjB3b21hbiUyMHdpdGglMjBjYXJlciUyMGF0JTIwaG9tZXxlbnwxfDB8fHwxNzkxNDcxMTkxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A carer and an older woman talking over cups of tea at a sunny table" width="1600" height="1067" fetchPriority="high" />
          </div>
          <div className="op-light" aria-hidden="true" />
          <div className="op-scrim" aria-hidden="true" />
          <div className="op-shade" aria-hidden="true" />
        </div>
        <div className="op-copy">
          <div className="op-intro">
            <p className="op-tag"><span className="dots-box" aria-hidden="true"><svg className="dots" viewBox="0 0 10 14"><circle cx="2" cy="2" r="1.6" /><circle cx="8" cy="2" r="1.6" /><circle cx="2" cy="7" r="1.6" /><circle cx="8" cy="7" r="1.6" /><circle cx="2" cy="12" r="1.6" /><circle cx="8" cy="12" r="1.6" /></svg></span>Always kind. Never in a hurry.</p>
            <h1 className="m-text-2">Help at home, at a <em>gentler</em> pace<span className="op-stop">.</span></h1>
          </div>
          <div className="op-intro-2">
            <p className="op-lede m-text-4">Linnet carers help with washing, meals, medicines and a walk to the shops, so that home stays home.</p>
            <div className="op-actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Arrange a visit</span>
                <svg className="m-btn__dots" viewBox="0 0 10 14" aria-hidden="true">
                  <circle cx="2" cy="2" r="1.6" />
                  <circle cx="8" cy="2" r="1.6" />
                  <circle cx="2" cy="7" r="1.6" />
                  <circle cx="8" cy="7" r="1.6" />
                  <circle cx="2" cy="12" r="1.6" />
                  <circle cx="8" cy="12" r="1.6" />
                </svg>
              </a>
              {" "}
              <a data-8b-placeholder="phone" className="m-btn-2" href="tel:+441310000000">
                <span className="m-btn__label">0131 000 0000</span>
                <svg className="m-btn__dots" viewBox="0 0 10 14" aria-hidden="true">
                  <circle cx="2" cy="2" r="1.6" />
                  <circle cx="8" cy="2" r="1.6" />
                  <circle cx="2" cy="7" r="1.6" />
                  <circle cx="8" cy="7" r="1.6" />
                  <circle cx="2" cy="12" r="1.6" />
                  <circle cx="8" cy="12" r="1.6" />
                </svg>
              </a>
            </div>
            <ul className="op-facts m-text-4">
              <li>Visits from 45 minutes</li>
              <li>The same two or three carers</li>
              <li>No contract</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="op-second">
        <h2 className="op-hello m-text-2"><span className="op-line">Hello,</span> <span className="op-line m-hush">we’re Linnet.</span></h2>
        <div className="op-card m-frame">
          <img src="https://images.unsplash.com/photo-1630850981807-e13ffbdd6046?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c2VuaW9yJTIwaGFuZHMlMjBob2xkaW5nJTIwdGVhJTIwY3VwfGVufDF8MHx8fDE3OTE0NzExODl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1030&q=60" alt="One hand passing a small cup of tea into another" width="1600" height="899" loading="lazy" />
        </div>
        <div className="op-about">
          <p className="m-text">We’re a small home care team in Edinburgh and Leith. We visit older people in their own homes, once a week or four times a day, and we keep sending the same few faces.</p>
          <p>
            <a className="m-link" href="#day">See a day of visits</a>
          </p>
        </div>
      </div>
    </section>
  );
}
