import type { CSSProperties } from 'react';

/** opening: two screens: a giant extruded word "oops" over a studio photo with the headline, intro and two buttons, then a statement sheet about the studio (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" className="opening" data-loop="">
      <div className="opening__stage" aria-hidden="true">
        <div className="opening__depth">
          <svg className="xword" viewBox="0 150 1600 720" focusable="false">
            {" "}
            <use className="xword__layer" href="#opening-word" style={{ '--i': "8" } as CSSProperties} />
            {" "}
            <use className="xword__layer" href="#opening-word" style={{ '--i': "7" } as CSSProperties} />
            {" "}
            <use className="xword__layer" href="#opening-word" style={{ '--i': "6" } as CSSProperties} />
            {" "}
            <use className="xword__layer" href="#opening-word" style={{ '--i': "5" } as CSSProperties} />
            {" "}
            <use className="xword__layer" href="#opening-word" style={{ '--i': "4" } as CSSProperties} />
            {" "}
            <use className="xword__layer" href="#opening-word" style={{ '--i': "3" } as CSSProperties} />
            {" "}
            <use className="xword__layer" href="#opening-word" style={{ '--i': "2" } as CSSProperties} />
            {" "}
            <use className="xword__layer" href="#opening-word" style={{ '--i': "1" } as CSSProperties} />
            {" "}
          </svg>
        </div>
        <div className="opening__porthole m-print">
          <img fetchPriority="high" className="m-print__img" src="https://images.unsplash.com/photo-1772745681873-059634c8a98b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cHJpbnQlMjBzdHVkaW8lMjB3b3Jrc2hvcHxlbnwxfDB8fHwxNzkxMjk5MTAwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1067" />
        </div>
        <div className="opening__face">
          <svg className="xword" viewBox="0 150 1600 720" focusable="false">
            {" "}
            <g className="xword__face">
              <text className="xword__text" id="opening-word" x="800" y="610" textAnchor="middle" data-focus="1" style={{ '--len': "4" } as CSSProperties}>oops</text>
            </g>
            {" "}
            <g className="opening__drift">
              <use className="xword__contour opening__contour" href="#opening-word" />
            </g>
            {" "}
          </svg>
          {" "}
          <span className="opening__tag-swing">
            <span className="opening__tag m-text-5">on purpose</span>
          </span>
        </div>
      </div>
      <div className="opening__first">
        <h1 className="m-text-2 opening__title"><span className="opening__line"><span className="opening__line-in">perfect is</span></span> <span className="opening__line"><span className="opening__line-in">not our type</span></span></h1>
        <div className="opening__lift">
          <p className="m-text opening__lead">Misprint is a graphic design studio with a risograph print room behind the desk.</p>
          <div className="opening__actions">
            <a className="m-btn" href="#work">
              <span className="m-btn__label">see the work</span>
            </a>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">start a project</span>
            </a>
          </div>
        </div>
        <p className="m-text-3 opening__corner opening__corner--left">identities, posters, books</p>
        <p className="m-text-3 opening__corner opening__corner--right">rotterdam, since 2014</p>
      </div>
      <div className="opening__second">
        <div className="opening__sheet">
          <p className="m-text-4">We draw identities, posters and books, then pull them through two drums of ink ourselves. Every job leaves the room a little off-register, and impossible to mistake for a template.</p>
          {" "}
          <a className="m-link m-text" href="#method">how we print</a>
        </div>
      </div>
    </section>
  );
}
