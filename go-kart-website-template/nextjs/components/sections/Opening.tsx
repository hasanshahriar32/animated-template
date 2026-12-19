import type { CSSProperties } from 'react';

/** opening: full-screen helmet photo with an acid yellow wedge, the headline, intro, rating line and buttons, then a stadium window with a statement (demo: arrive and drive session) (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op__track">
        <div className="op__stage">
          <div className="op__frame">
            <div className="op__intro">
              <img className="op__photo" src="https://images.unsplash.com/photo-1544824310-c641a796dcff?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHJhY2luZyUyMGRyaXZlciUyMGhlbG1ldCUyMHBvcnRyYWl0fGVufDF8MHx8fDE3OTE0NjY1NjZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A driver's eyes framed by the open visor of a racing helmet" width="2768" height="1848" fetchPriority="high" />
            </div>
            <div className="op__wedgewrap" aria-hidden="true">
              <div className="op__wedge" />
            </div>
          </div>
        </div>
      </div>
      <div className="op__first">
        <div className="op__bottom">
          <h1 className="op__title m-text-2" id="opening-title">
            <span className="op__l1" style={{ '--len': "10" } as CSSProperties}>Arrive and</span>
            <span className="op__l2" style={{ '--len': "5" } as CSSProperties}>Drive</span>
          </h1>
          <div className="op__side">
            <p className="op__lede m-text-3">An indoor–outdoor kart circuit in an old tram depot. No licence, no kit of your own: helmet on, lights out.</p>
            <div className="op__actions">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Book a session</span>
              </a>
              {" "}
              <a className="m-link" href="#prices">Race times</a>
            </div>
            <p className="op__rating m-text-4"><b>4.9 / 5</b> from 2,300 drivers this year</p>
          </div>
        </div>
      </div>
      <div className="op__second">
        <div className="op__window" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1544824310-c641a796dcff?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHJhY2luZyUyMGRyaXZlciUyMGhlbG1ldCUyMHBvcnRyYWl0fGVufDF8MHx8fDE3OTE0NjY1NjZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="" width="2768" height="1848" />
          {" "}
          <div className="op__tint" />
        </div>
        <div className="op__copy">
          <p className="op__statement m-text-5" data-8b-split="words">The lap starts under the depot roof, breaks out into the floodlit yard and comes home through the chicane that gave us our name.</p>
          <p className="op__note m-text">1.1 km of tarmac, fourteen corners, timing on every lap. Open seven days, floodlit until eleven.</p>
        </div>
      </div>
    </section>
  );
}
