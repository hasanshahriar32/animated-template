import type { CSSProperties } from 'react';

/** network: a day on the network: a timetable of six hours beside a matrix of 240 bay dots, a free-now list and a fault note (animation: scene:network) */
export default function Network() {
  return (
    <section id="network" data-8b-section="network">
      <div className="l-wrap">
        <div className="nw__head">
          <h2 className="m-text-2" data-8b-motion="rise">A day on the network</h2>
          <p className="m-text-5">Every bay reports every thirty seconds, so the map shows what is free now, not what was free this morning.</p>
        </div>
        <div className="l-bento nw__grid">
          <div className="m-surface nw__matrix">
            <div className="nw__readout">
              <p className="m-text-4">Bays in use across the network</p>
              <ol className="nw__hours" data-8b-items="">
                <li data-load=".1">
                  <span className="nw__mark" data-8b-motion="mark" data-8b-enter="72% toggle" aria-hidden="true" hidden />
                  <span className="nw__time">06:00</span>
                  <span className="nw__say">Night shifts and early vans</span>
                </li>
                <li data-load=".36">
                  <span className="nw__mark" data-8b-motion="mark" data-8b-enter="72% toggle" aria-hidden="true" hidden />
                  <span className="nw__time">08:30</span>
                  <span className="nw__say">School run and commuters</span>
                </li>
                <li data-load=".54">
                  <span className="nw__mark" data-8b-motion="mark" data-8b-enter="72% toggle" aria-hidden="true" hidden />
                  <span className="nw__time">12:30</span>
                  <span className="nw__say">Lunch and the big shop</span>
                </li>
                <li data-load=".83">
                  <span className="nw__mark" data-8b-motion="mark" data-8b-enter="72% toggle" aria-hidden="true" hidden />
                  <span className="nw__time">17:30</span>
                  <span className="nw__say">The evening peak</span>
                </li>
                <li data-load=".6">
                  <span className="nw__mark" data-8b-motion="mark" data-8b-enter="72% toggle" aria-hidden="true" hidden />
                  <span className="nw__time">20:00</span>
                  <span className="nw__say">Gym classes and takeaways</span>
                </li>
                <li data-load=".24">
                  <span className="nw__mark" data-8b-motion="mark" data-8b-enter="72% toggle" aria-hidden="true" hidden />
                  <span className="nw__time">23:00</span>
                  <span className="nw__say">Taxis and fleets overnight</span>
                </li>
              </ol>
            </div>
            <div className="m-dots nw__dots" data-8b-copies="239 children" style={{ '--seed': "44" } as CSSProperties} role="img" aria-label="240 bays drawn as dots; lit dots are bays in use at the hour shown">
              <i className="m-dots__dot" />
            </div>
          </div>
          <div className="m-surface nw__status">
            <h3 className="m-text-3">Free right now</h3>
            <ul>
              <li>
                <span>Kirkstall Retail Park, Leeds</span>
                <span>9 of 24</span>
              </li>
              <li>
                <span>Monks Cross, York</span>
                <span>5 of 16</span>
              </li>
              <li>
                <span>Kingswood Gym, Hull</span>
                <span>3 of 6</span>
              </li>
              <li>
                <span>Station Parade, Harrogate</span>
                <span>2 of 4</span>
              </li>
              <li>
                <span>Thornbury Depot, Bradford</span>
                <span>14 of 40</span>
              </li>
            </ul>
            {" "}
            <a className="m-link" href="#towns">Search every hub</a>
          </div>
          <div className="m-surface nw__note">
            <h3 className="m-text-3">If a bay breaks, we hear first</h3>
            <p className="m-text">A fault turns the bay's light amber and takes it off the map within a minute. An engineer is on the road inside four hours, every day of the year.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
