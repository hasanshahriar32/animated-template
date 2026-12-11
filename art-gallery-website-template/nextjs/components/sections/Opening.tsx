import type { CSSProperties } from 'react';
import PausedSection from '@/components/ui/PausedSection';

/** opening: dark screen with the heading "Lights down at nine. Eyes open till two.", intro, Get a pass button, See the season link, three fact cells and five stars (animation: scene:opening) */
export default function Opening() {
  return (
    <PausedSection id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-rail" aria-hidden="true">
        <div className="op-rail__in">
          <p className="m-text-9 op-rail__type" style={{ '--len': "14" } as CSSProperties}>Art after <span className="m-text-9__b">dark</span></p>
        </div>
      </div>
      <div className="op-s2" id="tonight">
        <div className="op-s2__ground" aria-hidden="true" />
        <div className="op-glow" aria-hidden="true">
          <div className="op-glow__light" />
        </div>
        <div className="op-stars" aria-hidden="true" data-8b-fixed="5" data-8b-items=":scope > .op-star">
          <span className="op-star">
            <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
              <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
            </svg>
          </span>
          {" "}
          <span className="op-star">
            <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
              <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
            </svg>
          </span>
          {" "}
          <span className="op-star">
            <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
              <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
            </svg>
          </span>
          {" "}
          <span className="op-star">
            <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
              <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
            </svg>
          </span>
          {" "}
          <span className="op-star">
            <svg className="m-star" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 0l.8 11.2L24 12l-11.2.8L12 24l-.8-11.2L0 12l11.2-.8z" />
              <path d="M3.5 3.5l8.9 7.6 8.1-7.6-7.6 8.9 7.6 8.1-8.9-7.6-8.1 7.6 7.6-8.9z" />
            </svg>
          </span>
        </div>
        <h1 className="m-text-4 op-s2__title" id="opening-title"><span className="m-text-4__ln">Lights down at nine.</span> <span className="m-text-4__ln m-text-4__b">Eyes open till two.</span></h1>
        <div className="op-s2__text">
          <p className="m-text">Nocturna is a kunsthalle that keeps night hours. Four rooms, a projection hall and a walled garden open when the city's museums close, and stay open while you still want to look.</p>
          {" "}
          <a className="m-btn-2" href="#pass">
            <span className="m-btn-2__label">Get a pass</span>
            <span className="m-btn-2__icon" aria-hidden="true">→</span>
          </a>
          {" "}
          <a className="m-link" href="#programme">
            <span className="m-link__label">See the season</span>
            <svg className="m-link__icon" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M13 3 3 13M3 5.5V13h7.5" />
            </svg>
          </a>
        </div>
        <dl className="op-facts" data-8b-items=":scope > .op-fact">
          <div className="op-fact">
            <dt className="m-text-5">Thursday – Sunday</dt>
            <dd className="m-text-6">21:00 – 02:00</dd>
          </div>
          <div className="op-fact">
            <dt className="m-text-5">Every Friday</dt>
            <dd className="m-text-6">Midnight screening</dd>
          </div>
          <div className="op-fact">
            <dt className="m-text-5">Before 22:00</dt>
            <dd className="m-text-6">Free entry</dd>
          </div>
        </dl>
      </div>
    </PausedSection>
  );
}
