/** leaderboard: wall of fame: the six best games of the week, sorted by sliding rows past each other (animation: scene:fame) */
export default function Fame() {
  return (
    <section id="fame" data-8b-section="leaderboard">
      <div className="fm-grid">
        <div className="fm-head">
          <h2 className="m-text" data-8b-motion="rise" data-8b-enter="90%">Wall<br />of fame</h2>
          <p className="m-text-3">This week's six best games. Bowl a perfect 300 and your name goes up for good, with a free lane on every birthday after.</p>
        </div>
        <div className="fm-board">
          <div className="fm-cols m-text-4" aria-hidden="true">
            <span>Rank</span>
            <span>Bowler</span>
            <span>Score</span>
            <span>Lane, day</span>
          </div>
          <ol className="fm-list" data-8b-items=":scope > .fm-row" data-8b-fixed="6">
            <li className="fm-row" data-day="3">
              <span className="fm-rank">1</span>
              <span className="fm-name">Priya Shah</span>
              <span className="fm-score">279</span>
              <span className="m-text-4 fm-meta">Lane 7, Wednesday</span>
            </li>
            <li className="fm-row" data-day="1">
              <span className="fm-rank">2</span>
              <span className="fm-name">Tom Baxter</span>
              <span className="fm-score">268</span>
              <span className="m-text-4 fm-meta">Lane 12, Monday</span>
            </li>
            <li className="fm-row" data-day="6">
              <span className="fm-rank">3</span>
              <span className="fm-name">Gemma Lowe</span>
              <span className="fm-score">255</span>
              <span className="m-text-4 fm-meta">Lane 3, Saturday</span>
            </li>
            <li className="fm-row" data-day="4">
              <span className="fm-rank">4</span>
              <span className="fm-name">Ade Bello</span>
              <span className="fm-score">247</span>
              <span className="m-text-4 fm-meta">Lane 9, Thursday</span>
            </li>
            <li className="fm-row" data-day="2">
              <span className="fm-rank">5</span>
              <span className="fm-name">Lily Chen</span>
              <span className="fm-score">236</span>
              <span className="m-text-4 fm-meta">Lane 1, Tuesday</span>
            </li>
            <li className="fm-row" data-day="7">
              <span className="fm-rank">6</span>
              <span className="fm-name">Marcus Hale</span>
              <span className="fm-score">228</span>
              <span className="m-text-4 fm-meta">Lane 15, Sunday</span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
