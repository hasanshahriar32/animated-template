import type { CSSProperties } from 'react';

/** statement: a five-line statement over a dark photo; a glow rises through it and the lines swell in weight (animation: scene:steam-wave) */
export default function Steam() {
  return (
    <section id="steam" data-8b-section="statement" aria-labelledby="steam-title">
      <div className="st-bg">
        <img src="https://images.unsplash.com/photo-1660735697672-46b9bdbccc17?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c21va2UlMjBzYXVuYSUyMGRhcmt8ZW58MXwwfHx8MTc5MTM4NDIxMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="" width="1600" height="1067" loading="lazy" />
      </div>
      <div className="st-inner l-sec">
        <p className="m-rail">Löyly</p>
        <div>
          <h2 id="steam-title" className="m-text-2 st-lines">
            <span className="st-glow" aria-hidden="true" />
            {" "}
            <span className="st-line" style={{ '--len': "20" } as CSSProperties}>Water on the stones.</span>
            {" "}
            <span className="st-line" style={{ '--len': "16" } as CSSProperties}>A breath of heat</span>
            {" "}
            <span className="st-line" style={{ '--len': "21" } as CSSProperties}>rolls off the ceiling</span>
            {" "}
            <span className="st-line" style={{ '--len': "12" } as CSSProperties}>and the room</span>
            {" "}
            <span className="st-line" style={{ '--len': "11" } as CSSProperties}>goes quiet.</span>
          </h2>
          <p className="m-text st-note" data-8b-motion="steam">In Finnish this breath is called löyly. Our sauna masters pour every twenty minutes, with birch, mint or tar, and nobody speaks while it settles.</p>
        </div>
      </div>
    </section>
  );
}
