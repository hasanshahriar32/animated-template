/** commissions: three venue cards (restaurant, cafe, hotel) whose rooms open full screen behind them (animation: scene:commissions) */
export default function Commissions() {
  return (
    <section id="commissions" data-8b-section="commissions" aria-labelledby="commissions-title">
      <div className="cm-backdrop" aria-hidden="true">
        <div className="cm-stick">
          <div className="cm-room">
            <img src="https://images.unsplash.com/photo-1771830937809-6f815c091b25?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cmVzdGF1cmFudCUyMHRhYmxlJTIwaGFuZG1hZGUlMjBwbGF0ZXN8ZW58MXwwfHx8MTc5MTQxNDQ1Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="" width="1600" height="1067" loading="lazy" />
          </div>
          <div className="cm-room">
            <img src="https://images.unsplash.com/photo-1677729437372-2d35520a3d0e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGNhZmUlMjBjZXJhbWljJTIwY3VwJTIwdGFibGV8ZW58MXwxfHx8MTc5MTQxNDQ1M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1280&q=60" alt="" width="1600" height="2400" loading="lazy" />
          </div>
          <div className="cm-room">
            <img src="https://images.unsplash.com/photo-1721522291144-4c712d48d371?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGhvdGVsJTIwYnJlYWtmYXN0JTIwY2VyYW1pY3xlbnwxfDF8fHwxNzkxNDE0NDU0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1280&q=60" alt="" width="1600" height="2400" loading="lazy" />
          </div>
        </div>
      </div>
      <div className="cm-inner">
        <div className="cm-head">
          <h2 className="cm-title m-text-2" id="commissions-title">Where clay meets the table</h2>
          <p className="cm-lead m-text">We design and make whole services for kitchens that cook for hundreds: plates sized to the pass, bowls that stack in a dishwasher rack, cups that survive a Saturday brunch. Samples in four weeks, a full order in twelve.</p>
          {" "}
          <a className="m-btn-3" href="#contact">
            <span className="m-btn__fill" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="m-btn__label">Start a commission</span>
          </a>
        </div>
        <ol className="cm-cards" data-8b-items=":scope > li" data-8b-fixed="3">
          <li>
            <article className="m-surface cm-card">
              <div className="m-surface__photo">
                <img src="https://images.unsplash.com/photo-1660950644107-64b706f631cb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cmVzdGF1cmFudCUyMHRhYmxlJTIwaGFuZG1hZGUlMjBwbGF0ZXN8ZW58MXwwfHx8MTc5MTQxNDQ1Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="A long restaurant table set with pale blue stoneware plates" width="1600" height="1067" loading="lazy" />
              </div>
              <div className="m-surface__row">
                <h3 className="m-text-6">Restaurant</h3>
                <p className="m-text-5">Marrow, Kelham Island</p>
              </div>
            </article>
          </li>
          <li>
            <article className="m-surface cm-card">
              <div className="m-surface__photo">
                <img src="https://images.unsplash.com/photo-1605025515868-c35a7c6cccce?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGNhZmUlMjBjZXJhbWljJTIwY3VwJTIwdGFibGV8ZW58MXwxfHx8MTc5MTQxNDQ1M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="A black glazed coffee mug on a wooden café table" width="1600" height="2400" loading="lazy" />
              </div>
              <div className="m-surface__row">
                <h3 className="m-text-6">Café</h3>
                <p className="m-text-5">Lowfield Coffee, Heeley</p>
              </div>
            </article>
          </li>
          <li>
            <article className="m-surface cm-card">
              <div className="m-surface__photo">
                <img src="https://images.unsplash.com/photo-1722246616918-272fbbe70d8b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8aG90ZWwlMjBicmVha2Zhc3QlMjBjZXJhbWljfGVufDF8MXx8fDE3OTE0MTQ0NTR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="Sage-green cups and toast on a hotel breakfast tray" width="1600" height="2400" loading="lazy" />
              </div>
              <div className="m-surface__row">
                <h3 className="m-text-6">Hotel</h3>
                <p className="m-text-5">Hallam House, Broomhill</p>
              </div>
            </article>
          </li>
        </ol>
      </div>
    </section>
  );
}
