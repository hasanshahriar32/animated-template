/** squads: four age-group cards dealt like a deck, each with a photo, days, a sentence and tags (animation: scene:squads) */
export default function Squads() {
  return (
    <section id="squads" data-8b-section="squads" aria-labelledby="squads-title">
      <div className="squads__head">
        <h2 className="m-text-2" id="squads-title" data-8b-motion="shift"><span className="line">Find your</span> <span className="line">squad</span></h2>
        <p className="m-text squads__intro">Squads are grouped by school year, never by talent. Pick your child’s age and come along to the next session: the first one is always free.</p>
      </div>
      <ol className="squads__deck" data-8b-items=":scope > .squads__card">
        <li className="squads__card">
          <p className="m-text-4 squads__age">Under 6 to under 8</p>
          <h3 className="m-text-3 squads__name">Mini Colts</h3>
          <figure className="squads__photo">
            <img src="https://images.unsplash.com/photo-1680024439029-d7d4b7f4cba1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c29jY2VyJTIwY29hY2glMjBraWRzfGVufDF8MHx8fDE3OTE0NjI1MTV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=670&q=60" alt="Young children in orange bibs chasing the ball on a dusty pitch" width="9504" height="6336" loading="lazy" />
          </figure>
          <p className="m-text-6 squads__days">Saturdays 9:00 · Wednesdays 17:30</p>
          <p className="m-text squads__text">Fun-first football in tiny teams, on short pitches with soft balls and a lot of noise.</p>
          <ul className="squads__tags">
            <li className="m-tag">Mixed</li>
            <li className="m-tag">4 v 4</li>
            <li className="m-tag">No league</li>
          </ul>
        </li>
        <li className="squads__card">
          <p className="m-text-4 squads__age">Under 9 to under 12</p>
          <h3 className="m-text-3 squads__name">Juniors</h3>
          <figure className="squads__photo">
            <img src="https://images.unsplash.com/photo-1609422644211-a85c36ee36a7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2hpbGRyZW4lMjBmb290YmFsbCUyMHRlYW18ZW58MXwwfHx8MTc5MTQ2MjUxM3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=670&q=60" alt="A boy in a blue shirt dribbling between players in red" width="5184" height="3456" loading="lazy" />
          </figure>
          <p className="m-text-6 squads__days">Saturdays 10:30 · Tuesdays 18:00</p>
          <p className="m-text squads__text">Our first league teams. Everyone plays at least half of every match, every single week.</p>
          <ul className="squads__tags">
            <li className="m-tag">Mixed</li>
            <li className="m-tag">7 v 7 to 9 v 9</li>
            <li className="m-tag">League</li>
          </ul>
        </li>
        <li className="squads__card">
          <p className="m-text-4 squads__age">Under 13 to under 16</p>
          <h3 className="m-text-3 squads__name">Youth</h3>
          <figure className="squads__photo">
            <img src="https://images.unsplash.com/photo-1621998014874-a6edfb5f9bc7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8eW91dGglMjBmb290YmFsbCUyMG1hdGNofGVufDF8MHx8fDE3OTE0NjI1MTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=670&q=60" alt="Teenage players in orange and white contesting the ball in a match" width="5496" height="3670" loading="lazy" />
          </figure>
          <p className="m-text-6 squads__days">Sundays 11:00 · Thursdays 18:30</p>
          <p className="m-text squads__text">Eleven-a-side with real tactics, county cup runs and a coach who knows your name.</p>
          <ul className="squads__tags">
            <li className="m-tag">11 v 11</li>
            <li className="m-tag">County cup</li>
            <li className="m-tag">Two levels</li>
          </ul>
        </li>
        <li className="squads__card">
          <p className="m-text-4 squads__age">Under 10 to under 18</p>
          <h3 className="m-text-3 squads__name">Girls</h3>
          <figure className="squads__photo">
            <img src="https://images.unsplash.com/photo-1567989995326-46ed902b0494?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dGVhbSUyMGh1ZGRsZSUyMHNvY2NlcnxlbnwxfDB8fHwxNzkxNDYyNTgxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=670&q=60" alt="A girls’ team in white celebrating a goal together" width="6000" height="4000" loading="lazy" />
          </figure>
          <p className="m-text-6 squads__days">Mondays 18:00 · Sundays 10:00</p>
          <p className="m-text squads__text">Six girls-only teams, a girl-led committee and the loudest touchline in Leeds.</p>
          <ul className="squads__tags">
            <li className="m-tag">Girls only</li>
            <li className="m-tag">Six teams</li>
            <li className="m-tag">Beginners welcome</li>
          </ul>
        </li>
      </ol>
    </section>
  );
}
