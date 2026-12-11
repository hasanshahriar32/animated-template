import type { CSSProperties } from 'react';

/** pass: three passes with price, three included items and a button each: One Night, Night Pass, Patron (animation: scene:pass) */
export default function Pass() {
  return (
    <section id="pass" data-8b-section="pass" aria-labelledby="pass-title">
      <div className="ps-head">
        <div className="ps-head__aside">
          <p className="m-text-5">Tickets and passes</p>
        </div>
        <div className="ps-head__main">
          <h2 className="m-text-4" id="pass-title" data-8b-motion="rise"><span className="m-text-4__ln">One evening,</span> <span className="m-text-4__ln m-text-4__b">or every one</span></h2>
          <p className="m-text">Entry is free before 22:00. After that, come for a night or carry the Night Pass and stop thinking about tickets until spring.</p>
        </div>
      </div>
      <div className="ps-row" data-8b-items=":scope > .ps-card" data-8b-fixed="3">
        <article className="m-surface ps-card" style={{ '--pass-article-m-surface-translate-from': "108.812%", '--pass-article-m-surface-translate-from-2': "0px", '--pass-article-m-surface-rotate-from': "-7deg" } as CSSProperties}>
          <h3 className="m-text-6">One Night</h3>
          <p className="ps-price">
            <span className="m-text-6">€14</span>
            <span className="m-text">a visit</span>
          </p>
          <ul className="ps-list m-text">
            <li>
              <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
                <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
              </svg>
              <span>All four rooms until 02:00</span>
            </li>
            <li>
              <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
                <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
              </svg>
              <span>A seat at the Friday screening, if one is free</span>
            </li>
            <li>
              <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
                <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
              </svg>
              <span>The garden bar</span>
            </li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Buy a ticket</span>
          </a>
        </article>
        <article className="m-surface-2 ps-card" style={{ '--pass-article-m-surface-translate-from': "0px", '--pass-article-m-surface-translate-from-2': "10px", '--pass-article-m-surface-rotate-from': "3deg" } as CSSProperties}>
          <h3 className="m-text-6">Night Pass</h3>
          <p className="ps-price">
            <span className="m-text-6">€12</span>
            <span className="m-text">a month</span>
          </p>
          <ul className="ps-list m-text">
            <li>
              <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
                <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
              </svg>
              <span>Every night, Thursday to Sunday</span>
            </li>
            <li>
              <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
                <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
              </svg>
              <span>A reserved seat at every screening</span>
            </li>
            <li>
              <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
                <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
              </svg>
              <span>One guest each month</span>
            </li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Join</span>
          </a>
        </article>
        <article className="m-surface-3 ps-card" style={{ '--pass-article-m-surface-translate-from': "-108.55%", '--pass-article-m-surface-translate-from-2': "20px", '--pass-article-m-surface-rotate-from': "9deg" } as CSSProperties}>
          <h3 className="m-text-6">Patron</h3>
          <p className="ps-price">
            <span className="m-text-6">€40</span>
            <span className="m-text">a month</span>
          </p>
          <ul className="ps-list m-text">
            <li>
              <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
                <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
              </svg>
              <span>Everything in the Night Pass</span>
            </li>
            <li>
              <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
                <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
              </svg>
              <span>Walks in the dark with the curators</span>
            </li>
            <li>
              <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
                <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
              </svg>
              <span>Studio evenings with the residents</span>
            </li>
          </ul>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Become a patron</span>
          </a>
        </article>
      </div>
    </section>
  );
}
