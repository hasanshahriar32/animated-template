import type { CSSProperties } from 'react';

/** field: fieldwork: a photo under a lens, text and three research projects */
export default function Field() {
  return (
    <section id="field" data-8b-section="field">
      <span className="fd-glyph fd-glyph--1 m-glyph" aria-hidden="true" data-8b-motion="drift" data-rate="1.2" style={{ '--drift-translate-y-from': "132px", '--drift-rotate-from': "-19.2deg" } as CSSProperties}>+</span>
      {" "}
      <span className="fd-glyph fd-glyph--2 m-glyph" aria-hidden="true" data-8b-motion="drift" data-rate=".8" style={{ '--drift-translate-y-from': "88px", '--drift-rotate-from': "-12.8deg" } as CSSProperties}>≈</span>
      {" "}
      <div className="fd-grid">
        <figure className="fd-photo m-lens" data-8b-motion="lens">
          <img className="m-lens__ink" src="https://images.unsplash.com/photo-1679305920221-30b5516ca072?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8YmlvbG9naXN0JTIwZmllbGR3b3JrfGVufDF8MHx8fDE3OTE0NTU2MDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" alt="A researcher in a headscarf writing on a clipboard among tall plants" width="1600" height="1067" loading="lazy" />
          <span className="m-lens__lens" aria-hidden="true">
            <img src="https://images.unsplash.com/photo-1679305920221-30b5516ca072?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8YmlvbG9naXN0JTIwZmllbGR3b3JrfGVufDF8MHx8fDE3OTE0NTU2MDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
          </span>
        </figure>
        <div className="fd-text">
          <h2 className="m-text-4"><span className="m-stroke" aria-hidden="true" data-8b-motion="stroke" />A third of the year, our curators are out there.</h2>
          <p className="m-text">Wrenfield still collects: under licence, in small numbers, with the place and the hour written down. What our 38 scientists bring back goes into the drawers, and into the papers that show how the county is changing.</p>
          <ul className="fd-list">
            <li>
              <h3 className="m-text-4">Chalk-stream mayflies</h3>
              <p className="m-text">River Wend, 2024 to 2027: counting each spring’s hatch against a survey made in 1931.</p>
            </li>
            <li>
              <h3 className="m-text-4">Shingle beetles</h3>
              <p className="m-text">Kingsbridge Bay, every April since 2011, on the same forty metres of beach.</p>
            </li>
            <li>
              <h3 className="m-text-4">The moor plots, again</h3>
              <p className="m-text">Hartmoor: re-surveying, square by square, the plant plots a vicar pegged out in 1912.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
