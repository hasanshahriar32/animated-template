/** roast-days: four steps of roast day beside a sticky batch ticket that gets stamped (animation: scene:roast-days) */
export default function RoastDays() {
  return (
    <section id="roast-days" data-8b-section="roast-days" className="roast">
      <div className="roast__head">
        <h2 className="lockup lockup--flood" data-8b-motion="lockup" data-8b-items=":scope > *">
          <span className="m-text-4">Thursday is</span>
          <span className="m-text-2">Roast day</span>
          <span className="m-text-4">Four steps, one ticket per batch</span>
        </h2>
        <p className="roast__intro m-text">Every batch gets a paper ticket when the green coffee is weighed, and a stamp at each step until it is bagged. The ticket stays pinned above the drum until the last bag is sold.</p>
      </div>
      <div className="roast__body">
        <ol className="roast__steps" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="roast__step">
            <p className="m-text-4">Tuesday</p>
            <h3 className="m-text-5">Weighed out</h3>
            <p className="m-text">Green coffee comes off the pallet in twelve-kilo lots. We pick out broken and pale beans by hand on the back table.</p>
          </li>
          <li className="roast__step">
            <p className="m-text-4">Thursday, 7 am</p>
            <h3 className="m-text-5">Into the drum</h3>
            <p className="m-text">The drum is charged hot and each batch takes eleven to thirteen minutes. We listen for first crack and drop every coffee by its own clock.</p>
          </li>
          <li className="roast__step">
            <p className="m-text-4">Four minutes later</p>
            <h3 className="m-text-5">Stirred cool</h3>
            <p className="m-text">The tray's arms turn the beans until they are cool to the hand. Fast cooling keeps the sweetness the drum built.</p>
          </li>
          <li className="roast__step">
            <p className="m-text-4">Friday</p>
            <h3 className="m-text-5">Bagged and dated</h3>
            <p className="m-text">Each bag gets the batch number and the roast date. The beans rest a day on the shelf, then they are yours.</p>
          </li>
        </ol>
        <div className="roast__stage">
          <div className="roast__ticket">
            <p className="roast__ticket-head">
              <span className="m-text-7">Batch 215</span>
              <span className="m-text-4">Huila · washed</span>
            </p>
            <div className="roast__cells" data-8b-items=":scope > .roast__cell" data-8b-fixed="4">
              <div className="roast__cell">
                <span className="m-text-4">Weighed</span>
                <div className="roast__mark">
                  <div className="m-stamp">
                    <svg className="m-stamp__ring" viewBox="0 0 200 200" aria-hidden="true">
                      <defs>
                        <path id="ring-roast-1" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                      </defs>
                      <text>
                        <textPath href="#ring-roast-1" textLength="490">Weighed on Tuesday · sorted by hand · green ·</textPath>
                      </text>
                    </svg>
                    <span className="m-stamp__word m-text-7">12 kg</span>
                  </div>
                </div>
              </div>
              <div className="roast__cell">
                <span className="m-text-4">Roasted</span>
                <div className="roast__mark">
                  <div className="m-stamp">
                    <svg className="m-stamp__ring" viewBox="0 0 200 200" aria-hidden="true">
                      <defs>
                        <path id="ring-roast-2" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                      </defs>
                      <text>
                        <textPath href="#ring-roast-2" textLength="490">Charged at seven · dropped at first crack ·</textPath>
                      </text>
                    </svg>
                    <span className="m-stamp__word m-text-7">7:04</span>
                  </div>
                </div>
              </div>
              <div className="roast__cell">
                <span className="m-text-4">Cooled</span>
                <div className="roast__mark">
                  <div className="m-stamp">
                    <svg className="m-stamp__ring" viewBox="0 0 200 200" aria-hidden="true">
                      <defs>
                        <path id="ring-roast-3" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                      </defs>
                      <text>
                        <textPath href="#ring-roast-3" textLength="490">Stirred in the tray · cool to the hand ·</textPath>
                      </text>
                    </svg>
                    <span className="m-stamp__word m-text-7">4 min</span>
                  </div>
                </div>
              </div>
              <div className="roast__cell">
                <span className="m-text-4">Bagged</span>
                <div className="roast__mark">
                  <div className="m-stamp">
                    <svg className="m-stamp__ring" viewBox="0 0 200 200" aria-hidden="true">
                      <defs>
                        <path id="ring-roast-4" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                      </defs>
                      <text>
                        <textPath href="#ring-roast-4" textLength="490">Dated and rested a day · ready Friday ·</textPath>
                      </text>
                    </svg>
                    <span className="m-stamp__word m-text-7">Fri</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
