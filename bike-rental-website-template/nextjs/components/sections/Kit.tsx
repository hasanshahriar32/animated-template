import type { CSSProperties } from 'react';

/** kit: photo and a list of six things included with every hire */
export default function Kit() {
  return (
    <section id="kit" data-8b-section="kit">
      <header className="l-head l-wrap">
        <span className="m-rule" data-8b-motion="rule" data-8b-enter="90%" />
        {" "}
        <div className="l-head__row">
          <h2 className="m-text-3 l-head__title"><span className="m-mark" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%"><span className="m-mark__plus" /></span>In every basket</h2>
          <p className="m-text-4 l-head__note" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">Nothing to add at the counter: every hire leaves the stand with the same six things.</p>
        </div>
      </header>
      <div className="kit__body l-wrap">
        <figure className="kit__photo" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">
          <img src="https://images.unsplash.com/photo-1611485100985-cb332cd79671?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YmljeWNsZSUyMGhlbG1ldCUyMGxvY2t8ZW58MXwwfHx8MTc5MTU2NzYwN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=910&amp;q=60" width="1600" height="1067" alt="A red cycle helmet hung on the handlebars of a silver bike" loading="lazy" />
        </figure>
        <ul className="kit__list" data-8b-items=":scope > li">
          <li className="kit__item" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">
            <h3 className="m-text-6">Helmet</h3>
            <p className="m-text">Three sizes at every stand, fitted before you ride off.</p>
          </li>
          <li className="kit__item" data-8b-motion="rise" style={{ '--rise-delay': "0.08s" } as CSSProperties} data-8b-enter="90%">
            <h3 className="m-text-6">D-lock</h3>
            <p className="m-text">A gold-rated lock with its key on the bike's own ring.</p>
          </li>
          <li className="kit__item" data-8b-motion="rise" style={{ '--rise-delay': "0.16s" } as CSSProperties} data-8b-enter="90%">
            <h3 className="m-text-6">Lights</h3>
            <p className="m-text">Front and back, wired to the battery and on after dusk.</p>
          </li>
          <li className="kit__item" data-8b-motion="rise" style={{ '--rise-delay': "0.24s" } as CSSProperties} data-8b-enter="90%">
            <h3 className="m-text-6">Phone mount</h3>
            <p className="m-text">With the four rides and every stand already loaded.</p>
          </li>
          <li className="kit__item" data-8b-motion="rise" style={{ '--rise-delay': "0.32s" } as CSSProperties} data-8b-enter="90%">
            <h3 className="m-text-6">Pannier</h3>
            <p className="m-text">Twenty waterproof litres for a coat, a picnic or the shopping.</p>
          </li>
          <li className="kit__item" data-8b-motion="rise" style={{ '--rise-delay': "0.4s" } as CSSProperties} data-8b-enter="90%">
            <h3 className="m-text-6">Puncture cover</h3>
            <p className="m-text">Inside the ring road we bring a fresh bike to you within the hour.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
