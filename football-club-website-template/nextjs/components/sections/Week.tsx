/** week: pinned sideways track of seven club days, each with a huge day name behind a photo card (animation: scene:week) */
export default function Week() {
  return (
    <section id="week" data-8b-section="week" aria-labelledby="week-title">
      <div className="week__stage">
        <div className="week__rail">
          <div className="week__head">
            <h2 className="m-text-2" id="week-title"><span className="line">Seven days</span> <span className="line">at Kilnfield</span></h2>
            <p className="m-text week__intro">The floodlights are on six nights a week. This is what a week at the ground looks like, from the first cones to the last huddle.</p>
          </div>
          <ol className="week__track" data-8b-items=":scope > .week__day" data-8b-fixed="7">
            <li className="week__day">
              <p className="week__big" aria-hidden="true">Mon</p>
              <figure className="week__photo">
                <img src="https://images.unsplash.com/photo-1615912022073-91312960eff3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z2lybHMlMjBzb2NjZXJ8ZW58MXwxfHx8MTc5MTQ2MjUxMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="A girl in a black kit striking the ball on an artificial pitch" width="4000" height="6000" loading="lazy" />
              </figure>
              <p className="m-text-4 week__label">Monday</p>
              <h3 className="m-text-3 week__title">Girls’ night</h3>
              <p className="m-text week__text">Six girls’ teams train under the lights, one after another until nine.</p>
            </li>
            <li className="week__day">
              <p className="week__big" aria-hidden="true">Tue</p>
              <figure className="week__photo">
                <img src="https://images.unsplash.com/photo-1597630907602-356d09900200?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z29hbGtlZXBlciUyMGdsb3Zlc3xlbnwxfDF8fHwxNzkxNDYyNTg2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="A teenage goalkeeper in a green shirt holding the ball out in both gloves" width="4000" height="6000" loading="lazy" />
              </figure>
              <p className="m-text-4 week__label">Tuesday</p>
              <h3 className="m-text-3 week__title">Keeper school</h3>
              <p className="m-text week__text">One hour, two coaches, every goalkeeper from under 9 up and far too many dives.</p>
            </li>
            <li className="week__day">
              <p className="week__big" aria-hidden="true">Wed</p>
              <figure className="week__photo">
                <img src="https://images.unsplash.com/photo-1569242595722-23f071ac6991?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Zm9vdGJhbGwlMjB0cmFpbmluZyUyMGNvbmVzfGVufDF8MHx8fDE3OTE0NjI1ODN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1050&q=60" alt="Orange training cones on the grass beside a player’s boots" width="5443" height="3629" loading="lazy" />
              </figure>
              <p className="m-text-4 week__label">Wednesday</p>
              <h3 className="m-text-3 week__title">Mini Colts</h3>
              <p className="m-text week__text">Cones out at half five. Forty minis, four pitches, nobody standing in a queue.</p>
            </li>
            <li className="week__day">
              <p className="week__big" aria-hidden="true">Thu</p>
              <figure className="week__photo">
                <img src="https://images.unsplash.com/photo-1724414450740-58299b203161?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bXVkZHklMjBmb290YmFsbCUyMGJvb3RzfGVufDF8MHx8fDE3OTE0NjI1ODR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=750&q=60" alt="A pile of colourful used football boots" width="5333" height="4000" loading="lazy" />
              </figure>
              <p className="m-text-4 week__label">Thursday</p>
              <h3 className="m-text-3 week__title">Boot swap</h3>
              <p className="m-text week__text">Outgrown boots come in, the right size goes out. No money changes hands.</p>
            </li>
            <li className="week__day">
              <p className="week__big" aria-hidden="true">Fri</p>
              <figure className="week__photo">
                <img src="https://images.unsplash.com/photo-1710789020364-a76c9517ea7e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c29jY2VyJTIwY2VsZWJyYXRpb24lMjBraWRzfGVufDF8MHx8fDE3OTE0NjI1ODh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1050&q=60" alt="Teenagers celebrating together on a floodlit pitch at night" width="5472" height="3648" loading="lazy" />
              </figure>
              <p className="m-text-4 week__label">Friday</p>
              <h3 className="m-text-3 week__title">Futsal night</h3>
              <p className="m-text week__text">Indoor five-a-side for under 13s and up, with music and the tuck shop open.</p>
            </li>
            <li className="week__day">
              <p className="week__big" aria-hidden="true">Sat</p>
              <figure className="week__photo">
                <img src="https://images.unsplash.com/photo-1598907518593-3c70d5f36130?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c29jY2VyJTIwY29hY2glMjBraWRzfGVufDF8MHx8fDE3OTE0NjI1MTV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=840&q=60" alt="A player in an orange bib taking a throw-in" width="6000" height="4000" loading="lazy" />
              </figure>
              <p className="m-text-4 week__label">Saturday</p>
              <h3 className="m-text-3 week__title">Matchday</h3>
              <p className="m-text week__text">Fourteen home games from nine till two, and tea at the hatch all day.</p>
            </li>
            <li className="week__day">
              <p className="week__big" aria-hidden="true">Sun</p>
              <figure className="week__photo">
                <img src="https://images.unsplash.com/photo-1670299160449-58cccb9545ff?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8dGVhbSUyMGh1ZGRsZSUyMHNvY2NlcnxlbnwxfDB8fHwxNzkxNDYyNTgyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1050&q=60" alt="Players’ hands, one in a goalkeeper glove, stacked in a huddle" width="3936" height="2624" loading="lazy" />
              </figure>
              <p className="m-text-4 week__label">Sunday</p>
              <h3 className="m-text-3 week__title">Hands in</h3>
              <p className="m-text week__text">Youth and girls’ league games, then the nets come down and the pitch gets a rest.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
