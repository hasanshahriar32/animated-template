/** details: a sticky heading beside four photo cards that stack like folded laundry (animation: scene:details) */
export default function Details() {
  return (
    <section id="details" data-8b-section="details">
      <div className="wrap details__grid">
        <div className="details__head">
          <h2 className="m-text-3">Little things, every visit.</h2>
          <p className="m-text-4">Nobody books a cleaner for these. They are why people keep the same one for years.</p>
        </div>
        <ol className="details__stack" data-8b-items="" data-8b-fixed="4">
          <li className="details__card m-surface">
            <figure>
              <img src="https://images.unsplash.com/photo-1592133308400-19f5da311e91?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d2hpdGUlMjBiZWQlMjBtYWRlJTIwcGlsbG93c3xlbnwxfDJ8fHwxNzkxNDQzOTg5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Crisp white pillows and sheets on a freshly made bed" width="600" height="600" loading="lazy" />
            </figure>
            <div className="details__card-copy">
              <h3 className="m-text-5">Beds made tight</h3>
              <p className="m-text">Fresh linen on, corners folded flat, pillows plumped and squared to the headboard.</p>
            </div>
          </li>
          <li className="details__card m-surface">
            <figure>
              <img src="https://images.unsplash.com/photo-1765516469361-f4bd614fa926?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZGlzaCUyMGJydXNofGVufDF8Mnx8fDE3OTE0NDM5MTR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="A glass holding a folded dish cloth beside a wooden dish brush" width="600" height="600" loading="lazy" />
            </figure>
            <div className="details__card-copy">
              <h3 className="m-text-5">Sinks left dry</h3>
              <p className="m-text">Every sink and tap gets a last pass with a dry cloth, so you come home to shine, not water spots.</p>
            </div>
          </li>
          <li className="details__card m-surface">
            <figure>
              <img src="https://images.unsplash.com/photo-1737092686689-acf6fcc7d63c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c3RhY2slMjBvZiUyMHRvd2Vsc3xlbnwxfDJ8fHwxNzkxNDQzOTEzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="A stack of folded towels in pastel colours" width="600" height="600" loading="lazy" />
            </figure>
            <div className="details__card-copy">
              <h3 className="m-text-5">Towels in thirds</h3>
              <p className="m-text">Folded the same way every time, so the cupboard looks like yours, only calmer.</p>
            </div>
          </li>
          <li className="details__card m-surface">
            <figure>
              <img src="https://images.unsplash.com/photo-1578058516247-590da44604ba?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aGFuZHdyaXR0ZW4lMjBub3RlJTIwb24lMjB0YWJsZXxlbnwxfDJ8fHwxNzkxNDQzOTkyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="A handwritten note on a table beside a teal mug and yellow flowers" width="600" height="600" loading="lazy" />
            </figure>
            <div className="details__card-copy">
              <h3 className="m-text-5">A note on the counter</h3>
              <p className="m-text">What we did and what we noticed: a loose hinge, a bulb gone, a plant that looked thirsty.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
