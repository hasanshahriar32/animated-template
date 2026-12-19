/** faq: five questions and answers in native details elements */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="wrap cols">
        <p className="m-text-3">Asked every week</p>
        <div>
          <h2 className="m-text-2">Questions</h2>
          <div className="faq__list" data-8b-items="">
            <details className="faq__item">
              <summary>
                <span className="m-text-4">What's the smallest order?</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text faq__answer">50 boxes of one design and size. Tissue and stickers start at 100 sheets, and you can add them to any box order.</p>
            </details>
            <details className="faq__item">
              <summary>
                <span className="m-text-4">Can you match my brand colours?</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text faq__answer">We print on digital presses and match Pantone references closely. The printed proof shows the real colour on your board before the run starts.</p>
            </details>
            <details className="faq__item">
              <summary>
                <span className="m-text-4">Do you design the artwork?</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text faq__answer">We don't design brands, but we place your logo and pattern on our dielines and check every file by hand at no cost.</p>
            </details>
            <details className="faq__item">
              <summary>
                <span className="m-text-4">How long does delivery take?</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text faq__answer">Ten working days from proof approval to dispatch, then one or two days on a tracked van in the UK. EU orders take three days more.</p>
            </details>
            <details className="faq__item">
              <summary>
                <span className="m-text-4">Is everything recyclable?</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <p className="m-text faq__answer">Yes. Board, tissue, stickers and tape all go in household paper recycling, and we sell nothing we can't recycle ourselves.</p>
            </details>
          </div>
        </div>
      </div>
    </section>
  );
}
