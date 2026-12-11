/** work: horizontal track, held on screen, of four jobs with photo, badge, title, a paragraph and a year, stone and client line (demo: a Georgian terrace, a church tower, a garden arch, a boundary wall) (animation: scene:work) */
export default function Work() {
  return (
    <section id="work" className="l-panel" data-8b-section="work" aria-labelledby="work-title">
      <div className="wk-runway">
        <div className="wk-pin">
          <div className="wk-head l-wrap">
            <h2 className="m-text-2" id="work-title" data-8b-motion="lines" data-8b-split="lines">Recent work</h2>
            <p className="m-text-5">Four jobs from the last two years: a terrace, a tower, an archway and a garden wall, each finished in the stone it began in.</p>
          </div>
          <div className="wk-viewport">
            <ul className="wk-track" data-8b-items=":scope > li">
              <li className="wk-card">
                <figure className="wk-photo">
                  <img src="https://images.unsplash.com/photo-1767976755359-047b373b7963?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Z2VvcmdpYW4lMjB0ZXJyYWNlJTIwc3RvbmV8ZW58MXwwfHx8MTc5MTQwODY2NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60" width="1600" height="1029" alt="A long Georgian terrace of honey-coloured stone above a sloping lawn" loading="lazy" />
                </figure>
                <div className="wk-meta">
                  <span className="m-badge">Restoration</span>
                  {" "}
                  <h3 className="m-text-3">A Georgian terrace, Bath</h3>
                  <p className="m-text">Forty-two cornice blocks and the parapet of eleven houses renewed in Bath stone, each cut to the profile of the stone it replaced.</p>
                  <p className="m-text-4">2025 · Bath stone · listed Grade I</p>
                </div>
              </li>
              <li className="wk-card">
                <figure className="wk-photo">
                  <img src="https://images.unsplash.com/photo-1772364588853-55230725ab38?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2h1cmNoJTIwdG93ZXIlMjBzdG9uZSUyMGVuZ2xhbmR8ZW58MXwxfHx8MTc5MTQwODY2Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=60" width="1600" height="1867" alt="A square stone church tower seen along a path between yew trees" loading="lazy" style={{ objectPosition: "50% 30%" }} />
                </figure>
                <div className="wk-meta">
                  <span className="m-badge">Carving</span>
                  {" "}
                  <h3 className="m-text-3">St Bartholomew's tower</h3>
                  <p className="m-text">Four weathered pinnacles carved again from drawings and old photographs, and the belfry louvres re-set.</p>
                  <p className="m-text-4">2025 · Doulting stone · parish and diocese</p>
                </div>
              </li>
              <li className="wk-card">
                <figure className="wk-photo">
                  <img src="https://images.unsplash.com/photo-1767613816617-3627382b8dc0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c3RvbmUlMjBhcmNod2F5fGVufDF8MXx8fDE3OTE0MDg2NjZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=60" width="1600" height="2400" alt="A round stone archway opening onto a sunlit garden with potted plants" loading="lazy" style={{ objectPosition: "50% 40%" }} />
                </figure>
                <div className="wk-meta">
                  <span className="m-badge">New work</span>
                  {" "}
                  <h3 className="m-text-3">A garden arch at Box</h3>
                  <p className="m-text">A new semicircular arch of thirteen voussoirs, cut to a single template and set on a lime bed in four days.</p>
                  <p className="m-text-4">2024 · Bath stone · private garden</p>
                </div>
              </li>
              <li className="wk-card">
                <figure className="wk-photo">
                  <img src="https://images.unsplash.com/photo-1786588112557-e8c236858e7c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y290c3dvbGQlMjBzdG9uZSUyMHdhbGx8ZW58MXwwfHx8MTc5MTQwODg0Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=500&q=60" width="1600" height="1421" alt="A rubble stone garden wall with a timber gate and two round carved stones" loading="lazy" />
                </figure>
                <div className="wk-meta">
                  <span className="m-badge">Restoration</span>
                  {" "}
                  <h3 className="m-text-3">A boundary wall, Lacock</h3>
                  <p className="m-text">Sixty metres of rubble wall taken down where it bulged, rebuilt on its old line and capped with new copings.</p>
                  <p className="m-text-4">2024 · local rubble · conservation area</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
