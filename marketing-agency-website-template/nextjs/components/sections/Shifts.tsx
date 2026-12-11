/** shifts: ledger of six old measures struck out and replaced by new ones, each with a one-line note (animation: scene:shifts) */
export default function Shifts() {
  return (
    <section id="shifts" className="shifts" data-8b-section="shifts" aria-labelledby="shifts-title">
      <div className="shifts__head">
        <h2 id="shifts-title" className="m-text-2" data-8b-motion="strip" data-8b-split="lines">What brands count, and what people act on</h2>
        <p className="m-text-6 shifts__lead">Six measures still head most reports. Our respondents act on something else. Here is the trade, one line at a time.</p>
      </div>
      <ol className="shifts__list" data-8b-items=":scope > li">
        <li className="shifts__row">
          <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
          {" "}
          <p className="m-text-5 shifts__from">
            <span className="u-sr">From </span>
            <span className="shifts__word">Follower count<span className="shifts__tape" aria-hidden="true" /></span>
          </p>
          {" "}
          <span className="m-arrow shifts__arrow" aria-hidden="true">
            <span className="m-arrow__part m-arrow__shaft" />
            <span className="m-arrow__part m-arrow__upper" />
            <span className="m-arrow__part m-arrow__lower" />
          </span>
          {" "}
          <p className="m-text-5 shifts__to"><span className="u-sr">to </span>Reply rate</p>
          <p className="m-text shifts__note">A reply is a promise somebody kept. In our panel it predicted purchase twice as well as audience size.</p>
        </li>
        <li className="shifts__row">
          <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
          {" "}
          <p className="m-text-5 shifts__from">
            <span className="u-sr">From </span>
            <span className="shifts__word">Launch day<span className="shifts__tape" aria-hidden="true" /></span>
          </p>
          {" "}
          <span className="m-arrow shifts__arrow" aria-hidden="true">
            <span className="m-arrow__part m-arrow__shaft" />
            <span className="m-arrow__part m-arrow__upper" />
            <span className="m-arrow__part m-arrow__lower" />
          </span>
          {" "}
          <p className="m-text-5 shifts__to"><span className="u-sr">to </span>Day 400</p>
          <p className="m-text shifts__note">The second wave of reviews, filmed after a year of use, now moves more people than the launch itself.</p>
        </li>
        <li className="shifts__row">
          <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
          {" "}
          <p className="m-text-5 shifts__from">
            <span className="u-sr">From </span>
            <span className="shifts__word">Celebrity<span className="shifts__tape" aria-hidden="true" /></span>
          </p>
          {" "}
          <span className="m-arrow shifts__arrow" aria-hidden="true">
            <span className="m-arrow__part m-arrow__shaft" />
            <span className="m-arrow__part m-arrow__upper" />
            <span className="m-arrow__part m-arrow__lower" />
          </span>
          {" "}
          <p className="m-text-5 shifts__to"><span className="u-sr">to </span>Specialist</p>
          <p className="m-text shifts__note">Fame still opens the door. A decade spent on one narrow subject is what gets people to walk through it.</p>
        </li>
        <li className="shifts__row">
          <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
          {" "}
          <p className="m-text-5 shifts__from">
            <span className="u-sr">From </span>
            <span className="shifts__word">Feed<span className="shifts__tape" aria-hidden="true" /></span>
          </p>
          {" "}
          <span className="m-arrow shifts__arrow" aria-hidden="true">
            <span className="m-arrow__part m-arrow__shaft" />
            <span className="m-arrow__part m-arrow__upper" />
            <span className="m-arrow__part m-arrow__lower" />
          </span>
          {" "}
          <p className="m-text-5 shifts__to"><span className="u-sr">to </span>Room</p>
          <p className="m-text shifts__note">Things are discovered in public and decided in private. The group chat is where the verdict happens.</p>
        </li>
        <li className="shifts__row">
          <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
          {" "}
          <p className="m-text-5 shifts__from">
            <span className="u-sr">From </span>
            <span className="shifts__word">Script<span className="shifts__tape" aria-hidden="true" /></span>
          </p>
          {" "}
          <span className="m-arrow shifts__arrow" aria-hidden="true">
            <span className="m-arrow__part m-arrow__shaft" />
            <span className="m-arrow__part m-arrow__upper" />
            <span className="m-arrow__part m-arrow__lower" />
          </span>
          {" "}
          <p className="m-text-5 shifts__to"><span className="u-sr">to </span>Draft</p>
          <p className="m-text shifts__note">Answers that look unrehearsed beat finished ones, as long as the facts hold up.</p>
        </li>
        <li className="shifts__row">
          <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
          {" "}
          <p className="m-text-5 shifts__from">
            <span className="u-sr">From </span>
            <span className="shifts__word">Reach<span className="shifts__tape" aria-hidden="true" /></span>
          </p>
          {" "}
          <span className="m-arrow shifts__arrow" aria-hidden="true">
            <span className="m-arrow__part m-arrow__shaft" />
            <span className="m-arrow__part m-arrow__upper" />
            <span className="m-arrow__part m-arrow__lower" />
          </span>
          {" "}
          <p className="m-text-5 shifts__to"><span className="u-sr">to </span>Recall</p>
          <p className="m-text shifts__note">We now ask one question before any media plan: what will someone repeat to a friend tomorrow?</p>
        </li>
      </ol>
    </section>
  );
}
