/** faq: five questions in native disclosures inside a manila folder with a tab, beside a heading and a phone button (animation: scene:faq) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-folder">
        <p className="fq-tab m-note">Questions</p>
        <div className="fq-grid">
          <div className="fq-side">
            <h2 id="faq-title" className="m-text-3">Asked at the kitchen table</h2>
            <p className="m-text">The questions we hear on almost every first visit. Anything else, ask Dan on the phone.</p>
            {" "}
            <a data-8b-placeholder="phone" className="m-btn-2" href="tel:+441610000000">
              <span className="m-btn__tile" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
                </svg>
              </span>
              <span className="m-btn__label">0161 000 0000</span>
            </a>
          </div>
          <ul className="fq-list" data-8b-items=":scope > li">
            <li>
              <details>
                <summary>
                  <span className="m-text-4">Do I need planning permission for a rear extension?</span>
                  <span className="m-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M4 10h12M10 4v12" />
                    </svg>
                  </span>
                </summary>
                <p className="m-text">Many single-storey rear extensions fall under permitted development, but terraces and conservation areas have their own limits. We check on the first visit and handle the application or a lawful development certificate when it is needed.</p>
              </details>
            </li>
            <li>
              <details>
                <summary>
                  <span className="m-text-4">How long does a typical job take?</span>
                  <span className="m-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M4 10h12M10 4v12" />
                    </svg>
                  </span>
                </summary>
                <p className="m-text">Bathrooms take four to six weeks, kitchens six to nine, lofts ten to twelve and rear extensions twelve to sixteen. The programme is drawn week by week before we start, and the diary tells you where we are against it.</p>
              </details>
            </li>
            <li>
              <details>
                <summary>
                  <span className="m-text-4">Can we stay in the house during the work?</span>
                  <span className="m-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M4 10h12M10 4v12" />
                    </svg>
                  </span>
                </summary>
                <p className="m-text">Usually, yes. We seal off the work with dust screens, keep a temporary kitchen running when we can and plan the noisy and the no-water days with you in advance.</p>
              </details>
            </li>
            <li>
              <details>
                <summary>
                  <span className="m-text-4">How do payments work?</span>
                  <span className="m-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M4 10h12M10 4v12" />
                    </svg>
                  </span>
                </summary>
                <p className="m-text">A small deposit books your start date. After that you pay in stages tied to finished work, never ahead of it, and five per cent is held until the snag list is empty.</p>
              </details>
            </li>
            <li>
              <details>
                <summary>
                  <span className="m-text-4">Are you insured and certified?</span>
                  <span className="m-icon" aria-hidden="true">
                    <svg viewBox="0 0 20 20">
                      <path d="M4 10h12M10 4v12" />
                    </svg>
                  </span>
                </summary>
                <p className="m-text">Yes. We carry public liability and contract works insurance, our electrics and gas work are certified, and every certificate goes into the handover folder with the drawings.</p>
              </details>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
