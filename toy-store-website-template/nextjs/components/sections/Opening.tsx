import type { CSSProperties } from 'react';

/** opening: one held screen: the shop's promise, a lead and two links beside a 3 by 3 photo puzzle that solves itself as you scroll (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-stage">
        <div className="op-two">
          <div className="op-two__text m-surface-3">
            <svg className="op-two__burst" viewBox="0 0 200 200" aria-hidden="true">
              <polygon fill="currentColor" points="100.0,0.0 117.9,44.8 158.8,19.1 146.9,65.9 195.1,69.1 158.0,100.0 195.1,130.9 146.9,134.1 158.8,180.9 117.9,155.2 100.0,200.0 82.1,155.2 41.2,180.9 53.1,134.1 4.9,130.9 42.0,100.0 4.9,69.1 53.1,65.9 41.2,19.1 82.1,44.8" />
            </svg>
            {" "}
            <h1 id="opening-title" className="m-text-3 op-two__title">No toy gets a shelf until a kid has tried to break it.</h1>
            <p className="m-text-4 op-two__lead">Every month a squad of kids from the streets around the shop takes new toys home. If a toy bores them, snaps, or vanishes under the sofa within a week, it never reaches our shelves.</p>
            <div className="op-two__cta">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">
                  <span className="m-btn__text">Plan a visit</span>
                </span>
              </a>
              <a className="m-link" href="#squad">Meet the Test Squad</a>
            </div>
          </div>
          <div className="op-board-frame">
            <div className="op-board" data-8b-items=":scope > .op-tile" data-8b-fixed="9">
              <div className="op-tile" style={{ '--c': "0", '--r': "0" } as CSSProperties}>
                <img fetchPriority="high" src="https://images.unsplash.com/photo-1690145150475-3ce6bc09e4bb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="A girl laughing as she climbs over a railing, her hand reaching out" width="4160" height="6240" />
              </div>
              <div className="op-tile" style={{ '--c': "1", '--r': "0" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1690145150475-3ce6bc09e4bb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="" width="4160" height="6240" />
              </div>
              <div className="op-tile" style={{ '--c': "2", '--r': "0" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1690145150475-3ce6bc09e4bb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="" width="4160" height="6240" />
              </div>
              <div className="op-tile" style={{ '--c': "0", '--r': "1" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1690145150475-3ce6bc09e4bb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="" width="4160" height="6240" />
              </div>
              <div className="op-tile" style={{ '--c': "1", '--r': "1" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1690145150475-3ce6bc09e4bb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="" width="4160" height="6240" />
              </div>
              <div className="op-tile" style={{ '--c': "2", '--r': "1" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1690145150475-3ce6bc09e4bb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="" width="4160" height="6240" />
              </div>
              <div className="op-tile" style={{ '--c': "0", '--r': "2" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1690145150475-3ce6bc09e4bb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="" width="4160" height="6240" />
              </div>
              <div className="op-tile" style={{ '--c': "1", '--r': "2" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1690145150475-3ce6bc09e4bb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="" width="4160" height="6240" />
              </div>
              <div className="op-tile op-tile--last" style={{ '--c': "2", '--r': "2" } as CSSProperties}>
                <img src="https://images.unsplash.com/photo-1690145150475-3ce6bc09e4bb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8a2lkJTIwbGF1Z2hpbmclMjBwbGF5aW5nfGVufDF8MXx8fDE3OTE0MTQ0NzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="" width="4160" height="6240" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
