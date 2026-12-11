import type { CSSProperties } from 'react';

/** voices: four student quotes on torn notes, ripped off a pad one after another (pinned screen) (animation: scene:voices) */
export default function Voices() {
  return (
    <section id="voices" data-8b-section="voices">
      <div className="vo__stage">
        <div className="l-wrap vo__head">
          <h2 className="m-heading" data-8b-motion="lines" data-8b-enter="90%"><span className="m-heading__line">Overheard</span> <span className="m-heading__line m-heading__accent">in class</span></h2>
          <p className="m-lead">Things our students said out loud, written down before they could take them back.</p>
        </div>
        <ul className="l-wrap vo__board" data-8b-items=":scope > .vo__slot" data-8b-fixed="4">
          <li className="vo__pad" aria-hidden="true" />
          <li className="vo__slot" style={{ '--voices-figure-vo-note-rotate-from': "-3deg" } as CSSProperties}>
            <figure className="vo__note">
              <blockquote className="vo__quote">Week four was the barber. I moved to Lisbon and got the best haircut of my life.</blockquote>
              <figcaption className="vo__who">Dana K.<span>Portuguese, B1</span></figcaption>
            </figure>
          </li>
          <li className="vo__slot" style={{ '--voices-figure-vo-note-rotate-from': "2deg" } as CSSProperties}>
            <figure className="vo__note">
              <blockquote className="vo__quote">I came for the grammar and stayed for the Thursday arguments about films.</blockquote>
              <figcaption className="vo__who">Marcus T.<span>French, A2</span></figcaption>
            </figure>
          </li>
          <li className="vo__slot" style={{ '--voices-figure-vo-note-rotate-from': "-2deg" } as CSSProperties}>
            <figure className="vo__note">
              <blockquote className="vo__quote">My nonna finally laughed at one of my jokes. In Italian. It took two terms.</blockquote>
              <figcaption className="vo__who">Priya S.<span>Italian, A2</span></figcaption>
            </figure>
          </li>
          <li className="vo__slot" style={{ '--voices-figure-vo-note-rotate-from': "3deg" } as CSSProperties}>
            <figure className="vo__note">
              <blockquote className="vo__quote">Eight people, one table, no slides. I forgot it was a class until I ordered dinner in Spanish.</blockquote>
              <figcaption className="vo__who">Ben O.<span>Spanish, B2</span></figcaption>
            </figure>
          </li>
        </ul>
      </div>
    </section>
  );
}
