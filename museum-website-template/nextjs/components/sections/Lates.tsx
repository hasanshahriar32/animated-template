import type { CSSProperties } from 'react';

/** lates: evening openings: a gallery photo that lights up from grey, a large word and four dated events (animation: scene:lates) */
export default function Lates() {
  return (
    <section id="lates" data-8b-section="lates">
      <figure className="lt-photo">
        <img src="https://images.unsplash.com/photo-1706552604002-f7efaebebca6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8bXVzZXVtJTIwZXZlbmluZyUyMGV2ZW50JTIwcGVvcGxlfGVufDF8MHx8fDE3OTE0NTU4NDZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1280&amp;q=60" alt="Visitors in a dimly lit museum gallery in the evening, glass cases glowing" width="1600" height="1065" loading="lazy" />
      </figure>
      <p className="lt-word m-text-3" style={{ '--len': "5" } as CSSProperties} aria-hidden="true">Lates</p>
      <div className="lt-body">
        <div className="lt-intro">
          <h2 className="m-text-4">After hours, the halls are yours.</h2>
          <p className="m-text">On the first Friday of every month Wrenfield stays open from 18:30 to 22:00: talks under the albatross, a bar in the Hall of Flight and the stores open for drawer tours. £12, members free.</p>
        </div>
        <ol className="lt-list" data-8b-items=":scope > li">
          <li>
            <span className="m-text-2">Friday 6 November</span>
            <h3 className="m-text-4">Glow: a night in the deep halls</h3>
            <p className="m-text">Bioluminescence, with the lights in Tide Line turned off.</p>
            <a className="m-link" href="#contact">
              <span className="m-link__label">Tickets</span>
            </a>
            <span className="lt-rule" aria-hidden="true" />
            <span className="lt-glow" aria-hidden="true" />
          </li>
          <li>
            <span className="m-text-2">Friday 4 December</span>
            <h3 className="m-text-4">The Jackdaw Ball</h3>
            <p className="m-text">The winter late: a band on the landing and the bird drawers open.</p>
            <a className="m-link" href="#contact">
              <span className="m-link__label">Tickets</span>
            </a>
            <span className="lt-rule" aria-hidden="true" />
            <span className="lt-glow" aria-hidden="true" />
          </li>
          <li>
            <span className="m-text-2">Friday 8 January</span>
            <h3 className="m-text-4">Ask a taxidermist</h3>
            <p className="m-text">How animals are prepared for a collection, honestly answered.</p>
            <a className="m-link" href="#contact">
              <span className="m-link__label">Tickets</span>
            </a>
            <span className="lt-rule" aria-hidden="true" />
            <span className="lt-glow" aria-hidden="true" />
          </li>
          <li>
            <span className="m-text-2">Friday 5 February</span>
            <h3 className="m-text-4">Courtship in the drawers</h3>
            <p className="m-text">Plumes, dances and the strange things animals do for love.</p>
            <a className="m-link" href="#contact">
              <span className="m-link__label">Tickets</span>
            </a>
            <span className="lt-rule" aria-hidden="true" />
            <span className="lt-glow" aria-hidden="true" />
          </li>
        </ol>
      </div>
    </section>
  );
}
