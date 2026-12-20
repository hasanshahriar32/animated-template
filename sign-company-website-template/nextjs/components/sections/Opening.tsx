import type { CSSProperties } from 'react';

/** opening: two screens: the wordmark Hettie Pellow Letters over a faded window photo, then an oxblood screen with portrait, round greeting and an intro (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening">
      <div className="op-first">
        <div className="op-stage">
          <div className="op-panel" aria-hidden="true">
            <div className="op-drift">
              <img fetchPriority="high" className="op-photo" src="https://images.unsplash.com/photo-1759375290556-fa8d966b35f0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c2hvcCUyMHdpbmRvdyUyMGdvbGQlMjBsZXR0ZXJpbmd8ZW58MXwxfHx8MTc5MTU1OTc2Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=980&amp;q=60" alt="" width="1600" height="2446" />
            </div>
          </div>
          <div className="op-lockup">
            <h1 className="op-title">
              <span className="op-name m-text-4">Hettie</span>
              {" "}
              <span className="op-line m-text-2" style={{ '--len': "6" } as CSSProperties}>Pellow</span>
              {" "}
              <span className="op-line m-text-2" style={{ '--len': "7" } as CSSProperties}>Letters</span>
            </h1>
            <p className="op-tag m-text">Hand-painted signs, gold leaf on glass and calligraphy, from a small studio in Hastings Old Town.</p>
            <div className="op-actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Commission a sign</span>
              </a>
              {" "}
              <a className="m-btn-2" href="#work">
                <span className="m-btn__label">See the work</span>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="op-second">
        <div className="op-card">
          <figure className="op-portrait m-photo">
            <img loading="lazy" src="https://images.unsplash.com/photo-1559451771-048f18e7667a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c2lnbiUyMHBhaW50ZXJ8ZW58MXwwfHx8MTc5MTU1Njk2Nnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=860&amp;q=60" alt="Hettie in a straw hat painting a long leaf onto a white wall with a fine brush" width="1600" height="1067" />
          </figure>
          <p className="op-badge m-text-6">Hello!</p>
        </div>
        <div className="op-intro">
          <p className="m-text-5">I'm Hettie. For fourteen years I've painted fascias, gilded shop windows and written names on paper for people who would rather have letters made by a hand than cut by a plotter. Every job starts with a pencil, a chalk line and a long look at the street it will face.</p>
          <hr className="op-rule" />
          {" "}
          <a className="m-link m-text-7" href="#studio">Visit the studio</a>
        </div>
      </div>
    </section>
  );
}
