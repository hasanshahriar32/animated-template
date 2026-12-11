import type { CSSProperties } from 'react';

/** signals: six numbered trends as a list beside a sticky dial with one big arrow that swings to each trend's bearing (animation: scene:signals) */
export default function Signals() {
  return (
    <section id="signals" className="signals" data-8b-section="signals" aria-labelledby="signals-title">
      <div className="signals__head">
        <h2 id="signals-title" className="m-text-2" data-8b-motion="strip" data-8b-split="lines">Six signals for 2027</h2>
        <p className="m-text-3 signals__stack" aria-hidden="true">Read<br />the<br />bearing</p>
        <p className="m-text signals__intro">Each signal carries a bearing: how steeply it is rising or cooling across our nine markets. The arrow takes the bearing of the signal in front of you.</p>
      </div>
      <div className="signals__body">
        <div className="signals__stage">
          <div className="signals__dial" aria-hidden="true" />
          <div className="m-arrow signals__arrow" aria-hidden="true">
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
        </div>
        <ol className="signals__list" data-8b-items=":scope > li">
          <li className="signals__item" style={{ '--signals-bearing': "38" } as CSSProperties}>
            <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
            {" "}
            <p className="signals__meta">
              <span className="m-arrow signals__glyph" aria-hidden="true">
                <span className="m-arrow__part m-arrow__shaft" />
                <span className="m-arrow__part m-arrow__upper" />
                <span className="m-arrow__part m-arrow__lower" />
              </span>
              <span className="m-text-4">Rising · 8 of 9 markets</span>
            </p>
            <h3 className="m-text-5 signals__name">Smaller rooms</h3>
            <p className="m-text signals__copy">Audiences are leaving the open feed for group chats, close-friends lists and paid circles. Influence now travels through rooms of thirty, not crowds of millions.</p>
          </li>
          <li className="signals__item" style={{ '--signals-bearing': "24" } as CSSProperties}>
            <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
            {" "}
            <p className="signals__meta">
              <span className="m-arrow signals__glyph" aria-hidden="true">
                <span className="m-arrow__part m-arrow__shaft" />
                <span className="m-arrow__part m-arrow__upper" />
                <span className="m-arrow__part m-arrow__lower" />
              </span>
              <span className="m-text-4">Rising · 7 of 9 markets</span>
            </p>
            <h3 className="m-text-5 signals__name">Slow proof</h3>
            <p className="m-text signals__copy">The review filmed a year after purchase now outperforms the unboxing. People trust what has survived real life — and they are willing to wait for it.</p>
          </li>
          <li className="signals__item" style={{ '--signals-bearing': "12" } as CSSProperties}>
            <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
            {" "}
            <p className="signals__meta">
              <span className="m-arrow signals__glyph" aria-hidden="true">
                <span className="m-arrow__part m-arrow__shaft" />
                <span className="m-arrow__part m-arrow__upper" />
                <span className="m-arrow__part m-arrow__lower" />
              </span>
              <span className="m-text-4">Rising · 6 of 9 markets</span>
            </p>
            <h3 className="m-text-5 signals__name">The unpolished premium</h3>
            <p className="m-text signals__copy">Lo-fi is no longer the cheap option. Kept mistakes and one-take answers read as respect for the viewer’s time; heavy polish now reads as distance.</p>
          </li>
          <li className="signals__item" style={{ '--signals-bearing': "-30" } as CSSProperties}>
            <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
            {" "}
            <p className="signals__meta">
              <span className="m-arrow signals__glyph" aria-hidden="true">
                <span className="m-arrow__part m-arrow__shaft" />
                <span className="m-arrow__part m-arrow__upper" />
                <span className="m-arrow__part m-arrow__lower" />
              </span>
              <span className="m-text-4">Cooling · 7 of 9 markets</span>
            </p>
            <h3 className="m-text-5 signals__name">Borrowed authority</h3>
            <p className="m-text signals__copy">Generalists who endorse everything are losing pull. People now ask who has spent ten years on one narrow thing, and they listen to that person instead.</p>
          </li>
          <li className="signals__item" style={{ '--signals-bearing': "56" } as CSSProperties}>
            <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
            {" "}
            <p className="signals__meta">
              <span className="m-arrow signals__glyph" aria-hidden="true">
                <span className="m-arrow__part m-arrow__shaft" />
                <span className="m-arrow__part m-arrow__upper" />
                <span className="m-arrow__part m-arrow__lower" />
              </span>
              <span className="m-text-4">Rising fast · 9 of 9 markets</span>
            </p>
            <h3 className="m-text-5 signals__name">Questions go out loud</h3>
            <p className="m-text signals__copy">What used to be typed into a search bar is now asked in comment threads, voice notes and assistants. Brands need answers that people can quote back.</p>
          </li>
          <li className="signals__item" style={{ '--signals-bearing': "-46" } as CSSProperties}>
            <span className="m-rule" data-8b-motion="rule" aria-hidden="true" data-8b-enter="94%" />
            {" "}
            <p className="signals__meta">
              <span className="m-arrow signals__glyph" aria-hidden="true">
                <span className="m-arrow__part m-arrow__shaft" />
                <span className="m-arrow__part m-arrow__upper" />
                <span className="m-arrow__part m-arrow__lower" />
              </span>
              <span className="m-text-4">Cooling · 8 of 9 markets</span>
            </p>
            <h3 className="m-text-5 signals__name">Reach without recall</h3>
            <p className="m-text signals__copy">Impressions are up and memory is down. Media bought without a reason to remember is, in one respondent’s words, paying for weather.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
