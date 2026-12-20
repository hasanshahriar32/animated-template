/** season-edits: the autumn drop: four kinds of day with a photo, three priced pieces and a shop link each (animation: scene:drop-track) */
export default function Drop() {
  return (
    <section id="drop" data-8b-section="season-edits" aria-labelledby="drop-title">
      <div className="drop-pin">
        <div className="drop-head">
          <h2 id="drop-title" className="m-text-3">The autumn drop</h2>
          <p className="m-text drop-intro">Four kinds of day, dressed for. The new pieces land in the shop and online on the third of October.</p>
        </div>
        <ol className="drop-track" data-8b-items="" data-8b-box="drop-track@section">
          <li className="drop-day">
            <h3 className="m-text-2 drop-day__name">Puddle days</h3>
            <div className="m-capsule drop-day__photo">
              <img src="https://images.unsplash.com/photo-1576830930539-cd0939964677?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2hpbGQlMjB5ZWxsb3clMjByYWluY29hdHxlbnwxfDF8fHwxNzkxNDYyNDY4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="Toddler in a yellow raincoat and grey beanie on a yellow climbing frame" width="3235" height="4823" loading="lazy" />
            </div>
            <ul className="drop-day__items" data-8b-items="">
              <li>
                <span className="m-text">Splash jacket</span>
                <span className="m-chip">£42</span>
              </li>
              <li>
                <span className="m-text">Welly-friendly trousers</span>
                <span className="m-chip">£29</span>
              </li>
              <li>
                <span className="m-text">Rain bucket hat</span>
                <span className="m-chip">£16</span>
              </li>
            </ul>
            {" "}
            <a className="m-link drop-day__link" href="#contact">Shop puddle days</a>
          </li>
          <li className="drop-day">
            <h3 className="m-text-2 drop-day__name">Climbing days</h3>
            <div className="m-capsule-2 drop-day__photo">
              <img src="https://images.unsplash.com/photo-1727212116110-18ae3fd78c6c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGNoaWxkJTIwY2xpbWJpbmd8ZW58MXwxfHx8MTc5MTQ2MjQ2OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" alt="Boy in a red top climbing a yellow playground wall" width="2609" height="3106" loading="lazy" />
            </div>
            <ul className="drop-day__items" data-8b-items="">
              <li>
                <span className="m-text">Double-knee cords</span>
                <span className="m-chip">£32</span>
              </li>
              <li>
                <span className="m-text">Scramble tee</span>
                <span className="m-chip">£14</span>
              </li>
              <li>
                <span className="m-text">Patch-pocket shorts</span>
                <span className="m-chip">£22</span>
              </li>
            </ul>
            {" "}
            <a className="m-link drop-day__link" href="#contact">Shop climbing days</a>
          </li>
          <li className="drop-day">
            <h3 className="m-text-2 drop-day__name">Party days</h3>
            <div className="m-capsule drop-day__photo">
              <img src="https://images.unsplash.com/photo-1759313560255-0458c8f4e615?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8a2lkcyUyMG91dGZpdCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNDYyNDg2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="Girl in a navy unicorn dress with a tulle skirt against a yellow wall" width="3456" height="5184" loading="lazy" />
            </div>
            <ul className="drop-day__items" data-8b-items="">
              <li>
                <span className="m-text">Twirl dress</span>
                <span className="m-chip">£44</span>
              </li>
              <li>
                <span className="m-text">Velvet cardigan</span>
                <span className="m-chip">£34</span>
              </li>
              <li>
                <span className="m-text">Bow socks</span>
                <span className="m-chip">£8</span>
              </li>
            </ul>
            {" "}
            <a className="m-link drop-day__link" href="#contact">Shop party days</a>
          </li>
          <li className="drop-day">
            <h3 className="m-text-2 drop-day__name">Sleepover nights</h3>
            <div className="m-capsule-2 drop-day__photo">
              <img src="https://images.unsplash.com/photo-1781761555882-ff03543230c8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8a2lkcyUyMHBhamFtYXN8ZW58MXwwfHx8MTc5MTQ2MjQ2OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=490&q=60" alt="Laughing girl in pink pyjamas and a straw hat peeking round a door" width="4694" height="3520" loading="lazy" />
            </div>
            <ul className="drop-day__items" data-8b-items="">
              <li>
                <span className="m-text">Brushed-cotton pyjamas</span>
                <span className="m-chip">£27</span>
              </li>
              <li>
                <span className="m-text">Fleece dressing gown</span>
                <span className="m-chip">£36</span>
              </li>
              <li>
                <span className="m-text">Bed socks</span>
                <span className="m-chip">£9</span>
              </li>
            </ul>
            {" "}
            <a className="m-link drop-day__link" href="#contact">Shop sleepover nights</a>
          </li>
        </ol>
      </div>
    </section>
  );
}
