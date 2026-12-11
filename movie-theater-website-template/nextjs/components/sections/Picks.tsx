import type { CSSProperties } from 'react';

/** picks: "Picked by people": two programmer tiles and six note tiles, each a film with a line from one programmer (animation: scene:picks) */
export default function Picks() {
  return (
    <section id="picks" data-8b-section="picks" aria-labelledby="picks-title">
      <div className="picks__top">
        <div className="picks__intro">
          <h2 className="m-text-3" id="picks-title">Picked<br />by people</h2>
          <p className="m-text-7">Mara and Teo watch around forty films a month to choose nine. Every title comes with a note from one of them.</p>
        </div>
        <div className="picks__people" data-8b-items=":scope > article">
          <article className="m-surface-2 picks__person">
            <img src="https://images.unsplash.com/photo-1634983799013-1ee608e7d499?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMHBvcnRyYWl0JTIwZmFjZXxlbnwxfDJ8fHwxNzkxNDA1MDE3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=100&amp;q=60" alt="Portrait of Mara Lindqvist" width="1600" height="1600" loading="lazy" />
            {" "}
            <div>
              <h3 className="m-text-4">Mara Lindqvist</h3>
              <p className="m-text-5">Programmer since 2016. A former projectionist who likes long films and short questions.</p>
            </div>
          </article>
          <article className="m-surface-4 picks__person">
            <img src="https://images.unsplash.com/photo-1629708494720-91f2c75f7604?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fGJsYWNrJTIwYW5kJTIwd2hpdGUlMjBwb3J0cmFpdCUyMGZhY2V8ZW58MXwyfHx8MTc5MTQwNTAxN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=100&amp;q=60" alt="Portrait of Teo Okafor" width="1600" height="1600" loading="lazy" />
            {" "}
            <div>
              <h3 className="m-text-4">Teo Okafor</h3>
              <p className="m-text-5">Programmer since 2021. Runs the Late Doubles and the Small Screenings.</p>
            </div>
          </article>
        </div>
      </div>
      <ul className="picks__notes" data-8b-items=":scope > li">
        <li className="m-surface picks__note" style={{ '--picks-turn': "-9deg" } as CSSProperties}>
          <h3 className="m-text-4">The Breakwater</h3>
          <p className="m-text">A storm film where the storm is the quietest thing in it. Sit near the front.</p>
          <p className="picks__by m-text-5">Mara</p>
        </li>
        <li className="m-surface picks__note" style={{ '--picks-turn': "6deg" } as CSSProperties}>
          <h3 className="m-text-4">Twelve Rounds in Leith</h3>
          <p className="m-text">Shot three streets from here, with half our regulars as extras. Stay for the Q&amp;A.</p>
          <p className="picks__by m-text-5">Teo</p>
        </li>
        <li className="m-surface picks__note" style={{ '--picks-turn': "-3deg" } as CSSProperties}>
          <h3 className="m-text-4">Platform Fog</h3>
          <p className="m-text">A 1958 print we found in a Glasgow basement. Two scratches, both perfect.</p>
          <p className="picks__by m-text-5">Mara</p>
        </li>
        <li className="m-surface picks__note" style={{ '--picks-turn': "11deg" } as CSSProperties}>
          <h3 className="m-text-4">Night Walkers</h3>
          <p className="m-text">Two people, one night and no plot to speak of. My favourite film this year.</p>
          <p className="picks__by m-text-5">Teo</p>
        </li>
        <li className="m-surface picks__note" style={{ '--picks-turn': "-6deg" } as CSSProperties}>
          <h3 className="m-text-4">Wild Shore</h3>
          <p className="m-text">Horses, wind and a score recorded on the beach. Screen One was built for this.</p>
          <p className="picks__by m-text-5">Mara</p>
        </li>
        <li className="m-surface picks__note" style={{ '--picks-turn': "4deg" } as CSSProperties}>
          <h3 className="m-text-4">Mesa Road</h3>
          <p className="m-text">A road movie that never gets into a car. Best on a Sunday afternoon, on film.</p>
          <p className="picks__by m-text-5">Teo</p>
        </li>
      </ul>
    </section>
  );
}
