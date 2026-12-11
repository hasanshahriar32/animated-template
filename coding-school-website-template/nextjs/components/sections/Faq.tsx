/** faq: six questions and answers (native details) beside a sticky heading */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="wrap faq__grid">
        <div className="faq__head">
          <span className="m-glyph" aria-hidden="true" data-8b-motion="pixels" data-8b-enter="90%">
            <i />
            <i />
            <i />
            <i />
            <i />
          </span>
          {" "}
          <h2 id="faq-title" className="m-text-3" data-8b-motion="rise" data-8b-enter="90%">Questions adults actually ask.</h2>
          <p className="m-text">Something else? Call <a data-8b-placeholder="phone" className="m-link" href="tel:+441140000000">0114 000 0000</a> on a weekday evening and a mentor will answer.</p>
        </div>
        <div className="faq__list" data-8b-items=":scope > details">
          <details className="qa">
            <summary>
              <span className="m-text-7">I'm fifty-two. Is that too old?</span>
              <span className="qa__icon" aria-hidden="true" />
            </summary>
            <p className="m-text">Our oldest graduate was sixty-three when she started, and the average age in the room is thirty-eight. Employers who hire our juniors ask about the work, not the birthday.</p>
          </details>
          <details className="qa">
            <summary>
              <span className="m-text-7">Do I need to be good at maths?</span>
              <span className="qa__icon" aria-hidden="true" />
            </summary>
            <p className="m-text">No. You need to be able to stay with a problem for twenty minutes before asking for help, and then to ask. That is most of the job.</p>
          </details>
          <details className="qa">
            <summary>
              <span className="m-text-7">Can I keep my full-time job?</span>
              <span className="qa__icon" aria-hidden="true" />
            </summary>
            <p className="m-text">Most people do. Plan on about fourteen hours a week: the three sessions and roughly six hours on your own.</p>
          </details>
          <details className="qa">
            <summary>
              <span className="m-text-7">What computer do I need?</span>
              <span className="qa__icon" aria-hidden="true" />
            </summary>
            <p className="m-text">Anything made in the last six years with 8 GB of memory. If you don't have one, we lend you a laptop for the whole course.</p>
          </details>
          <details className="qa">
            <summary>
              <span className="m-text-7">What if I fall behind?</span>
              <span className="qa__icon" aria-hidden="true" />
            </summary>
            <p className="m-text">Every module has a catch-up Saturday. If life properly happens, you can pause and rejoin the next cohort at the same module, once, at no cost.</p>
          </details>
          <details className="qa">
            <summary>
              <span className="m-text-7">Do you help me find work afterwards?</span>
              <span className="qa__icon" aria-hidden="true" />
            </summary>
            <p className="m-text">For a year after demo night: CV and portfolio reviews, mock interviews with mentors and introductions to the employers who hired our last cohorts.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
