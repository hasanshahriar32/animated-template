import type { CSSProperties } from 'react';

/** opening: two screens: an intro line and five loose photo leaves behind a giant wordmark, then a pinned manifesto and two short paragraphs (animation: scene:gathering) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op__first">
        <p className="op__intro"><strong>Octavo®</strong> — an independent publisher of novels, essays and poems, in English and in translation. Six books a year, printed in Yorkshire, sewn to lie open and made to be lent.</p>
        <div className="op__leaves" data-8b-items="">
          <figure className="op__leaf">
            <div className="op__deal">
              <div className="op__tilt">
                <img fetchPriority="high" src="https://images.unsplash.com/photo-1675126217708-9f7947119413?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bGV0dGVycHJlc3MlMjB0eXBlfGVufDF8MXx8fDE3OTE0NzE0MTJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" width="2040" height="3059" alt="Loose metal type heaped in a printer's tray" />
              </div>
            </div>
          </figure>
          <figure className="op__leaf">
            <div className="op__deal">
              <div className="op__tilt">
                <img src="https://images.unsplash.com/photo-1660593089590-655831b1dda3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Ym9va2JpbmRpbmd8ZW58MXwxfHx8MTc5MTQ3MTQzN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=510&q=60" width="2667" height="4000" alt="A tall stack of books seen from the side, pale page edges up" />
              </div>
            </div>
          </figure>
          <figure className="op__leaf">
            <div className="op__deal">
              <div className="op__tilt">
                <img src="https://images.unsplash.com/photo-1761498186739-90a020de29a4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8Ym9va2JpbmRpbmd8ZW58MXwxfHx8MTc5MTQ3MTQzN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=480&q=60" width="2902" height="4352" alt="Marbled endpaper combed in ochre, violet and blue" />
              </div>
            </div>
          </figure>
          <figure className="op__leaf">
            <div className="op__deal">
              <div className="op__tilt">
                <img src="https://images.unsplash.com/photo-1779398411387-2033fa6a2533?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d29tYW4lMjByZWFkaW5nJTIwYm9vayUyMG9yYW5nZXxlbnwxfDF8fHwxNzkxNDcxNDA4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=470&q=60" width="4289" height="5361" alt="A reader in a pink hat curled up in an armchair with an open book" />
              </div>
            </div>
          </figure>
          <figure className="op__leaf">
            <div className="op__deal">
              <div className="op__tilt">
                <img src="https://images.unsplash.com/photo-1783800968946-042234804ef3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d29tYW4lMjByZWFkaW5nJTIwYm9vayUyMG9yYW5nZXxlbnwxfDF8fHwxNzkxNDcxNDA4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" width="4000" height="6000" alt="A woman reading between bright red bookshelves" />
              </div>
            </div>
          </figure>
        </div>
        <h1 className="op__mark m-text-7" style={{ '--len': "7" } as CSSProperties}>
          <span className="op__mark-in">Octavo®</span>
        </h1>
        <div className="op__meta">
          <p className="m-text-4">Sheffield, UK — since 2013</p>
          <div className="op__actions">
            <a className="m-btn" href="#list">
              <span className="m-btn__label">See the spring list</span>
              <svg className="m-btn__icon" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </a>
            {" "}
            <a className="m-link" href="#path">Send us your pages</a>
          </div>
        </div>
      </div>
      <div className="op__second">
        <div className="op__hold">
          <p className="op__manifesto m-text-2" data-8b-split="words">Octavo gathers loose pages into books, turning manuscripts into objects and strangers into readers.</p>
          <div className="op__body">
            <p>We are four people in a former cutlery works in Kelham Island. We read every manuscript that reaches us, publish six of them a year and keep every one of them in print.</p>
            <p>A book with us is a slow thing: a year of editing in the margins, a cover set by hand, sections sewn so the spine never cracks. Then it goes out to the bookshops that have stood by us from the start.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
