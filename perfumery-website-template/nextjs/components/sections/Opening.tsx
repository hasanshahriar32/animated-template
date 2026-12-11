import type { CSSProperties } from 'react';

/** opening: a dark first screen with a split three-line heading, two floating photo cards, an arch window and a button; then a dome of ink rises over it with four numbered strips (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-first" data-loop="">
        <div className="op-card op-card--l">
          <div className="op-card__float">
            <img srcSet="https://images.unsplash.com/photo-1770217535698-dd125e5d36c5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aW5jZW5zZSUyMHNtb2tlJTIwZGFya3xlbnwxfDF8fHwxNzkxNDM5OTM1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=170&q=60 170w, https://images.unsplash.com/photo-1770217535698-dd125e5d36c5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aW5jZW5zZSUyMHNtb2tlJTIwZGFya3xlbnwxfDF8fHwxNzkxNDM5OTM1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60 230w" sizes="(max-width: 767px) 56px, 18vw" src="https://images.unsplash.com/photo-1770217535698-dd125e5d36c5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8aW5jZW5zZSUyMHNtb2tlJTIwZGFya3xlbnwxfDF8fHwxNzkxNDM5OTM1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=230&q=60" width="1600" height="2005" alt="A thread of incense smoke curling upward in the dark" />
          </div>
        </div>
        <div className="op-card op-card--r">
          <div className="op-card__float">
            <img srcSet="https://images.unsplash.com/photo-1718659109023-c752aa52d99e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8amFzbWluZSUyMGZsb3dlcnMlMjBoYXJ2ZXN0fGVufDF8MHx8fDE3OTE0Mzk5OTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=320&q=60 320w, https://images.unsplash.com/photo-1718659109023-c752aa52d99e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8amFzbWluZSUyMGZsb3dlcnMlMjBoYXJ2ZXN0fGVufDF8MHx8fDE3OTE0Mzk5OTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=420&q=60 420w" sizes="(max-width: 767px) 106px, 33vw" src="https://images.unsplash.com/photo-1718659109023-c752aa52d99e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8amFzbWluZSUyMGZsb3dlcnMlMjBoYXJ2ZXN0fGVufDF8MHx8fDE3OTE0Mzk5OTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=420&q=60" width="1600" height="1067" alt="Night jasmine flowering on a dark branch" />
          </div>
        </div>
        <div className="op-arch">
          <div className="op-arch__in">
            <img className="op-arch__img" src="https://images.unsplash.com/photo-1709662217659-c7966220219f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cGVyZnVtZSUyMHRlc3RpbmclMjBzdHJpcHxlbnwxfDF8fHwxNzkxNDM5OTM1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=450&q=60" width="1600" height="2400" alt="A pipette filling a square bottle with amber extrait" fetchPriority="high" />
          </div>
        </div>
        {" "}
        <svg className="op-thread" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path pathLength="1" d="M1180 -20 C 1260 160, 1120 330, 860 390 S 380 420, 300 560 S 520 860, 980 760 S 1500 640, 1460 880" />
        </svg>
        {" "}
        <h1 className="op-title m-text-2" id="opening-title"><span className="op-line op-line--1"><span className="op-line__in">Nose</span></span> <span className="op-line op-line--2"><span className="op-line__in">Before</span></span> <span className="op-line op-line--3"><span className="op-line__in">Name</span></span></h1>
        <p className="op-note op-note--l m-text-4">A blind perfumery<br />for patient noses</p>
        <p className="op-note op-note--r m-text-4">Names withheld<br />until chosen</p>
        <div className="op-act">
          <p className="m-text-3">
            <span style={{ '--m-text-3-i': "0" } as CSSProperties}>Smell first,</span>
            <span style={{ '--m-text-3-i': "1" } as CSSProperties}>choose second,</span>
            <span style={{ '--m-text-3-i': "2" } as CSSProperties}>then see /</span>
          </p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Book a blind session</span>
            <span className="m-btn__dot" aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="op-second">
        <div className="op-dome-wrap" aria-hidden="true">
          <div className="op-dome" />
        </div>
        <div className="op-second__in">
          <div className="op-copy">
            <h2 className="op-copy__title m-text-2">Every scent waits on a paper strip, without a name.</h2>
            <p className="op-copy__text m-text">You smell four strips at a time. No bottles, no prices, no labels on the table. Only once you have chosen by nose do we turn the card and tell you what it is, who made it and where it grew.</p>
            {" "}
            <a className="m-link m-text-4" href="#questions">How a blind session works</a>
          </div>
          <ul className="op-strips" data-8b-items=":scope > li" aria-label="Four strips on the table" data-8b-fixed="4">
            <li className="op-strip" style={{ '--opening-li-op-strip-rotate-from': "-18deg", '--opening-li-op-strip-rotate-from-m': "-13.5deg" } as CSSProperties}>
              <span className="op-strip__word m-text-6">Rain on cut bark</span>
              <span className="op-strip__tag m-text-4">A</span>
            </li>
            <li className="op-strip" style={{ '--opening-li-op-strip-rotate-from': "-6deg", '--opening-li-op-strip-rotate-from-m': "-4.5deg" } as CSSProperties}>
              <span className="op-strip__word m-text-6">A match just struck</span>
              <span className="op-strip__tag m-text-4">B</span>
            </li>
            <li className="op-strip" style={{ '--opening-li-op-strip-rotate-from': "6deg", '--opening-li-op-strip-rotate-from-m': "4.5deg" } as CSSProperties}>
              <span className="op-strip__word m-text-6">Cold iris root</span>
              <span className="op-strip__tag m-text-4">C</span>
            </li>
            <li className="op-strip" style={{ '--opening-li-op-strip-rotate-from': "18deg", '--opening-li-op-strip-rotate-from-m': "13.5deg" } as CSSProperties}>
              <span className="op-strip__word m-text-6">Skin after dark</span>
              <span className="op-strip__tag m-text-4">D</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
