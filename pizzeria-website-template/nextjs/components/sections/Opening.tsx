import type { CSSProperties } from 'react';
import OpeningSection from '@/components/ui/OpeningSection';

/** opening: a red first screen with a two-part heading, a pill photo and rings, then a cream screen with a circular photo window and a first-person statement (animation: scene:opening) */
export default function Opening() {
  return (
    <OpeningSection id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="opening__first">
        <div className="opening__rings" aria-hidden="true">
          <span className="opening__ring">
            <i className="m-ring" />
          </span>
          {" "}
          <span className="opening__ring">
            <i className="m-ring" />
          </span>
          {" "}
          <span className="opening__ring">
            <i className="m-ring" />
          </span>
          {" "}
          <span className="opening__ring">
            <i className="m-ring" />
          </span>
          {" "}
          <span className="opening__ring">
            <i className="m-ring" />
          </span>
          {" "}
          <span className="opening__ring">
            <i className="m-ring" />
          </span>
        </div>
        <h1 className="opening__title" id="opening-title">
          <span className="opening__line opening__line--1 m-text-2" style={{ '--len': "13" } as CSSProperties}>
            <span className="opening__line-in">Pizza for the</span>
          </span>
          {" "}
          <span className="opening__line opening__line--2 m-text-3" style={{ '--len': "11" } as CSSProperties}>
            <span className="opening__line-in">Whole block</span>
          </span>
        </h1>
        <div className="opening__pill" aria-hidden="false">
          <div className="opening__pill-intro">
            <div className="opening__pill-bob">
              <div className="m-pill">
                <img src="https://images.unsplash.com/photo-1651978595416-9956a5fb8f7a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fHBpenphJTIwc2xpY2V8ZW58MXwxfHx8MTc5MTQ0MDc4N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=340&amp;q=60" alt="A hand lifting a slice of pepperoni pizza from the pie, the cheese stretching" width="900" height="1350" fetchPriority="high" />
              </div>
            </div>
          </div>
        </div>
        <div className="opening__foot">
          <p className="opening__intro m-text-4">Since 1994 on the same corner, with the same oven and the same noisy tables. Some things never go out of fashion because they were never a fashion.</p>
          <div className="opening__actions">
            <a className="m-btn-2" href="#pies">
              <span className="m-btn-2__label">See my pies</span>
            </a>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a table</span>
            </a>
          </div>
        </div>
      </div>
      <div className="opening__second" data-ground="light">
        <div className="m-wave opening__wave" aria-hidden="true">
          <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
            <path d="M0 60Q180 8 360 60T720 60T1080 60T1440 60T1800 60T2160 60T2520 60T2880 60V120H0Z" />
          </svg>
        </div>
        <figure className="opening__window">
          <img src="https://images.unsplash.com/photo-1600628421060-939639517883?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZnJpZW5kcyUyMGVhdGluZyUyMHBpenphfGVufDF8MHx8fDE3OTE0NDA4MTJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=970&amp;q=60" alt="Many hands reaching for slices from one big pizza on a shared table" width="1600" height="1067" loading="lazy" />
        </figure>
        <div className="opening__say">
          <p className="m-text-5" data-8b-items=":scope > .m-lift">As you'll see, I'm not <span className="m-lift" style={{ '--i': "0", '--n': "3" } as CSSProperties}>very</span> fancy. I'm <span className="m-lift" style={{ '--i': "1", '--n': "3" } as CSSProperties}>more</span> of a shared-table, extra-napkins <span className="m-lift" style={{ '--i': "2", '--n': "3" } as CSSProperties}>and</span> one-more-slice kind of place.</p>
          <p className="m-text">Thin in the middle, puffed at the edge, eaten with hands. The neighbours have been squeezing round my tables for thirty years, and I like it loud.</p>
          {" "}
          <a className="m-btn" href="#people">
            <span className="m-btn__label">Meet my people</span>
          </a>
        </div>
      </div>
    </OpeningSection>
  );
}
