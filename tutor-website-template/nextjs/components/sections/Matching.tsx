/** matching: four numbered steps beside a sticky board where twenty-three tutor discs narrow to one chosen pair (animation: scene:matching) */
export default function Matching() {
  return (
    <section id="matching" data-8b-section="matching" aria-labelledby="matching-title">
      <div className="wrap">
        <div className="mt-head">
          <h2 className="m-text-3" id="matching-title">How we find the one tutor</h2>
          <p className="mt-lead m-text-6">We don't send a list of profiles. We listen, shortlist three and let your child choose after two taster lessons.</p>
        </div>
        <div className="mt-body">
          <div className="mt-field m-surface">
            <div className="mt-board m-surface-2" role="img" aria-label="Twenty-three tutors narrowed to one, paired with the student">
              <p className="mt-legend m-text-5" aria-hidden="true">
                <span>Twenty-three tutors</span>
                <span>One student</span>
              </p>
              <div className="mt-dots" aria-hidden="true">
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot is-short">
                  <b>RA</b>
                </span>
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot is-gap" data-8b-box="matching-gap@section" />
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot is-short">
                  <b>JL</b>
                </span>
                <span className="mt-dot" />
                <span className="mt-dot" />
                <span className="mt-dot" />
              </div>
              <div className="mt-slot" aria-hidden="true">
                <div className="mt-pairing">
                  <span className="mt-me">
                    <b>T</b>
                  </span>
                  <span className="mt-pick" data-8b-box="matching-pick@section">
                    <span className="mt-pick-face" data-8b-box="matching-face@section">
                      <b>NO</b>
                    </span>
                  </span>
                </div>
                <p className="mt-labels">
                  <span className="mt-label m-badge">Theo, Year 11</span>
                  <span className="mt-label m-badge">Ms Okafor, Chemistry</span>
                </p>
              </div>
            </div>
          </div>
          <ol className="mt-steps" data-8b-items="" data-8b-fixed="4">
            <li className="mt-step">
              <span className="mt-mark" data-8b-motion="mark" data-8b-enter="55% toggle" aria-hidden="true" />
              <span className="mt-num m-text-5">Step 1</span>
              <h3 className="m-text-4">A twenty-minute call</h3>
              <p className="m-text">We ask about the subject, the exam board, the school and what your child says when homework goes wrong.</p>
            </li>
            <li className="mt-step">
              <span className="mt-mark" data-8b-motion="mark" data-8b-enter="55% toggle" aria-hidden="true" />
              <span className="mt-num m-text-5">Step 2</span>
              <h3 className="m-text-4">A shortlist of three</h3>
              <p className="m-text">From twenty-three tutors we pick three who teach that specification and have a free weekly slot that suits you.</p>
            </li>
            <li className="mt-step">
              <span className="mt-mark" data-8b-motion="mark" data-8b-enter="55% toggle" aria-hidden="true" />
              <span className="mt-num m-text-5">Step 3</span>
              <h3 className="m-text-4">Two taster lessons</h3>
              <p className="m-text">Your child meets two of them, half an hour each, free of charge. They choose; we only ask why.</p>
            </li>
            <li className="mt-step">
              <span className="mt-mark" data-8b-motion="mark" data-8b-enter="55% toggle" aria-hidden="true" />
              <span className="mt-num m-text-5">Step 4</span>
              <h3 className="m-text-4">One tutor, all year</h3>
              <p className="m-text">Same tutor, same time, every week until the exams. If it stops working, we rematch within a week.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
