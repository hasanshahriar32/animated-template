import type { CSSProperties } from 'react';

/** questions: six questions in native <details> with hairline rules */
export default function Questions() {
  return (
    <section id="questions" className="questions" data-8b-section="questions">
      <div className="questions__grid l-grid">
        <div className="questions__head">
          <h2 className="m-text-4" data-8b-motion="rise" data-8b-split="lines">Questions couples ask first</h2>
          <p className="m-text">If yours is not here, ask it on the first call. It is free, it takes half an hour, and nobody will try to sell you a package.</p>
        </div>
        <div className="questions__list">
          <div data-8b-items=":scope > .question">
            <div className="question">
              <span className="question__rule" data-8b-motion="rule" aria-hidden="true" style={{ '--rule-delay': "0s" } as CSSProperties} />
              {" "}
              <details>
                <summary className="m-text-5">
                  <span>How far ahead should we book?</span>
                  <span className="question__mark" aria-hidden="true" />
                </summary>
                <p className="m-text">For full planning, twelve to eighteen months. For the day itself, eight weeks is enough, though summer Saturdays are usually taken a year ahead.</p>
              </details>
            </div>
            <div className="question">
              <span className="question__rule" data-8b-motion="rule" aria-hidden="true" style={{ '--rule-delay': "0.06s" } as CSSProperties} />
              {" "}
              <details>
                <summary className="m-text-5">
                  <span>Do you only plan garden weddings?</span>
                  <span className="question__mark" aria-hidden="true" />
                </summary>
                <p className="m-text">Mostly gardens, orchards and glasshouses within ninety minutes of Bath. We have also planned barns, a boathouse and one library. Ask us.</p>
              </details>
            </div>
            <div className="question">
              <span className="question__rule" data-8b-motion="rule" aria-hidden="true" style={{ '--rule-delay': "0.12s" } as CSSProperties} />
              {" "}
              <details>
                <summary className="m-text-5">
                  <span>What happens if it rains?</span>
                  <span className="question__mark" aria-hidden="true" />
                </summary>
                <p className="m-text">Every wedding has a written rain plan by the third month: a covered place for the ceremony, umbrellas in the right colour, and a time on the day at which we decide.</p>
              </details>
            </div>
            <div className="question">
              <span className="question__rule" data-8b-motion="rule" aria-hidden="true" style={{ '--rule-delay': "0.18s" } as CSSProperties} />
              {" "}
              <details>
                <summary className="m-text-5">
                  <span>Can we bring our own suppliers?</span>
                  <span className="question__mark" aria-hidden="true" />
                </summary>
                <p className="m-text">Of course. We meet them, share the run sheet and make sure they know where to park the van and when the speeches start.</p>
              </details>
            </div>
            <div className="question">
              <span className="question__rule" data-8b-motion="rule" aria-hidden="true" style={{ '--rule-delay': "0.24s" } as CSSProperties} />
              {" "}
              <details>
                <summary className="m-text-5">
                  <span>How many weddings do you take?</span>
                  <span className="question__mark" aria-hidden="true" />
                </summary>
                <p className="m-text">Eighteen a year and never two on one weekend, so both of us can be at yours from first light.</p>
              </details>
            </div>
            <div className="question">
              <span className="question__rule" data-8b-motion="rule" aria-hidden="true" style={{ '--rule-delay': "0.3s" } as CSSProperties} />
              {" "}
              <details>
                <summary className="m-text-5">
                  <span>What does it cost?</span>
                  <span className="question__mark" aria-hidden="true" />
                </summary>
                <p className="m-text">Full planning starts at £7,400, partial planning at £4,200 and the day itself at £1,900. After the first call you get a written quote with nothing left out.</p>
              </details>
            </div>
          </div>
          <div className="questions__end" aria-hidden="true">
            <span className="question__rule" data-8b-motion="rule" style={{ '--rule-delay': "0s" } as CSSProperties} />
          </div>
        </div>
      </div>
    </section>
  );
}
