/** ridges: four ridge windows held in one frame, each opening from a horizon slit over the last, with a card of name, place and facts (animation: scene:ridges) */
export default function Ridges() {
  return (
    <section id="ridges" data-8b-section="ridges" aria-labelledby="ridges-title">
      <div className="ridges__head">
        <h2 className="m-text-3" id="ridges-title" data-8b-motion="rise" data-8b-enter="86%" data-8b-split="lines">Four Ridges,<br /> One Rule</h2>
        <p className="m-text-6">Every Farlight stay sits on high ground with nothing between the bed and the horizon. Six to twelve stays a ridge, never more, and never in sight of each other.</p>
      </div>
      <div className="ridges__stage">
        <ol className="ridges__list" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="ridge">
            <div className="m-frame ridge__frame">
              <img src="https://images.unsplash.com/photo-1789371385139-8e9d40471278?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHRlbnQlMjBibHVlJTIwaG91cnxlbnwxfDB8fHwxNzkxNDEzMjcxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Two small tents on a rocky slope under snow-capped peaks at golden hour" width="1600" height="1067" loading="lazy" />
            </div>
            <article className="m-surface-2 ridge__card">
              <p className="m-text-5 ridge__where">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-6-5.4-6-11a6 6 0 0 1 12 0c0 5.6-6 11-6 11z" />
                  <circle cx="12" cy="10" r="2.2" />
                </svg>
                <span>Eastern Sierra, California · 2,450 m</span>
              </p>
              <h3 className="ridge__name">Snowline</h3>
              <p className="m-text">Black timber cabins on a snowfield under the range. Wood stoves, deep baths and skis by the door from December to April.</p>
              <ul className="ridge__facts" data-8b-items=":scope > li">
                <li className="m-badge">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 11.5 12 5l8 6.5V20H4z" />
                  </svg>
                  <span>12 stays</span>
                </li>
                <li className="m-badge">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="8" />
                    <path d="M12 8v4l3 2" />
                  </svg>
                  <span>3 h 40 from Reno</span>
                </li>
              </ul>
            </article>
          </li>
          <li className="ridge">
            <div className="m-frame ridge__frame">
              <img src="https://images.unsplash.com/photo-1712673339074-d64e291def4c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHNub3d5JTIwZGVzZXJ0JTIwbW91bnRhaW5zfGVufDF8MHx8fDE3OTE0MTMyNzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Red sandstone towers in front of a snow-covered range under a grey sky" width="1600" height="1067" loading="lazy" />
            </div>
            <article className="m-surface-2 ridge__card">
              <p className="m-text-5 ridge__where">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-6-5.4-6-11a6 6 0 0 1 12 0c0 5.6-6 11-6 11z" />
                  <circle cx="12" cy="10" r="2.2" />
                </svg>
                <span>Southern Utah · 1,900 m</span>
              </p>
              <h3 className="ridge__name">Red Bench</h3>
              <p className="m-text">Glass domes on a sandstone shelf, red rock below and snow on the peaks behind. The darkest sky of the four, and the quietest.</p>
              <ul className="ridge__facts" data-8b-items=":scope > li">
                <li className="m-badge">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 11.5 12 5l8 6.5V20H4z" />
                  </svg>
                  <span>8 stays</span>
                </li>
                <li className="m-badge">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="8" />
                    <path d="M12 8v4l3 2" />
                  </svg>
                  <span>2 h 50 from St. George</span>
                </li>
              </ul>
            </article>
          </li>
          <li className="ridge">
            <div className="m-frame ridge__frame">
              <img src="https://images.unsplash.com/photo-1778838388555-5663f1dd072e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c2FsdCUyMGZsYXQlMjBkdXNrfGVufDF8MHx8fDE3OTE0MTM2MDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A still lake with a pale salt shore at twilight" width="1600" height="900" loading="lazy" />
            </div>
            <article className="m-surface-2 ridge__card">
              <p className="m-text-5 ridge__where">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-6-5.4-6-11a6 6 0 0 1 12 0c0 5.6-6 11-6 11z" />
                  <circle cx="12" cy="10" r="2.2" />
                </svg>
                <span>Great Basin, Nevada · 1,700 m</span>
              </p>
              <h3 className="ridge__name">Salt Rim</h3>
              <p className="m-text">Shell pods along the edge of an old lakebed. Flat to every horizon, so the sky starts at your feet and the sunsets last twice as long.</p>
              <ul className="ridge__facts" data-8b-items=":scope > li">
                <li className="m-badge">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 11.5 12 5l8 6.5V20H4z" />
                  </svg>
                  <span>10 stays</span>
                </li>
                <li className="m-badge">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="8" />
                    <path d="M12 8v4l3 2" />
                  </svg>
                  <span>3 h from Las Vegas</span>
                </li>
              </ul>
            </article>
          </li>
          <li className="ridge">
            <div className="m-frame ridge__frame">
              <img src="https://images.unsplash.com/photo-1677777475572-8c251e2101ae?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c25vd3klMjBkZXNlcnQlMjBtb3VudGFpbnN8ZW58MXwwfHx8MTc5MTQxMzI3NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="Snow on desert shrubs and cactus below a white mountain range" width="1600" height="1067" loading="lazy" />
            </div>
            <article className="m-surface-2 ridge__card">
              <p className="m-text-5 ridge__where">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 21s-6-5.4-6-11a6 6 0 0 1 12 0c0 5.6-6 11-6 11z" />
                  <circle cx="12" cy="10" r="2.2" />
                </svg>
                <span>Northern Arizona · 2,100 m</span>
              </p>
              <h3 className="ridge__name">Juniper Mesa</h3>
              <p className="m-text">Canvas suites among junipers and yucca, a short walk from the rim. The mildest winters of the four and the best ridge for families.</p>
              <ul className="ridge__facts" data-8b-items=":scope > li">
                <li className="m-badge">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 11.5 12 5l8 6.5V20H4z" />
                  </svg>
                  <span>8 stays</span>
                </li>
                <li className="m-badge">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="8" />
                    <path d="M12 8v4l3 2" />
                  </svg>
                  <span>1 h 30 from Flagstaff</span>
                </li>
              </ul>
            </article>
          </li>
        </ol>
      </div>
    </section>
  );
}
