/** faq: seven questions as native details elements, with a reading band that follows the middle of the screen (animation: scene:faq) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="l-grid">
        <div className="fq-side">
          <h2 className="m-text-2" id="faq-title">Questions we hear <span className="m-mark" data-8b-motion="mark">at the desk</span> every day.</h2>
          <p className="m-text">Anything else, ask a librarian at any branch or through the form below.</p>
        </div>
        <div className="fq-list" data-8b-items="">
          <details className="fq-item">
            <summary>
              <span className="m-text-3">Do I need a card to come in?</span>
              <span className="fq-icon" aria-hidden="true" />
              <span className="fq-rule" aria-hidden="true" />
            </summary>
            <div className="fq-answer m-text">
              <p>No. Every building, reading room and event is open to anyone during opening hours. You only need a card to take things home.</p>
            </div>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">What happens if I return something late?</span>
              <span className="fq-icon" aria-hidden="true" />
              <span className="fq-rule" aria-hidden="true" />
            </summary>
            <div className="fq-answer m-text">
              <p>Nothing. We stopped charging late fees in 2019 and simply send a reminder. Lost or damaged items are replaced at cost.</p>
            </div>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">Can I return things to a different branch?</span>
              <span className="fq-icon" aria-hidden="true" />
              <span className="fq-rule" aria-hidden="true" />
            </summary>
            <div className="fq-answer m-text">
              <p>Yes. Drop anything at any of the nine branches, or in the return boxes outside Central and Eastgate, which are open all night.</p>
            </div>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">How do I book a desk or a room?</span>
              <span className="fq-icon" aria-hidden="true" />
              <span className="fq-rule" aria-hidden="true" />
            </summary>
            <div className="fq-answer m-text">
              <p>Desks and group rooms can be booked online up to two weeks ahead, for up to four hours a day. Walk-ins get whatever is free.</p>
            </div>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">Are the e-books really free?</span>
              <span className="fq-icon" aria-hidden="true" />
              <span className="fq-rule" aria-hidden="true" />
            </summary>
            <div className="fq-answer m-text">
              <p>Yes, with a card. Install the library app, sign in with your card number and PIN, and borrow up to ten e-books and audiobooks at a time.</p>
            </div>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">Can I bring children, a laptop, my lunch?</span>
              <span className="fq-icon" aria-hidden="true" />
              <span className="fq-rule" aria-hidden="true" />
            </summary>
            <div className="fq-answer m-text">
              <p>Children always. Laptops and phones on silent. Lunch on the Steps and in the café, but not in the Reading Hall.</p>
            </div>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">Do you accept donated books?</span>
              <span className="fq-icon" aria-hidden="true" />
              <span className="fq-rule" aria-hidden="true" />
            </summary>
            <div className="fq-answer m-text">
              <p>We take recent books in good condition at Central on Saturday mornings. Older ones go to our book sale in spring and autumn.</p>
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
