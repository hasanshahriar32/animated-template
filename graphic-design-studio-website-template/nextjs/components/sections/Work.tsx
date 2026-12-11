import type { CSSProperties } from 'react';

/** work: pinned horizontal row: a heading and five job cards with prints and a closing note with a button (animation: scene:work) */
export default function Work() {
  return (
    <section id="work" data-8b-section="work" className="work">
      <div className="work__pin">
        <div className="work__viewport">
          <ol className="work__track" data-8b-items=":scope > .work__item">
            <li className="work__head">
              <h2 className="m-text-2 work__title" data-8b-motion="register">fresh off the drum</h2>
              <p className="m-text work__intro">Five recent jobs, each designed here and printed, at least in part, on our own two drums.</p>
            </li>
            <li className="work__item">
              <article className="work__card">
                <div className="work__frame" style={{ '--ratio': "4/5" } as CSSProperties}>
                  <div className="work__plate" aria-hidden="true" />
                  <div className="m-print work__print">
                    <img className="m-print__img" src="https://images.unsplash.com/photo-1705147219653-e93f2f7233cb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHBvc3RlciUyMGRlc2lnbiUyMHByaW50fGVufDF8MXx8fDE3OTEyOTkxMzF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="One text poster pasted nine times in a grid on a glass wall" width="1600" height="2400" loading="lazy" />
                  </div>
                </div>
                <div className="work__meta">
                  <h3 className="m-text-6">low tide jazz</h3>
                  <p className="m-text-3">season posters, 2025</p>
                </div>
              </article>
            </li>
            <li className="work__item">
              <article className="work__card">
                <div className="work__frame" style={{ '--ratio': "4/5" } as CSSProperties}>
                  <div className="work__plate" aria-hidden="true" />
                  <div className="m-print work__print">
                    <img className="m-print__img" src="https://images.unsplash.com/photo-1780660231448-7f0aa4d236e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHBhcGVyJTIwYmFnJTIwcGFja2FnaW5nfGVufDF8MXx8fDE3OTEyOTkxNzV8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="Brown paper bags with printed labels heaped on a counter" width="1600" height="2397" loading="lazy" />
                  </div>
                </div>
                <div className="work__meta">
                  <h3 className="m-text-6">harbour bakery</h3>
                  <p className="m-text-3">identity and bags, 2025</p>
                </div>
              </article>
            </li>
            <li className="work__item">
              <article className="work__card">
                <div className="work__frame" style={{ '--ratio': "3/2" } as CSSProperties}>
                  <div className="work__plate" aria-hidden="true" />
                  <div className="m-print work__print">
                    <img className="m-print__img" src="https://images.unsplash.com/photo-1667644836407-8aa34379010c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cHJpbnRlZCUyMGJvb2slMjBwYWdlc3xlbnwxfDB8fHwxNzkxMjk5MTEzfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" alt="An open book with its pages fanning up" width="1600" height="1067" loading="lazy" />
                  </div>
                </div>
                <div className="work__meta">
                  <h3 className="m-text-6">atlas of small rivers</h3>
                  <p className="m-text-3">book, 240 pages, 2024</p>
                </div>
              </article>
            </li>
            <li className="work__item">
              <article className="work__card">
                <div className="work__frame" style={{ '--ratio': "4/5" } as CSSProperties}>
                  <div className="work__plate" aria-hidden="true" />
                  <div className="m-print work__print">
                    <img className="m-print__img" src="https://images.unsplash.com/photo-1787022047287-4cb6a502d3bd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3RvcmVmcm9udCUyMHNpZ24lMjBsZXR0ZXJpbmd8ZW58MXwxfHx8MTc5MTI5OTE4Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="A painted metal shop sign with big script lettering seen from below" width="1600" height="2400" loading="lazy" />
                  </div>
                </div>
                <div className="work__meta">
                  <h3 className="m-text-6">vintage row</h3>
                  <p className="m-text-3">storefront lettering, 2024</p>
                </div>
              </article>
            </li>
            <li className="work__item">
              <article className="work__card">
                <div className="work__frame" style={{ '--ratio': "3/2" } as CSSProperties}>
                  <div className="work__plate" aria-hidden="true" />
                  <div className="m-print work__print">
                    <img className="m-print__img" src="https://images.unsplash.com/photo-1780536890847-f94c7f3fc410?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cGFwZXIlMjBzdGFjayUyMHByaW50c3xlbnwxfDB8fHwxNzkxMjk5MTE0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=700&amp;q=60" alt="A loose stack of black and white postcards of trees by the water" width="1600" height="1067" loading="lazy" />
                  </div>
                </div>
                <div className="work__meta">
                  <h3 className="m-text-6">coastline cards</h3>
                  <p className="m-text-3">postcard set, 2023</p>
                </div>
              </article>
            </li>
            <li className="work__end">
              <p className="m-text-4">Forty more jobs live in the archive drawer, most of them still smelling of ink.</p>
              {" "}
              <a className="m-btn-2" href="#contact">
                <span className="m-btn-2__label">ask for the archive</span>
              </a>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
