/** faq: five questions and answers in native details elements */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-grid u-wrap">
        <div className="fq-head">
          <h2 id="faq-title" className="m-text-3" data-8b-motion="slide">Questions grown-ups ask</h2>
          <p className="m-text-4" data-8b-motion="slide">Kids mostly ask where the toilet is. It's upstairs, past the puzzles.</p>
        </div>
        <div className="fq-list" data-8b-items=":scope > details">
          <details>
            <summary>
              <span className="m-text-7 fq-q">Can kids play with the toys in the shop?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Yes. Everything with a “try me” tag is open, and the play table upstairs always has something set up.</p>
          </details>
          <details>
            <summary>
              <span className="m-text-7 fq-q">Do you post orders?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">We post anywhere in the UK. Call or email with what you're after and we'll send a payment link and a photo of the toy.</p>
          </details>
          <details>
            <summary>
              <span className="m-text-7 fq-q">Does the swap box take toys you didn't sell?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">It does, as long as they are clean, working and safe. We don't take soft toys for swapping, but the toy hospital will see them.</p>
          </details>
          <details>
            <summary>
              <span className="m-text-7 fq-q">Is the tinker table really free?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">Really free. Children under eight need a grown-up nearby, and there are twelve seats, so come early for the popular ones.</p>
          </details>
          <details>
            <summary>
              <span className="m-text-7 fq-q">Do you sell gift vouchers?</span>
              <span className="fq-icon" aria-hidden="true" />
            </summary>
            <p className="m-text fq-a">From £10, on a card the kids can actually read. They never expire, like the swap box credit.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
