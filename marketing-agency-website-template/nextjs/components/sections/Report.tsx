import ReportForm from '@/components/ui/ReportForm';

/** report: report cover made of an arrow and loose paper bits beside a summary of the 64-page report, seven chapters and an email form (animation: scene:report) */
export default function Report() {
  return (
    <section id="report" className="report" data-8b-section="report" aria-labelledby="report-title">
      <div className="report__cover" aria-hidden="true">
        <span className="m-text-3 report__title">2027<br />Attention<br />Forecast</span>
        {" "}
        <span className="m-badge report__badge">Free</span>
        {" "}
        <div className="m-arrow report__arrow">
          <span className="m-arrow__part m-arrow__shaft">
            <span className="m-arrow__flow">
              <span className="m-arrow__band">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="m-arrow__band">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
              <span className="m-arrow__band">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </span>
          </span>
          <span className="m-arrow__part m-arrow__upper">
            <i />
            <i />
            <i />
          </span>
          <span className="m-arrow__part m-arrow__lower">
            <i />
            <i />
            <i />
          </span>
        </div>
        {" "}
        <i className="m-bit report__bit" data-paper="pink" />
        {" "}
        <i className="m-bit report__bit" data-paper="ink" />
        {" "}
        <i className="m-bit report__bit" data-paper="pink" />
        {" "}
        <span className="m-logo report__logo">Halyard</span>
      </div>
      <div className="report__body">
        <h2 id="report-title" className="m-text-2" data-8b-motion="strip" data-8b-split="lines">The full forecast, free</h2>
        <p className="m-text-6 report__lead">Sixty-four pages: the six signals, the data behind every bearing, and a one-page brief for each team that has to act on it.</p>
        <ol className="report__chapters" data-8b-items=":scope > li">
          <li className="report__chapter">
            <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
            <span className="m-text-4 report__num">1</span>
            <span className="m-text">Smaller rooms</span>
          </li>
          <li className="report__chapter">
            <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
            <span className="m-text-4 report__num">2</span>
            <span className="m-text">Slow proof</span>
          </li>
          <li className="report__chapter">
            <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
            <span className="m-text-4 report__num">3</span>
            <span className="m-text">The unpolished premium</span>
          </li>
          <li className="report__chapter">
            <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
            <span className="m-text-4 report__num">4</span>
            <span className="m-text">Borrowed authority</span>
          </li>
          <li className="report__chapter">
            <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
            <span className="m-text-4 report__num">5</span>
            <span className="m-text">Questions go out loud</span>
          </li>
          <li className="report__chapter">
            <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
            <span className="m-text-4 report__num">6</span>
            <span className="m-text">Reach without recall</span>
          </li>
          <li className="report__chapter">
            <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
            <span className="m-text-4 report__num">7</span>
            <span className="m-text">Method, panel and data</span>
          </li>
        </ol>
        <ReportForm />
      </div>
    </section>
  );
}
