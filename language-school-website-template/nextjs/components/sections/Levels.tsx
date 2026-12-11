import type { CSSProperties } from 'react';

/** levels: five level bars rising like a voice meter, each with a code and a short text (demo: A1 First words to C1 Thinking in it) (animation: scene:levels-meter) */
export default function Levels() {
  return (
    <section id="levels" data-8b-section="levels" aria-labelledby="levels-title">
      <div className="wrap">
        <div className="lv-head">
          <h2 className="m-text-3" id="levels-title">From hello to holding your own</h2>
          <p className="m-text">Five levels, each about ten weeks of evenings. Your free class tells us where you start; you move up when you can say the things on the next bar.</p>
        </div>
        <ol className="lv-meter" data-8b-items=":scope > .lv-level" data-8b-fixed="5">
          <li className="lv-level">
            <div className="lv-bar" style={{ '--lv-step': "1" } as CSSProperties}>
              <span className="lv-fill" aria-hidden="true" />
              <span className="m-tag lv-code">A1</span>
            </div>
            <h3 className="m-text-6">First words</h3>
            <p className="m-text-7">Greet people, order, ask the way and spell your name.</p>
          </li>
          <li className="lv-level">
            <div className="lv-bar" style={{ '--lv-step': "2" } as CSSProperties}>
              <span className="lv-fill" aria-hidden="true" />
              <span className="m-tag lv-code">A2</span>
            </div>
            <h3 className="m-text-6">Getting by</h3>
            <p className="m-text-7">Talk about your week, book a room and sort out a mix-up.</p>
          </li>
          <li className="lv-level">
            <div className="lv-bar" style={{ '--lv-step': "3" } as CSSProperties}>
              <span className="lv-fill" aria-hidden="true" />
              <span className="m-tag lv-code">B1</span>
            </div>
            <h3 className="m-text-6">Holding a conversation</h3>
            <p className="m-text-7">Tell a story, give an opinion and follow a podcast.</p>
          </li>
          <li className="lv-level">
            <div className="lv-bar" style={{ '--lv-step': "4" } as CSSProperties}>
              <span className="lv-fill" aria-hidden="true" />
              <span className="m-tag lv-code">B2</span>
            </div>
            <h3 className="m-text-6">Arguing about films</h3>
            <p className="m-text-7">Disagree politely, explain why and land a small joke.</p>
          </li>
          <li className="lv-level">
            <div className="lv-bar" style={{ '--lv-step': "5" } as CSSProperties}>
              <span className="lv-fill" aria-hidden="true" />
              <span className="m-tag lv-code">C1</span>
            </div>
            <h3 className="m-text-6">Thinking in it</h3>
            <p className="m-text-7">Work, negotiate and dream in it, and start missing English words.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
