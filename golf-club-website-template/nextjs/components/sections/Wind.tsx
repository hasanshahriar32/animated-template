/** wind: a held field of flowing lines beside a photo that turns to each wind's bearing as four winds scroll past (Westerly, South-westerly, Easterly, Northerly) (animation: scene:wind) */
export default function Wind() {
  return (
    <section id="wind" data-8b-section="wind">
      <div className="wd-grid wrap">
        <div className="wd-panel">
          <figure className="wd-photo">
            <img src="https://images.unsplash.com/photo-1783259124286-1ed648e4f1a5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZHVuZSUyMGdyYXNzJTIwY2xvc2UlMjB1cHxlbnwxfDB8fHwxNzkxNTcxMjE1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=900&q=60" width="1600" height="1067" alt="Dune grass bent over by the wind, the sea pale behind it" loading="lazy" />
          </figure>
          <div className="wd-field" aria-hidden="true">
            <div className="wd-turn">
              <div className="wd-flow" />
            </div>
          </div>
        </div>
        <div className="wd-text">
          <h2 className="wd-label m-text-2">Playing the wind</h2>
          <p className="wd-lead m-text-3" data-8b-motion="rise" data-8b-split="lines">Four winds, four courses. The same eighteen holes play a different game every day.</p>
          <ol className="wd-list" data-8b-items="">
            <li className="wd-wind" data-bearing="270" data-gust="1">
              <h3 className="wd-name m-text-4">Westerly</h3>
              <p className="wd-when m-text-2">The prevailing wind, two days in three</p>
              <p className="m-text">The front nine runs downwind along the shore and the 4th is reachable in two. Coming home the 12th plays three clubs longer, and par there is a good score.</p>
              {" "}
              <span className="mark wind-mark-1" data-8b-motion="mark" data-8b-enter="64% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
              <span className="mark wind-mark-2" data-8b-motion="mark" data-8b-enter="40% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
            </li>
            <li className="wd-wind" data-bearing="225" data-gust="1.25">
              <h3 className="wd-name m-text-4">South-westerly</h3>
              <p className="wd-when m-text-2">Off the land, strongest in autumn</p>
              <p className="m-text">A crosswind on almost every hole. Aim at the dunes on the left and let it bring the ball back; the greens on the seaward side get very fast.</p>
              {" "}
              <span className="mark wind-mark-3" data-8b-motion="mark" data-8b-enter="64% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
              <span className="mark wind-mark-4" data-8b-motion="mark" data-8b-enter="40% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
            </li>
            <li className="wd-wind" data-bearing="90" data-gust=".8">
              <h3 className="wd-name m-text-4">Easterly</h3>
              <p className="wd-when m-text-2">The sea wind, cold and heavy</p>
              <p className="m-text">It comes in with the haar in spring. The 7th, all of 142 yards, can need a long iron, and the bunkers on the 15th finally come into play.</p>
              {" "}
              <span className="mark wind-mark-5" data-8b-motion="mark" data-8b-enter="64% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
              <span className="mark wind-mark-6" data-8b-motion="mark" data-8b-enter="40% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
            </li>
            <li className="wd-wind" data-bearing="0" data-gust="1.5">
              <h3 className="wd-name m-text-4">Northerly</h3>
              <p className="wd-when m-text-2">Rare, and the hardest test</p>
              <p className="m-text">Both par fives play straight into it. The club championship has been won with a score over par twice, both times in a northerly.</p>
              {" "}
              <span className="mark wind-mark-7" data-8b-motion="mark" data-8b-enter="64% toggle" style={{ top: "0%" }} aria-hidden="true" hidden />
              <span className="mark wind-mark-8" data-8b-motion="mark" data-8b-enter="40% toggle" style={{ top: "100%" }} aria-hidden="true" hidden />
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
