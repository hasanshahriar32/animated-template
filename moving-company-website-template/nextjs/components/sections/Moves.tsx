import type { CSSProperties } from 'react';

/** moves: three move stories as before and after photos split by a red slanted edge, with route, facts and a short story (animation: scene:moves-split) */
export default function Moves() {
  return (
    <section id="moves" data-8b-section="moves">
      <h2 className="mv__title m-text-3" style={{ '--len': "17" } as CSSProperties}>Moves this season</h2>
      <p className="mv__intro m-text-2" data-8b-motion="carry">Three of this year’s moves, each from the old room to the new one.</p>
      <div className="mv__grid" data-8b-items="" data-8b-fixed="3">
        <article className="mv__card mv__card--1" style={{ '--moves-div-mv-frame-translate-from-2': "40px", '--moves-div-mv-frame-translate-to-2': "-40px" } as CSSProperties}>
          <div className="mv__frame">
            <img src="https://images.unsplash.com/photo-1757742690834-aa581b9f53b2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZW1wdHklMjByb29tJTIwbW92aW5nJTIwYm94ZXN8ZW58MXwwfHx8MTc5MTQ0Mzc2N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" alt="The old flat emptied: bare wooden floor under a tall sash window" width="1200" height="800" loading="lazy" />
            {" "}
            <div className="mv__edge" aria-hidden="true" />
            <div className="mv__after">
              <img src="https://images.unsplash.com/photo-1763827513396-5917fc6c84f3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c3VubGl0JTIwbGl2aW5nJTIwcm9vbSUyMG5ldyUyMGhvbWV8ZW58MXwwfHx8MTc5MTQ0Mzc2OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" alt="The new living room with the sofa, chest and lamps already in place" width="1200" height="800" loading="lazy" />
            </div>
            {" "}
            <span className="m-band mv__tag mv__tag--here">Here</span>
            {" "}
            <span className="m-band mv__tag mv__tag--there">There</span>
          </div>
          <h3 className="m-text-5">Marchmont / Morningside</h3>
          <p className="mv__meta m-text-4">Fourth floor · no lift · six hours · crew of three</p>
          <p className="m-text">A tenement top floor to a garden flat, including an oak dresser that came up the stair in 1974 and had not left since.</p>
        </article>
        <article className="mv__card mv__card--2" style={{ '--moves-div-mv-frame-translate-from-2': "90px", '--moves-div-mv-frame-translate-to-2': "-90px" } as CSSProperties}>
          <div className="mv__frame">
            <img src="https://images.unsplash.com/photo-1773625706534-4cfa0e74f229?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bW92aW5nJTIwYm94ZXMlMjBzdGFpcnN8ZW58MXwxfHx8MTc5MTQ0Mzc2Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="Packed cardboard boxes stacked by a window in strong sunlight" width="800" height="1000" loading="lazy" />
            {" "}
            <div className="mv__edge" aria-hidden="true" />
            <div className="mv__after">
              <img src="https://images.unsplash.com/photo-1788823524741-fdb436ca937b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8c3VubGl0JTIwbGl2aW5nJTIwcm9vbSUyMG5ldyUyMGhvbWV8ZW58MXwwfHx8MTc5MTQ0Mzc2OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A glass-fronted black cabinet and a potted olive tree in the new flat" width="800" height="1000" loading="lazy" />
            </div>
            {" "}
            <span className="m-band mv__tag mv__tag--here">Here</span>
            {" "}
            <span className="m-band mv__tag mv__tag--there">There</span>
          </div>
          <h3 className="m-text-5">Leith / Portobello</h3>
          <p className="mv__meta m-text-4">62 boxes · one morning · crew of two</p>
          <p className="m-text">Packed the day before, unpacked the same afternoon, the cabinet glass wrapped pane by pane.</p>
        </article>
        <article className="mv__card mv__card--3" style={{ '--moves-div-mv-frame-translate-from-2': "60px", '--moves-div-mv-frame-translate-to-2': "-60px" } as CSSProperties}>
          <div className="mv__frame">
            <img src="https://images.unsplash.com/photo-1660114382051-d7a12904048e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bW92aW5nJTIwYm94ZXMlMjBzdGFpcnN8ZW58MXwxfHx8MTc5MTQ0Mzc2Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" alt="Furniture wrapped in blankets and film waiting at the foot of a staircase" width="1200" height="800" loading="lazy" />
            {" "}
            <div className="mv__edge" aria-hidden="true" />
            <div className="mv__after">
              <img src="https://images.unsplash.com/photo-1648948303220-8dbdb7d0df65?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHBpYW5vJTIwbW92aW5nfGVufDF8MHx8fDE3OTE0NDM4MTV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" alt="A grand piano settled by the bay window of its new room" width="1200" height="800" loading="lazy" />
            </div>
            {" "}
            <span className="m-band mv__tag mv__tag--here">Here</span>
            {" "}
            <span className="m-band mv__tag mv__tag--there">There</span>
          </div>
          <h3 className="m-text-5">Stockbridge / Bruntsfield</h3>
          <p className="mv__meta m-text-4">Grand piano · two stairs · crew of four</p>
          <p className="m-text">A grand piano down one spiral stair and up another, legs off, lid wrapped, tuned again the following week.</p>
        </article>
      </div>
    </section>
  );
}
