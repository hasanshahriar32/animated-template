import type { CSSProperties } from 'react';

/** teachers: four teacher stickers behind name bars, each with a hello bubble and a short bio (animation: scene:teachers) */
export default function Teachers() {
  return (
    <section id="teachers" data-8b-section="teachers">
      <div className="l-wrap">
        <div className="te__head">
          <h2 className="m-heading" data-8b-motion="lines" data-8b-enter="90%"><span className="m-heading__line">Who’s talking?</span> <span className="m-heading__line m-heading__accent">Our teachers</span></h2>
          <p className="m-lead">Native speakers who never run out of things to say, and who still remember ordering the wrong thing in somebody else’s language.</p>
        </div>
        <ul className="te__counter" data-8b-items=":scope > li">
          <li className="te__person">
            <div className="te__stage">
              <div className="te__pop">
                <figure className="m-sticker te__photo" style={{ '--sticker-tear': "url(#tear-1-clip)" } as CSSProperties}>
                  <svg className="m-sticker__rim" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                    <use href="#tear-1" />
                  </svg>
                  <img className="m-sticker__img" src="https://images.unsplash.com/photo-1759709867160-6f837fcacc27?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8eW91bmclMjBtYW4lMjBsYXVnaGluZyUyMGhlYWRzaG90fGVufDF8MXx8fDE3OTEzNjU1MTB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Mateo, laughing, in a black T-shirt" width="1600" height="2000" loading="lazy" />
                </figure>
                <p className="m-bubble te__hello">
                  <span className="m-bubble__text" lang="es">¡Hola!</span>
                </p>
              </div>
              <div className="te__bar">
                <h3 className="m-title">Mateo Ruiz</h3>
                <p className="te__lang">Spanish · from Valencia</p>
              </div>
            </div>
            <p className="m-text te__bio">A former radio host. Teaches you to interrupt politely, which in Spain is a real skill.</p>
          </li>
          <li className="te__person">
            <div className="te__stage">
              <div className="te__pop">
                <figure className="m-sticker te__photo" style={{ '--sticker-tear': "url(#tear-2-clip)" } as CSSProperties}>
                  <svg className="m-sticker__rim" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                    <use href="#tear-2" />
                  </svg>
                  <img className="m-sticker__img" src="https://images.unsplash.com/photo-1754653099182-d1ff7b4ded48?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d29tYW4lMjB0YWxraW5nJTIwZ2VzdHVyaW5nJTIwcG9ydHJhaXR8ZW58MXwxfHx8MTc5MTM2NTUwOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Amara in round glasses and a dark blazer, hand on her chest" width="1600" height="2400" loading="lazy" />
                </figure>
                <p className="m-bubble te__hello">
                  <span className="m-bubble__text" lang="fr">Salut&nbsp;!</span>
                </p>
              </div>
              <div className="te__bar">
                <h3 className="m-title">Amara Diallo</h3>
                <p className="te__lang">French · from Lyon</p>
              </div>
            </div>
            <p className="m-text te__bio">Runs the Thursday film night and believes every grammar rule has a better story behind it.</p>
          </li>
          <li className="te__person">
            <div className="te__stage">
              <div className="te__pop">
                <figure className="m-sticker te__photo" style={{ '--sticker-tear': "url(#tear-3-clip)" } as CSSProperties}>
                  <svg className="m-sticker__rim" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                    <use href="#tear-3" />
                  </svg>
                  <img className="m-sticker__img" src="https://images.unsplash.com/photo-1665062173657-3912ae7991e0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8b2xkZXIlMjB3b21hbiUyMHNtaWxpbmclMjBwb3J0cmFpdHxlbnwxfDF8fHwxNzkxMzY1NTEwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Rosa, smiling, in a green blouse" width="1600" height="1988" loading="lazy" />
                </figure>
                <p className="m-bubble te__hello">
                  <span className="m-bubble__text" lang="it">Ciao!</span>
                </p>
              </div>
              <div className="te__bar">
                <h3 className="m-title">Rosa Bellini</h3>
                <p className="te__lang">Italian · from Bologna</p>
              </div>
            </div>
            <p className="m-text te__bio">Thirty years of teaching and a market walk every Saturday. Gestures are part of the syllabus.</p>
          </li>
          <li className="te__person">
            <div className="te__stage">
              <div className="te__pop">
                <figure className="m-sticker te__photo" style={{ '--sticker-tear': "url(#tear-4-clip)" } as CSSProperties}>
                  <svg className="m-sticker__rim" viewBox="0 0 1 1" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                    <use href="#tear-4" />
                  </svg>
                  <img className="m-sticker__img" src="https://images.unsplash.com/photo-1698510047345-ff32de8a3b74?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjJ8fHBlcnNvbiUyMHBvcnRyYWl0JTIwcGxhaW4lMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTEzNjU0OTF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="Rafael, smiling, in front of a white backdrop" width="1600" height="1889" loading="lazy" />
                </figure>
                <p className="m-bubble te__hello">
                  <span className="m-bubble__text" lang="pt">Olá!</span>
                </p>
              </div>
              <div className="te__bar">
                <h3 className="m-title">Rafael Costa</h3>
                <p className="te__lang">Portuguese · from Porto</p>
              </div>
            </div>
            <p className="m-text te__bio">Grew up behind his family’s café counter, which is where he learned that every regular has a story.</p>
          </li>
        </ul>
        <p className="m-lead te__more">Jonas teaches German and Emi teaches Japanese, both on Saturdays.</p>
      </div>
    </section>
  );
}
