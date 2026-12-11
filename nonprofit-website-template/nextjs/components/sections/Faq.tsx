/** faq: "Questions before your first hour": six questions as native details elements beside a heading and the phone number */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="wrap faq__grid">
        <div className="faq__head">
          <h2 className="m-text-2">Questions before your first hour</h2>
          <p className="m-text-7">Anything else, ask us on 0141 000 0000. A person answers.</p>
        </div>
        <div className="faq__list" data-8b-items=":scope > details">
          <details className="faq__item">
            <summary>
              <h3 className="m-text-3">Do I need any experience?</h3>
              <span className="faq__plus" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M8 2v12M2 8h12" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__answer">No. Every group explains the job at the door, and most hours are things you already do at home: sorting, reading, pouring, weeding.</p>
          </details>
          <details className="faq__item">
            <summary>
              <h3 className="m-text-3">What if I can only come once?</h3>
              <span className="faq__plus" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M8 2v12M2 8h12" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__answer">Then come once. About a third of our volunteers give one hour a month or less, and groups plan their rotas around that.</p>
          </details>
          <details className="faq__item">
            <summary>
              <h3 className="m-text-3">Is there an age limit?</h3>
              <span className="faq__plus" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M8 2v12M2 8h12" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__answer">From 16 on your own, from 12 with an adult who signs up too. Reading in schools is for over-18s only.</p>
          </details>
          <details className="faq__item">
            <summary>
              <h3 className="m-text-3">Do I need a PVG check?</h3>
              <span className="faq__plus" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M8 2v12M2 8h12" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__answer">Only for hours with children or vulnerable adults. We arrange and pay for it, and it usually takes about two weeks.</p>
          </details>
          <details className="faq__item">
            <summary>
              <h3 className="m-text-3">Can my workplace come as a team?</h3>
              <span className="faq__plus" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M8 2v12M2 8h12" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__answer">Yes. Teams of up to twelve can take over a larder shift or a garden day. Write to us a month ahead.</p>
          </details>
          <details className="faq__item">
            <summary>
              <h3 className="m-text-3">Where does my money go?</h3>
              <span className="faq__plus" aria-hidden="true">
                <svg viewBox="0 0 16 16">
                  <path d="M8 2v12M2 8h12" />
                </svg>
              </span>
            </summary>
            <p className="m-text faq__answer">82p of every pound pays for matching, checks and group supplies. The rest keeps the lights on at the office.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
