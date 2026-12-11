import type { CSSProperties } from 'react';

/** field: a quote over five torn photos that start piled on top of it and part toward the edges, each with a city caption (animation: scene:field) */
export default function Field() {
  return (
    <section id="field" className="field" data-8b-section="field" aria-labelledby="field-title">
      <div className="field__head">
        <h2 id="field-title" className="m-text-2" data-8b-motion="strip" data-8b-split="lines">Field notes</h2>
        <p className="m-text field__intro">3,200 conversations in nine markets, from Lagos to Seoul. We asked people to show us their phones, not to describe them.</p>
      </div>
      <div className="field__stage">
        <blockquote className="field__quote">
          <p className="m-text-2 field__words">“I don’t follow people who talk at me. I follow the ones who answer back.”</p>
          <footer className="m-text-4 field__who">Respondent, 26, Leeds</footer>
        </blockquote>
        <ul className="field__shards" data-8b-items=":scope > li" data-8b-fixed="5">
          <li className="field__shard" style={{ '--field-div-field-lift-translate-to-2': "-200px", '--field-div-field-lift-rotate-to': "-7deg", '--field-figure-field-piece-rotate-from': "-16deg" } as CSSProperties}>
            <div className="field__lift">
              <figure className="field__piece">
                <div className="m-shard" data-cut="a">
                  <img className="m-shard__img" src="https://images.unsplash.com/photo-1636349757751-8546dcad2369?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y3Jvd2QlMjBob2xkaW5nJTIwcGhvbmVzJTIwY29uY2VydHxlbnwxfDB8fHwxNzkxMjEwMzAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=580&amp;q=60" alt="A concert crowd with almost every raised hand holding a phone" width="1200" height="800" loading="lazy" decoding="async" />
                </div>
                <figcaption className="m-text-4 field__cap">Manchester — a show watched through four hundred screens</figcaption>
              </figure>
            </div>
          </li>
          <li className="field__shard" style={{ '--field-div-field-lift-translate-to-2': "-300px", '--field-div-field-lift-rotate-to': "6deg", '--field-figure-field-piece-rotate-from': "11deg" } as CSSProperties}>
            <div className="field__lift">
              <figure className="field__piece">
                <div className="m-shard" data-cut="b">
                  <img className="m-shard__img" src="https://images.unsplash.com/photo-1532356884227-66d7c0e9e4c2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dGVlbmFnZXJzJTIwcGhvbmVzJTIwZ3JvdXB8ZW58MXwwfHx8MTc5MTIxMDMwM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=390&amp;q=60" alt="Two hands holding a phone mid-scroll, a cable trailing from it" width="1200" height="800" loading="lazy" decoding="async" />
                  <span className="m-shard__tint" aria-hidden="true" />
                </div>
                <figcaption className="m-text-4 field__cap">Leeds, 26 — reads the comments before the caption</figcaption>
              </figure>
            </div>
          </li>
          <li className="field__shard" style={{ '--field-div-field-lift-translate-to-2': "-250px", '--field-div-field-lift-rotate-to': "-5deg", '--field-figure-field-piece-rotate-from': "-7deg" } as CSSProperties}>
            <div className="field__lift">
              <figure className="field__piece">
                <div className="m-shard" data-cut="c">
                  <img className="m-shard__img" src="https://images.unsplash.com/photo-1544082646-12fd181f4809?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dGVlbmFnZXJzJTIwcGhvbmVzJTIwZ3JvdXB8ZW58MXwwfHx8MTc5MTIxMDMwM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=370&amp;q=60" alt="Young people on a train bench, each bent over a phone" width="1200" height="800" loading="lazy" decoding="async" />
                </div>
                <figcaption className="m-text-4 field__cap">Seoul — four friends, one group chat, no talking</figcaption>
              </figure>
            </div>
          </li>
          <li className="field__shard" style={{ '--field-div-field-lift-translate-to-2': "-340px", '--field-div-field-lift-rotate-to': "8deg", '--field-figure-field-piece-rotate-from': "14deg" } as CSSProperties}>
            <div className="field__lift">
              <figure className="field__piece">
                <div className="m-shard" data-cut="d">
                  <img className="m-shard__img" src="https://images.unsplash.com/photo-1718030021211-26404142ef22?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y3Jvd2QlMjBob2xkaW5nJTIwcGhvbmVzJTIwY29uY2VydHxlbnwxfDB8fHwxNzkxMjEwMzAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=550&amp;q=60" alt="A street crowd filming a passing procession on their phones" width="1200" height="800" loading="lazy" decoding="async" />
                  <span className="m-shard__tint" aria-hidden="true" />
                </div>
                <figcaption className="m-text-4 field__cap">London — everyone filming, nobody posting until later</figcaption>
              </figure>
            </div>
          </li>
          <li className="field__shard" style={{ '--field-div-field-lift-translate-to-2': "-260px", '--field-div-field-lift-rotate-to': "-6deg", '--field-figure-field-piece-rotate-from': "-10deg" } as CSSProperties}>
            <div className="field__lift">
              <figure className="field__piece">
                <div className="m-shard" data-cut="a">
                  <img className="m-shard__img" src="https://images.unsplash.com/photo-1589878722745-a808de2fe798?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cGVvcGxlJTIwcmVhZGluZyUyMG5ld3NwYXBlciUyMHN0cmVldHxlbnwxfDB8fHwxNzkxMjEwMzAyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=380&amp;q=60" alt="Two people reading newspaper pages pinned up in a shop window" width="1200" height="800" loading="lazy" decoding="async" />
                </div>
                <figcaption className="m-text-4 field__cap">Lisbon — the front page, read through a shop window</figcaption>
              </figure>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
