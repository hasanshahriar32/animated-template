/** voices: three student quotes with a name and how long they have danced */
export default function Voices() {
  return (
    <section id="voices" data-8b-section="voices" aria-labelledby="voices-title">
      <span className="vo__disc" data-8b-motion="spinIn" aria-hidden="true" />
      {" "}
      <span className="vo__plus m-plus" data-8b-motion="spinIn" aria-hidden="true" />
      {" "}
      <div className="wrap">
        <h2 id="voices-title" className="vo__title m-text-2">Heard after class</h2>
        <div className="vo__list" data-8b-items=":scope > .vo__quote">
          <figure className="vo__quote">
            <blockquote>
              <p className="m-text-5">“I came to one salsa class to get my steps up. That was two years and about <span className="vo__mark">four hundred partners<svg className="vo__loop m-mark" data-8b-motion="loopDraw" viewBox="0 0 220 90" preserveAspectRatio="none" aria-hidden="true" data-8b-enter="82%"><path pathLength="1" d="M30 22 C80 4 176 8 204 30 C224 48 200 76 132 82 C70 88 12 74 12 50 C12 28 66 12 124 14 C170 16 206 26 212 40" /></svg></span> ago.”</p>
            </blockquote>
            <figcaption className="vo__who">
              <span className="m-text-5">Priya</span>
              <span className="m-badge">Salsa since 2024</span>
            </figcaption>
          </figure>
          <figure className="vo__quote">
            <blockquote>
              <p className="m-text-5">“Nobody looked when I got it wrong, because everyone was getting it wrong <span className="vo__mark">at the same time<svg className="vo__loop m-mark" data-8b-motion="loopDraw" viewBox="0 0 220 90" preserveAspectRatio="none" aria-hidden="true" data-8b-enter="82%"><path pathLength="1" d="M30 22 C80 4 176 8 204 30 C224 48 200 76 132 82 C70 88 12 74 12 50 C12 28 66 12 124 14 C170 16 206 26 212 40" /></svg></span>.”</p>
            </blockquote>
            <figcaption className="vo__who">
              <span className="m-text-5">Gareth</span>
              <span className="m-badge">Hip-hop since 2025</span>
            </figcaption>
          </figure>
          <figure className="vo__quote">
            <blockquote>
              <p className="m-text-5">“Heels on a Wednesday is the one hour of the week I <span className="vo__mark">forget my phone<svg className="vo__loop m-mark" data-8b-motion="loopDraw" viewBox="0 0 220 90" preserveAspectRatio="none" aria-hidden="true" data-8b-enter="82%"><path pathLength="1" d="M30 22 C80 4 176 8 204 30 C224 48 200 76 132 82 C70 88 12 74 12 50 C12 28 66 12 124 14 C170 16 206 26 212 40" /></svg></span> exists.”</p>
            </blockquote>
            <figcaption className="vo__who">
              <span className="m-text-5">Amaka</span>
              <span className="m-badge">Heels since 2023</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
