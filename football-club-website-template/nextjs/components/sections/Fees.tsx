/** fees: three fee tiers as colour columns with a monthly price and a bursary line (animation: scene:fees) */
export default function Fees() {
  return (
    <section id="fees" data-8b-section="fees" aria-labelledby="fees-title">
      <div className="fees__head">
        <h2 className="m-text-2" id="fees-title" data-8b-motion="shift"><span className="line">What it</span> <span className="line">costs</span></h2>
        <p className="m-text fees__intro">Fees cover pitch hire, referees, league entries and insurance. Nobody on the committee is paid, and nothing is added on top.</p>
      </div>
      <div className="fees__stage">
        <div className="fees__field fees__field--1" aria-hidden="true" />
        <div className="fees__field fees__field--2" aria-hidden="true" />
        <div className="fees__field fees__field--3" aria-hidden="true" />
        <div className="fees__col fees__col--1">
          <p className="m-text-4">Foundation · under 6 to under 10</p>
          <p className="fees__price"><span className="fees__amount">£12</span> <span className="m-text-6">a month</span></p>
          <ul className="fees__list m-text">
            <li>Two sessions a week</li>
            <li>Every match and festival</li>
            <li>First kit included</li>
          </ul>
        </div>
        <div className="fees__col fees__col--2">
          <p className="m-text-4">Development · under 11 to under 14</p>
          <p className="fees__price"><span className="fees__amount">£18</span> <span className="m-text-6">a month</span></p>
          <ul className="fees__list m-text">
            <li>Two sessions a week</li>
            <li>League fees and referees</li>
            <li>First kit included</li>
          </ul>
        </div>
        <div className="fees__col fees__col--3">
          <p className="m-text-4">Performance · under 15 to under 18</p>
          <p className="fees__price"><span className="fees__amount">£22</span> <span className="m-text-6">a month</span></p>
          <ul className="fees__list m-text">
            <li>Two sessions and futsal night</li>
            <li>League and cup entries</li>
            <li>First kit included</li>
          </ul>
        </div>
      </div>
      <div className="fees__bursary" data-8b-motion="rise" data-8b-enter="92%">
        <p className="m-text-5">Money never decides who plays. One in five Colts is on a bursary, and nobody else ever knows.</p>
        {" "}
        <a data-8b-placeholder="email" className="m-btn" href="mailto:bursary@kilnfield.example">
          <span className="m-btn__label">Ask about a bursary</span>
          <span className="m-btn__mark" aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M4 12 12 4M5.5 4H12v6.5" />
            </svg>
          </span>
        </a>
      </div>
    </section>
  );
}
