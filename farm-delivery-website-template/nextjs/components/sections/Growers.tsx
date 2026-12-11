/** growers: four grower cards that stack like crates: each holds under the header while the next slides over it (animation: scene:growers-stack) */
export default function Growers() {
  return (
    <section id="growers" data-8b-section="growers" aria-labelledby="growers-title">
      <div className="gr-head">
        <h2 className="m-text-3" id="growers-title" data-8b-motion="rows" data-8b-split="lines" data-8b-enter="86%">Twenty-seven growers. Four of them filled this box.</h2>
        <p className="m-text-5">Each farm is certified organic, within forty miles of the packhouse, and names its own price at the start of the season.</p>
      </div>
      <ol className="gr-stack" data-8b-items=":scope > .gr-card" data-8b-fixed="4">
        <li className="gr-card">
          <article className="gr-card__inner">
            <div className="gr-card__text m-surface-2">
              <h3 className="m-text-7">Maya Okafor</h3>
              <p className="m-text-4 gr-meta">Hollow Lane Farm, Cranbrook</p>
              <blockquote className="m-text-5 gr-quote">“We plant in rows because a hoe fits between them. Everything else follows from that.”</blockquote>
              <p className="m-text gr-grows">Carrots, onions and salad leaves on twelve acres of heavy clay.</p>
            </div>
            <figure className="gr-card__photo">
              <img src="https://images.unsplash.com/photo-1646082276306-9e9c0880a7b3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8eW91bmclMjBmYXJtZXIlMjBncmVlbmhvdXNlfGVufDF8MHx8fDE3OTE0MTA4MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60" alt="Maya walking a dirt track between polytunnels and planted beds" width="1600" height="1068" loading="lazy" />
            </figure>
            {" "}
            <span className="gr-card__shade" aria-hidden="true" />
          </article>
        </li>
        <li className="gr-card">
          <article className="gr-card__inner">
            <div className="gr-card__text m-surface-2">
              <h3 className="m-text-7">Tom Ashby</h3>
              <p className="m-text-4 gr-meta">Ashdown Growers, Forest Row</p>
              <blockquote className="m-text-5 gr-quote">“Kale doesn't mind the cold. I mind it a lot. That's the deal we have.”</blockquote>
              <p className="m-text gr-grows">Kale, cabbages and winter greens under four tunnels that are never heated.</p>
            </div>
            <figure className="gr-card__photo">
              <img src="https://images.unsplash.com/photo-1761839257946-4616bcfafec7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8eW91bmclMjBmYXJtZXIlMjBncmVlbmhvdXNlfGVufDF8MHx8fDE3OTE0MTA4MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60" alt="Tom checking plants inside an unheated polytunnel" width="1600" height="1069" loading="lazy" />
            </figure>
            {" "}
            <span className="gr-card__shade" aria-hidden="true" />
          </article>
        </li>
        <li className="gr-card">
          <article className="gr-card__inner">
            <div className="gr-card__text m-surface-2">
              <h3 className="m-text-7">Ruth Penfold</h3>
              <p className="m-text-4 gr-meta">Wickham Fields, Rye</p>
              <blockquote className="m-text-5 gr-quote">“Beetroot tells you when it's ready. You pull one, you taste it, you send the rest.”</blockquote>
              <p className="m-text gr-grows">Beetroot, chard and herbs on river silt at the edge of the marsh.</p>
            </div>
            <figure className="gr-card__photo">
              <img src="https://images.unsplash.com/photo-1709207517323-a8fd737c5498?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZmFybWVyJTIwaG9sZGluZyUyMGNyYXRlJTIwdmVnZXRhYmxlc3xlbnwxfDB8fHwxNzkxNDEwNzI4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60" alt="Ruth kneeling in a bare field beside a basket of greens" width="1600" height="1067" loading="lazy" />
            </figure>
            {" "}
            <span className="gr-card__shade" aria-hidden="true" />
          </article>
        </li>
        <li className="gr-card">
          <article className="gr-card__inner">
            <div className="gr-card__text m-surface-2">
              <h3 className="m-text-7">Gerald Hayes</h3>
              <p className="m-text-4 gr-meta">Little Hoath, Ticehurst</p>
              <blockquote className="m-text-5 gr-quote">“Forty-one harvests on this hill, and the squash still surprises me most years.”</blockquote>
              <p className="m-text gr-grows">Squash, potatoes and drying beans, organic since before it had a label.</p>
            </div>
            <figure className="gr-card__photo">
              <img src="https://images.unsplash.com/photo-1735504646259-6842de921fe0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8ZmFybWVyJTIwaG9sZGluZyUyMGNyYXRlJTIwdmVnZXRhYmxlc3xlbnwxfDB8fHwxNzkxNDEwNzI4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1020&amp;q=60" alt="Gerald walking between raised beds under a slatted roof" width="1600" height="1067" loading="lazy" />
            </figure>
            {" "}
            <span className="gr-card__shade" aria-hidden="true" />
          </article>
        </li>
      </ol>
    </section>
  );
}
