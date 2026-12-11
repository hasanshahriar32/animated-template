import type { CSSProperties } from 'react';

/** library: four shelf cards on a board, each with a photo, a name, a note and five games with players and length (animation: scene:library) */
export default function Library() {
  return (
    <section id="library" data-8b-section="library" aria-labelledby="library-title">
      <div className="lb-stage">
        <div className="lb-head">
          <p className="m-echo" style={{ '--len': "11" } as CSSProperties} data-8b-motion="slice" data-8b-enter="85%">The library</p>
          <h2 className="m-text-4" id="library-title">Seven hundred games, shelved by how your table feels</h2>
          <p className="m-text lb-lead">Ask for a shelf, not a title. A guide pulls three boxes that fit your group, and every game is counted back after it's played, so nothing is missing a piece.</p>
        </div>
        <div className="lb-board" data-8b-items=":scope > .lb-shelf" data-8b-fixed="4">
          <article className="lb-shelf">
            <div className="lb-card lb-card--1">
              <span className="m-shape lb-photo" data-corner="bl">
                <img fetchPriority="high" src="https://images.unsplash.com/photo-1558919047-ae4820a1906a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGhhbmRzJTIwYm9hcmQlMjBnYW1lJTIwcGllY2VzfGVufDF8Mnx8fDE3OTE0NTQxNzN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" width="1600" height="1600" alt="Round playing pieces on a blue grid board" loading="lazy" />
              </span>
              {" "}
              <h3 className="m-text-5 lb-name">Two of us</h3>
              <p className="m-text-2 lb-note">Head to head, twenty minutes to an hour.</p>
              <ul className="lb-games" data-8b-items=":scope > li">
                <li>
                  <span>Patchwork</span>
                  <span className="m-text-2">2 · 30 min</span>
                </li>
                <li>
                  <span>Jaipur</span>
                  <span className="m-text-2">2 · 30 min</span>
                </li>
                <li>
                  <span>7 Wonders Duel</span>
                  <span className="m-text-2">2 · 40 min</span>
                </li>
                <li>
                  <span>Lost Cities</span>
                  <span className="m-text-2">2 · 30 min</span>
                </li>
                <li>
                  <span>Hive</span>
                  <span className="m-text-2">2 · 20 min</span>
                </li>
              </ul>
            </div>
          </article>
          <article className="lb-shelf">
            <div className="lb-card lb-card--2">
              <span className="m-shape lb-photo" data-corner="bl">
                <img src="https://images.unsplash.com/photo-1759868937448-423d3c7c8133?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGNoaWxkcmVuJTIwcGxheWluZyUyMGJvYXJkJTIwZ2FtZXxlbnwxfDB8fHwxNzkxNDU0MjAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=370&amp;q=60" width="1600" height="1067" alt="Hands slapping down round picture cards around a table" loading="lazy" />
              </span>
              {" "}
              <h3 className="m-text-5 lb-name">The loud table</h3>
              <p className="m-text-2 lb-note">Five to ten players, lots of shouting.</p>
              <ul className="lb-games" data-8b-items=":scope > li">
                <li>
                  <span>Codenames</span>
                  <span className="m-text-2">4–8 · 20 min</span>
                </li>
                <li>
                  <span>Dixit</span>
                  <span className="m-text-2">3–8 · 30 min</span>
                </li>
                <li>
                  <span>Just One</span>
                  <span className="m-text-2">3–7 · 20 min</span>
                </li>
                <li>
                  <span>Wavelength</span>
                  <span className="m-text-2">2–12 · 45 min</span>
                </li>
                <li>
                  <span>Skull</span>
                  <span className="m-text-2">3–6 · 30 min</span>
                </li>
              </ul>
            </div>
          </article>
          <article className="lb-shelf">
            <div className="lb-card lb-card--3">
              <span className="m-shape lb-photo" data-corner="bl">
                <img src="https://images.unsplash.com/photo-1676651471150-0e3a5f8de05e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZnJpZW5kcyUyMHBsYXlpbmclMjBib2FyZCUyMGdhbWUlMjB0YWJsZXxlbnwxfDB8fHwxNzkxNDU0MTU3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" width="1600" height="900" alt="A player holding up a token over a crowded strategy board" loading="lazy" style={{ objectPosition: "62% 50%" }} />
              </span>
              {" "}
              <h3 className="m-text-5 lb-name">Slow and clever</h3>
              <p className="m-text-2 lb-note">Two to four hours, a quiet room upstairs.</p>
              <ul className="lb-games" data-8b-items=":scope > li">
                <li>
                  <span>Wingspan</span>
                  <span className="m-text-2">1–5 · 70 min</span>
                </li>
                <li>
                  <span>Brass: Birmingham</span>
                  <span className="m-text-2">2–4 · 2 h</span>
                </li>
                <li>
                  <span>Terraforming Mars</span>
                  <span className="m-text-2">1–5 · 2 h</span>
                </li>
                <li>
                  <span>Spirit Island</span>
                  <span className="m-text-2">1–4 · 2 h</span>
                </li>
                <li>
                  <span>Agricola</span>
                  <span className="m-text-2">1–4 · 2 h</span>
                </li>
              </ul>
            </div>
          </article>
          <article className="lb-shelf">
            <div className="lb-card lb-card--4">
              <span className="m-shape lb-photo" data-corner="bl">
                <img src="https://images.unsplash.com/photo-1651170104468-359c1a7fd53d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2hpbGRyZW4lMjBwbGF5aW5nJTIwYm9hcmQlMjBnYW1lfGVufDF8MHx8fDE3OTE0NTQyMDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=370&amp;q=60" width="1600" height="1067" alt="A simple race board with coloured pawns on a wooden table" loading="lazy" style={{ objectPosition: "55% 60%" }} />
              </span>
              {" "}
              <h3 className="m-text-5 lb-name">First timers</h3>
              <p className="m-text-2 lb-note">Rules in five minutes, fun for seven-year-olds.</p>
              <ul className="lb-games" data-8b-items=":scope > li">
                <li>
                  <span>Ticket to Ride</span>
                  <span className="m-text-2">2–5 · 45 min</span>
                </li>
                <li>
                  <span>Carcassonne</span>
                  <span className="m-text-2">2–5 · 35 min</span>
                </li>
                <li>
                  <span>Azul</span>
                  <span className="m-text-2">2–4 · 40 min</span>
                </li>
                <li>
                  <span>Kingdomino</span>
                  <span className="m-text-2">2–4 · 15 min</span>
                </li>
                <li>
                  <span>Sushi Go!</span>
                  <span className="m-text-2">2–5 · 15 min</span>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
