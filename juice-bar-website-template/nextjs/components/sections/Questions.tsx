/** questions: five questions and answers in native details elements */
export default function Questions() {
  return (
    <section id="questions" className="x-wrap" data-8b-section="questions">
      <div className="u-grid">
        <h2 className="m-text-2" data-8b-motion="ink">Before you ask</h2>
        <div className="u-list" data-8b-items="">
          <details>
            <summary>
              <span className="m-text-6">How long does a juice keep?</span>
              <span className="u-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">Three days in a fridge. It is at its best the day it is pressed, which is why we only sell it that day.</p>
          </details>
          <details>
            <summary>
              <span className="m-text-6">Is it pasteurised?</span>
              <span className="u-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">No. Cold-pressed here means no heat and no high-pressure treatment, which is also why it does not keep for weeks.</p>
          </details>
          <details>
            <summary>
              <span className="m-text-6">Can I bring my own bottle?</span>
              <span className="u-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">Yes. Any clean bottle with a lid, and we take 30p off.</p>
          </details>
          <details>
            <summary>
              <span className="m-text-6">Do you deliver single bottles?</span>
              <span className="u-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">Not yet. Deliveries are weekly cases only, on Monday and Thursday mornings, anywhere from EH1 to EH17.</p>
          </details>
          <details>
            <summary>
              <span className="m-text-6">What about allergens?</span>
              <span className="u-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">Every bottle lists what is in it. The press also handles celery, and on Thursdays almonds for the almond milk, so tell us at the counter if you are allergic.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
