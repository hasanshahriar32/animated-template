/** voices: one large two-tone client quote with a photo pill, and two short quotes with faces */
export default function Voices() {
  return (
    <section id="voices" data-8b-section="voices" aria-labelledby="voices-title">
      <h2 id="voices-title" className="sr-only">What clients say</h2>
      <div className="wrap vo-grid">
        <figure className="vo-main">
          <blockquote className="m-text-4 vo-quote" data-8b-motion="brake">
            <p>“They found the <span className="m-pill" data-8b-motion="streak" data-8b-enter="92%"><img loading="lazy" src="https://images.unsplash.com/photo-1602163520050-2c308c96a7ec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Ymx1cnJlZCUyMGZpZ3VyZSUyMG1vdGlvbiUyMG1vbm9jaHJvbWV8ZW58MXwwfHx8MTc5MTIzMjEwOHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="" width="6000" height="4000" /></span> pace our brand already had <span className="vo-quiet">and wrote it down, so every film after theirs keeps it.”</span></p>
          </blockquote>
          <figcaption className="m-text-2">Mara Lindqvist, brand director at Kestrel Rail</figcaption>
        </figure>
        <ul className="vo-more" data-8b-items=":scope > .vo-small">
          <li className="vo-small m-surface-2" data-8b-motion="brake">
            <blockquote>
              <p>“Our launch film was cut for phones first. It was also the best thing on the big screen at the premiere.”</p>
            </blockquote>
            <div className="vo-by">
              <span className="vo-face">
                <img src="https://images.unsplash.com/photo-1623853434105-8e7a72898180?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cG9ydHJhaXQlMjB3b21hbiUyMGJsYWNrJTIwYW5kJTIwd2hpdGUlMjBzdHVkaW98ZW58MXwxfHx8MTc5MTIzMjE2Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=190&amp;q=60" alt="Portrait of Ilse Brouwer" width="4000" height="5031" loading="lazy" data-8b-motion="drift" />
              </span>
              <p className="m-text-2">Ilse Brouwer, Sable Audio</p>
            </div>
          </li>
          <li className="vo-small m-surface" data-8b-motion="brake">
            <blockquote>
              <p>“Ninety days of posts and not one of them looked like someone else’s.”</p>
            </blockquote>
            <div className="vo-by">
              <span className="vo-face">
                <img src="https://images.unsplash.com/photo-1594751684241-bcef815d5a57?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bWFuJTIwcG9ydHJhaXQlMjBibGFjayUyMGFuZCUyMHdoaXRlfGVufDF8MXx8fDE3OTEyMzIxODR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=190&amp;q=60" alt="Portrait of Ruben Hale" width="4000" height="6000" loading="lazy" data-8b-motion="drift" />
              </span>
              <p className="m-text-7">Ruben Hale, Offgrid Skate Co.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
