import type { CSSProperties } from 'react';

/** languages: first screen: h1 "Eight languages, one front door", a short paragraph with a button, and a pinned sideways track of eight language panels with a greeting, a name, days and levels (animation: scene:languages-track) */
export default function Languages() {
  return (
    <section id="languages" data-8b-section="languages" aria-labelledby="languages-title">
      <div className="lg-stage">
        <div className="wrap lg-head">
          <h1 className="m-text-3" id="languages-title">Eight languages, one front door</h1>
          <div className="lg-lead">
            <p className="m-text">Every language runs on weekday evenings, in the school and online. Start from nothing or from rusty, and come back for a second one.</p>
            {" "}
            <a className="m-btn" href="#trial">
              <span className="m-btn__label">Book a free class</span>
              <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </div>
        <div className="lg-viewport">
          <ul className="lg-track" data-8b-items=":scope > .lg-panel">
            <li className="lg-panel">
              <p className="m-text-8 lg-greet" lang="es" style={{ '--len': "6" } as CSSProperties}>¡Hola!</p>
              <h3 className="m-text-6">Spanish</h3>
              <p className="m-text-4">Mon and Wed, 18:30 and 20:00</p>
              <p className="m-text-4">A1 to C1, online too</p>
              {" "}
              <span className="m-shape-2 lg-shape lg-shape--a" aria-hidden="true" />
              <span className="m-shape-4 lg-shape lg-shape--b" aria-hidden="true" />
            </li>
            <li className="lg-panel">
              <p className="m-text-8 lg-greet" lang="fr" style={{ '--len': "8" } as CSSProperties}>Bonjour!</p>
              <h3 className="m-text-6">French</h3>
              <p className="m-text-4">Tue and Thu, 18:30 and 20:00</p>
              <p className="m-text-4">A1 to C1, online too</p>
              {" "}
              <svg className="m-shape-3 lg-shape lg-shape--a" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#shape-scallop" />
              </svg>
              <span className="m-shape lg-shape lg-shape--b" aria-hidden="true" />
            </li>
            <li className="lg-panel">
              <p className="m-text-8 lg-greet" lang="it" style={{ '--len': "5" } as CSSProperties}>Ciao!</p>
              <h3 className="m-text-6">Italian</h3>
              <p className="m-text-4">Mon and Wed, 18:30</p>
              <p className="m-text-4">A1 to B2</p>
              {" "}
              <span className="m-shape-6 lg-shape lg-shape--a" aria-hidden="true" />
              <span className="m-shape-5 lg-shape lg-shape--b" aria-hidden="true" />
            </li>
            <li className="lg-panel">
              <p className="m-text-8 lg-greet" lang="de" style={{ '--len': "6" } as CSSProperties}>Hallo!</p>
              <h3 className="m-text-6">German</h3>
              <p className="m-text-4">Tue and Thu, 20:00</p>
              <p className="m-text-4">A1 to B2</p>
              {" "}
              <span className="m-shape lg-shape lg-shape--a" aria-hidden="true" />
              <span className="m-shape-4 lg-shape lg-shape--b" aria-hidden="true" />
            </li>
            <li className="lg-panel">
              <p className="m-text-8 lg-greet" lang="pt" style={{ '--len': "4" } as CSSProperties}>Olá!</p>
              <h3 className="m-text-6">Portuguese</h3>
              <p className="m-text-4">Mon and Thu, 18:30</p>
              <p className="m-text-4">A1 to B2</p>
              {" "}
              <span className="m-shape-2 lg-shape lg-shape--a" aria-hidden="true" />
              <span className="m-shape-5 lg-shape lg-shape--b" aria-hidden="true" />
            </li>
            <li className="lg-panel">
              <p className="m-text-8 lg-greet" lang="ja-Latn" style={{ '--len': "11" } as CSSProperties}>Konnichiwa!</p>
              <h3 className="m-text-6">Japanese</h3>
              <p className="m-text-4">Tue and Thu, 18:30</p>
              <p className="m-text-4">A1 to B1</p>
              {" "}
              <svg className="m-shape-3 lg-shape lg-shape--a" viewBox="0 0 100 100" aria-hidden="true">
                <use href="#shape-scallop" />
              </svg>
              <span className="m-shape-4 lg-shape lg-shape--b" aria-hidden="true" />
            </li>
            <li className="lg-panel">
              <p className="m-text-8 lg-greet" lang="ko-Latn" style={{ '--len': "9" } as CSSProperties}>Annyeong!</p>
              <h3 className="m-text-6">Korean</h3>
              <p className="m-text-4">Wed, 18:30 and 20:00</p>
              <p className="m-text-4">A1 to B1</p>
              {" "}
              <span className="m-shape-6 lg-shape lg-shape--a" aria-hidden="true" />
              <span className="m-shape lg-shape lg-shape--b" aria-hidden="true" />
            </li>
            <li className="lg-panel">
              <p className="m-text-8 lg-greet" lang="ar-Latn" style={{ '--len': "8" } as CSSProperties}>Marhaba!</p>
              <h3 className="m-text-6">Arabic</h3>
              <p className="m-text-4">Mon and Wed, 20:00</p>
              <p className="m-text-4">A1 to B1</p>
              {" "}
              <span className="m-shape-2 lg-shape lg-shape--a" aria-hidden="true" />
              <span className="m-shape-4 lg-shape lg-shape--b" aria-hidden="true" />
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
