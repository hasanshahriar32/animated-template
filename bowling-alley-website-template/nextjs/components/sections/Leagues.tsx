import type { CSSProperties } from 'react';

/** leagues: three league captains as duotone portrait cards with colour washes that sweep through them (animation: scene:leagues) */
export default function Leagues() {
  return (
    <section id="leagues" data-8b-section="leagues">
      <div className="lg-head">
        <h2 className="m-text" data-8b-motion="rise" data-8b-enter="90%">Meet the<br />leagues</h2>
        <p className="m-text-3 lg-lead">Three nights a week the league bowlers own the lanes. Every league has a captain who will find you a team, lend you a ball and teach you the handshake.</p>
      </div>
      <div className="lg-cards" data-8b-items=":scope > .lg-card" data-8b-fixed="3">
        <article className="lg-card" style={{ '--leagues-div-lg-wash-translate-from': "-50%", '--leagues-div-lg-wash-translate-to': "0px" } as CSSProperties}>
          <div className="lg-frame">
            <div className="lg-wash" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            {" "}
            <img src="https://images.unsplash.com/photo-1784330687523-4fcaa6026b3e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d29tYW4lMjBhcm1zJTIwY3Jvc3NlZCUyMHBvcnRyYWl0JTIwc3R1ZGlvfGVufDF8MXx8fDE3OTE1Njc3ODV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60" alt="Amara Okoye, captain of the Monday Rookies, with her arms crossed" width="1600" height="2000" loading="lazy" />
            {" "}
            <div className="lg-body">
              <h3 className="m-text lg-name">Amara<br />Okoye</h3>
              <p className="m-pill">Monday Rookies</p>
            </div>
          </div>
          <p className="m-text-2 lg-info">Mondays at 7pm. Your first season, a handicap that keeps it fair and nobody minds a gutter ball.</p>
        </article>
        <article className="lg-card" style={{ '--leagues-div-lg-wash-translate-from': "-66.667%", '--leagues-div-lg-wash-translate-to': "-16.667%" } as CSSProperties}>
          <div className="lg-frame">
            <div className="lg-wash" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            {" "}
            <img src="https://images.unsplash.com/photo-1790575546767-f591bf40f6c7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bWFuJTIwZGVuaW0lMjBqYWNrZXQlMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxNTY3Nzg3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60" alt="Callum Reid, captain of the Wednesday Hook League, in a denim jacket" width="1600" height="2844" loading="lazy" />
            {" "}
            <div className="lg-body">
              <h3 className="m-text lg-name">Callum<br />Reid</h3>
              <p className="m-pill">Wednesday Hooks</p>
            </div>
          </div>
          <p className="m-text-2 lg-info">Wednesdays at 8pm. Teams of four, sanctioned scoring and a trophy that is mostly pride.</p>
        </article>
        <article className="lg-card" style={{ '--leagues-div-lg-wash-translate-from': "-83.333%", '--leagues-div-lg-wash-translate-to': "-33.333%" } as CSSProperties}>
          <div className="lg-frame">
            <div className="lg-wash" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
            {" "}
            <img src="https://images.unsplash.com/photo-1782204427231-5e87a2c09068?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cG9ydHJhaXQlMjBvbGRlciUyMG1hbiUyMHNtaWxpbmclMjBzdHVkaW98ZW58MXwxfHx8MTc5MTU2Nzc0NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60" alt="Frank Mallory, coach of the Saturday Juniors, smiling" width="1600" height="2234" loading="lazy" />
            {" "}
            <div className="lg-body">
              <h3 className="m-text lg-name">Frank<br />Mallory</h3>
              <p className="m-pill">Saturday Juniors</p>
            </div>
          </div>
          <p className="m-text-2 lg-info">Saturdays at 10am. Bowlers aged 8 to 16 with a coach on every pair of lanes.</p>
        </article>
      </div>
      <div className="lg-cta">
        <a className="m-btn-3" href="#contact">
          <span className="m-btn-3__label">Join a league</span>
        </a>
      </div>
    </section>
  );
}
