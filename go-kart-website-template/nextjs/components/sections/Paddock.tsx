/** paddock: a running row of six driver quotes, then a café statement, two photos and three facilities (demo: Pit Lane café, Viewing deck, Kit room) (animation: scene:paddock) */
export default function Paddock() {
  return (
    <section id="paddock" className="section pd" data-8b-section="paddock" aria-labelledby="paddock-title">
      <div className="pd__reviews" aria-label="What drivers say">
        <ul className="pd__row" data-8b-items="" data-8b-copies="1 children">
          <li className="pd__quote">
            <blockquote>
              <p className="m-text-5">“Took a full second off in the second session.”</p>
              <footer className="m-text-4">Sam · Sprint 270</footer>
            </blockquote>
          </li>
          <li className="pd__quote">
            <blockquote>
              <p className="m-text-5">“The tunnel into the yard is the best ten seconds in Salford.”</p>
              <footer className="m-text-4">Aisha · Grand Prix</footer>
            </blockquote>
          </li>
          <li className="pd__quote">
            <blockquote>
              <p className="m-text-5">“Our team day ended in a photo finish.”</p>
              <footer className="m-text-4">Mark · Team races</footer>
            </blockquote>
          </li>
          <li className="pd__quote">
            <blockquote>
              <p className="m-text-5">“My daughter beat me. Twice.”</p>
              <footer className="m-text-4">Chris · Arrive and Drive</footer>
            </blockquote>
          </li>
          <li className="pd__quote">
            <blockquote>
              <p className="m-text-5">“Rosa found me half a second at the hairpin.”</p>
              <footer className="m-text-4">Jonny · Academy</footer>
            </blockquote>
          </li>
          <li className="pd__quote">
            <blockquote>
              <p className="m-text-5">“E-Night laps feel like a game without a reset button.”</p>
              <footer className="m-text-4">Lou · E-Night</footer>
            </blockquote>
          </li>
        </ul>
      </div>
      <div className="pd__grid wrap">
        <h2 className="pd__title m-text-2" id="paddock-title">Between heats</h2>
        <p className="pd__statement m-text-5" data-8b-motion="fill" data-8b-split="words">The Pit Lane café looks straight down the chicane, so nobody misses the move that decides the race.</p>
        <figure className="pd__photo-1 m-photo" data-8b-motion="wedge">
          <img src="https://images.unsplash.com/photo-1782048171992-433470949de2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8aW5kb29yJTIwZ28lMjBrYXJ0aW5nfGVufDF8MHx8fDE3OTE0NjY1Njh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=690&q=60" alt="A long café room with pendant lamps and tables facing tall windows" width="4352" height="3264" loading="lazy" />
        </figure>
        <figure className="pd__photo-2 m-photo" data-8b-motion="wedge">
          <img src="https://images.unsplash.com/photo-1779128773539-cd8147c94715?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z28lMjBrYXJ0JTIwcmFjaW5nfGVufDF8MHx8fDE3OTE0NjY1Mzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=910&q=60" alt="Two long rows of karts lined up on either side of the pit lane" width="6000" height="4000" loading="lazy" />
        </figure>
        <dl className="pd__facts" data-8b-items="">
          <div>
            <dt className="m-text-3">Pit Lane café</dt>
            <dd className="m-text">Flat whites, toasties and proper chips until ten, every table facing the track.</dd>
          </div>
          <div>
            <dt className="m-text-3">Viewing deck</dt>
            <dd className="m-text">A glass balcony above the chicane, free for anyone waiting, cheering or heckling.</dd>
          </div>
          <div>
            <dt className="m-text-3">Kit room</dt>
            <dd className="m-text">Helmets, suits, gloves and balaclavas included, cleaned after every session.</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
