import type { CSSProperties } from 'react';

/** membership: dark photo ground with a giant word and three numbered steps to a library card (animation: scene:join) */
export default function Join() {
  return (
    <section id="join" data-8b-section="membership" aria-labelledby="join-title">
      <div className="jn-stage">
        <div className="jn-ground">
          <img src="https://images.unsplash.com/photo-1627212083263-6c4398fb3201?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bW9kZXJuJTIwbGlicmFyeSUyMGludGVyaW9yJTIwY29uY3JldGV8ZW58MXwwfHx8MTc5MTQ2MjY5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="7087" height="4707" loading="lazy" />
        </div>
        <div className="jn-word">
          <p className="m-text-6" style={{ '--len': "7" } as CSSProperties} data-8b-motion="focus" aria-hidden="true">Join in</p>
        </div>
        <div className="jn-body l-grid">
          <div className="jn-text">
            <h2 className="m-text-2" id="join-title">A card is free for anyone who <span className="m-mark-2" data-8b-motion="mark">lives, works or studies</span> in the city.</h2>
            <p className="m-text">It takes four minutes at any desk, or two online. Children get their own card from birth; visitors can borrow e-books on a temporary one.</p>
            {" "}
            <a className="m-btn" href="#visit">
              <span className="m-btn__label">Join online</span>
              <svg className="m-btn__arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
          <ol className="jn-cards" data-8b-items="" data-8b-fixed="3">
            <li className="jn-card m-surface" style={{ '--join-li-jn-card-translate-from': "-36px", '--join-li-jn-card-rotate-from': "-9deg" } as CSSProperties}>
              <p className="jn-card__top">
                <span className="jn-card__kind m-text-4">Bring</span>
                <span className="jn-card__num">01</span>
              </p>
              <p className="m-text-3">Something with your address on it.</p>
              <p className="m-text">A letter, a bill or a tenancy agreement from the last three months. A phone screen is fine.</p>
            </li>
            <li className="jn-card m-surface" style={{ '--join-li-jn-card-translate-from': "36px", '--join-li-jn-card-rotate-from': "9deg" } as CSSProperties}>
              <p className="jn-card__top">
                <span className="jn-card__kind m-text-4">Choose</span>
                <span className="jn-card__num">02</span>
              </p>
              <p className="m-text-3">A four-digit PIN.</p>
              <p className="m-text">It opens the self-service machines, the e-book app and the Makers’ Lab door after hours.</p>
            </li>
            <li className="jn-card m-surface" style={{ '--join-li-jn-card-translate-from': "-36px", '--join-li-jn-card-rotate-from': "-9deg" } as CSSProperties}>
              <p className="jn-card__top">
                <span className="jn-card__kind m-text-4">Borrow</span>
                <span className="jn-card__num">03</span>
              </p>
              <p className="m-text-3">Up to thirty things at once.</p>
              <p className="m-text">Books for four weeks, objects for one to four, renewed online up to five times. No late fees.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
