import type { CSSProperties } from 'react';

/** showcase: the twice-a-year show: a sideways row of six stage photos and a card with date, place and tickets (animation: scene:showcase) */
export default function Showcase() {
  return (
    <section id="showcase" data-8b-section="showcase" aria-labelledby="showcase-title">
      <div className="sh__pin">
        <div className="sh__head">
          <h2 id="showcase-title" className="sh__title m-text-2">On stage in June</h2>
          <p className="sh__lead m-text-4">Twice a year every class performs its routine on a real stage, lights and all. Bring your mum. Bring your boss.</p>
        </div>
        <ul className="sh__track" data-8b-items=":scope > .sh__item">
          <li className="sh__item">
            <figure className="m-frame-2">
              <img src="https://images.unsplash.com/photo-1621976360623-004223992275?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZGFuY2UlMjBwZXJmb3JtYW5jZSUyMHN0YWdlJTIwYXVkaWVuY2V8ZW58MXwwfHx8MTc5MTQwNTA0OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" alt="A hip-hop crew in green and white shirts on a purple-lit stage" width="1600" height="1122" loading="lazy" />
            </figure>
            <p className="m-text-3">Hip-hop improvers, June 2025</p>
          </li>
          <li className="sh__item">
            <figure className="m-frame">
              <img src="https://images.unsplash.com/photo-1602800805409-f40cc632bb05?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjR8fGNvbnRlbXBvcmFyeSUyMGRhbmNlcnxlbnwxfDF8fHwxNzkxNDA1MDI4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=430&amp;q=60" alt="A dancer in a white dress turning under a warm spotlight" width="1600" height="2400" loading="lazy" />
            </figure>
            <p className="m-text-3">Contemporary solo, December 2025</p>
          </li>
          <li className="sh__item">
            <figure className="m-frame-4">
              <img src="https://images.unsplash.com/photo-1591162689269-a3fcdab967e3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGRhbmNlJTIwcGVyZm9ybWFuY2UlMjBzdGFnZSUyMGF1ZGllbmNlfGVufDF8MHx8fDE3OTE0MDUwNDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=960&amp;q=60" alt="Three dancers in pink dresses leaping across a red stage" width="1600" height="900" loading="lazy" />
            </figure>
            <p className="m-text-3">Heels beginners, June 2025</p>
          </li>
          <li className="sh__item">
            <figure className="m-frame-3">
              <img src="https://images.unsplash.com/photo-1589460562162-847ebc689d7a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MjB8fGRhbmNlJTIwcGVyZm9ybWFuY2UlMjBzdGFnZSUyMGF1ZGllbmNlfGVufDF8MHx8fDE3OTE0MDUwNDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" alt="A dancer in a white vest dropping to the floor on a dark stage" width="1600" height="1068" loading="lazy" />
            </figure>
            <p className="m-text-3">Hip-hop beginners, December 2025</p>
          </li>
          <li className="sh__item">
            <figure className="m-frame">
              <img src="https://images.unsplash.com/photo-1560088161-ca82e528afc9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGRhbmNlJTIwcGVyZm9ybWFuY2UlMjBzdGFnZSUyMGF1ZGllbmNlfGVufDF8MHx8fDE3OTE0MDUwNDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=960&amp;q=60" alt="A large group performing a routine in a row of lights" width="1600" height="900" loading="lazy" />
            </figure>
            <p className="m-text-3">Open class finale, June 2025</p>
          </li>
          <li className="sh__item">
            <figure className="m-frame-2">
              <img src="https://images.unsplash.com/photo-1651329660382-5d5220c25367?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTZ8fGRhbmNlJTIwcGVyZm9ybWFuY2UlMjBzdGFnZSUyMGF1ZGllbmNlfGVufDF8MHx8fDE3OTE0MDUwNDh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=650&amp;q=60" alt="A crowd of dancers lit in blue, arms raised" width="1600" height="1067" loading="lazy" />
            </figure>
            <p className="m-text-3">Everyone, December 2025</p>
          </li>
          <li className="sh__item sh__info m-surface">
            <h3 className="m-text-5">Summer Showcase</h3>
            <dl className="m-text">
              <dt className="m-text-3">When</dt>
              <dd>Saturday 13 June 2026, 19:30</dd>
              <dt className="m-text-3">Where</dt>
              <dd>Holbeck Hall, Leeds</dd>
              <dt className="m-text-3">Tickets</dt>
              <dd>£8, students in the show free</dd>
            </dl>
            {" "}
            <span className="sh__bars" aria-hidden="true" data-8b-items=":scope > i">
              <i style={{ '--h': "40" } as CSSProperties} />
              <i style={{ '--h': "75" } as CSSProperties} />
              <i style={{ '--h': "100" } as CSSProperties} />
              <i style={{ '--h': "60" } as CSSProperties} />
              <i style={{ '--h': "85" } as CSSProperties} />
              <i style={{ '--h': "35" } as CSSProperties} />
              <i style={{ '--h': "70" } as CSSProperties} />
              <i style={{ '--h': "95" } as CSSProperties} />
              <i style={{ '--h': "50" } as CSSProperties} />
              <i style={{ '--h': "80" } as CSSProperties} />
              <i style={{ '--h': "30" } as CSSProperties} />
              <i style={{ '--h': "65" } as CSSProperties} />
              <i style={{ '--h': "90" } as CSSProperties} />
              <i style={{ '--h': "45" } as CSSProperties} />
            </span>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn-2__label">Ask for tickets</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
