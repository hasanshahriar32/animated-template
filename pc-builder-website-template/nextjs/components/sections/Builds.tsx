/** builds: six customer builds as a deck of photo cards, each with a name, a one line story and two spec tags (animation: scene:builds-deck) */
export default function Builds() {
  return (
    <section id="builds" data-8b-section="builds">
      <div className="l-wrap">
        <div className="bd-head" data-8b-motion="lift">
          <div className="m-head">
            <p className="m-head__label">Recent builds</p>
            <p className="m-head__meta">Six of this year's rigs</p>
          </div>
          <div className="l-intro">
            <h2 className="m-text-3">Rigs that left the bench</h2>
            <p className="m-text bd-intro">Every Caldera is named by the person who plays on it. These six shipped this year, from a backpack-sized travel box to a two-system streaming desk.</p>
          </div>
        </div>
      </div>
      <div className="bd-track">
        <div className="bd-stage">
          <ol className="bd-deck" data-8b-items="" data-8b-fixed="6">
            <li className="bd-card">
              <div className="bd-card__photo">
                <img src="https://images.unsplash.com/photo-1788525509039-1c73309ed0a6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGMlMjBmYW4lMjByZ2J8ZW58MXwyfHx8MTc5MTQ2MjUwMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1100&amp;q=60" alt="Black tower with a glass side and six violet-lit fans around a liquid cooler" width="1600" height="900" loading="lazy" />
              </div>
              <div className="bd-card__bar">
                <h3 className="m-text-6">Night Shift</h3>
                <p className="m-text-7">Six-fan tower for a streamer in Denver who plays until sunrise.</p>
                <ul className="bd-tags" data-8b-items="">
                  <li className="m-badge">Liquid cooled</li>
                  <li className="m-badge">4K · 240 Hz</li>
                </ul>
              </div>
            </li>
            <li className="bd-card">
              <div className="bd-card__photo">
                <img src="https://images.unsplash.com/photo-1769773724507-532c3ecd35a3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8d2hpdGUlMjBwYyUyMGJ1aWxkfGVufDF8MHx8fDE3OTE0NjI0OTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1100&amp;q=60" alt="All-white case interior with a clear water block and white memory" width="1600" height="900" loading="lazy" />
              </div>
              <div className="bd-card__bar">
                <h3 className="m-text-6">Snowline</h3>
                <p className="m-text-7">An all-white custom loop for a sim racer who wanted nothing on show but coolant.</p>
                <ul className="bd-tags" data-8b-items="">
                  <li className="m-badge">Custom loop</li>
                  <li className="m-badge">Triple screen</li>
                </ul>
              </div>
            </li>
            <li className="bd-card">
              <div className="bd-card__photo">
                <img src="https://images.unsplash.com/photo-1777138029247-9edd315f95a7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cGMlMjBmYW4lMjByZ2J8ZW58MXwyfHx8MTc5MTQ2MjUwMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1100&amp;q=60" alt="Compact case with a walnut slat front and a large air cooler inside" width="1600" height="900" loading="lazy" />
              </div>
              <div className="bd-card__bar">
                <h3 className="m-text-6">Quiet Hours</h3>
                <p className="m-text-7">Walnut front, big slow fans, 23 dB at the desk for a parent who games after bedtime.</p>
                <ul className="bd-tags" data-8b-items="">
                  <li className="m-badge">Silent tuning</li>
                  <li className="m-badge">1440p</li>
                </ul>
              </div>
            </li>
            <li className="bd-card">
              <div className="bd-card__photo">
                <img src="https://images.unsplash.com/photo-1636489948870-058e57b5f7d9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGdhbWluZyUyMHBjJTIwYnVpbGR8ZW58MXwwfHx8MTc5MTQ2MjQ2MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1100&amp;q=60" alt="Desk with a monitor and two lit towers side by side in magenta light" width="1600" height="900" loading="lazy" />
              </div>
              <div className="bd-card__bar">
                <h3 className="m-text-6">Two Towers</h3>
                <p className="m-text-7">One machine to play, one to encode, wired so a single keyboard runs both.</p>
                <ul className="bd-tags" data-8b-items="">
                  <li className="m-badge">Streaming rig</li>
                  <li className="m-badge">Dual PC</li>
                </ul>
              </div>
            </li>
            <li className="bd-card">
              <div className="bd-card__photo">
                <img src="https://images.unsplash.com/photo-1603481546238-487240415921?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fGdhbWluZyUyMHBjJTIwYnVpbGR8ZW58MXwwfHx8MTc5MTQ2MjQ2MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1100&amp;q=60" alt="Dark desk with a small case glowing red beside a monitor" width="1600" height="900" loading="lazy" />
              </div>
              <div className="bd-card__bar">
                <h3 className="m-text-6">Carry-on</h3>
                <p className="m-text-7">A ten-litre box that rides in a backpack to LAN weekends and still runs 4K.</p>
                <ul className="bd-tags" data-8b-items="">
                  <li className="m-badge">Small form factor</li>
                  <li className="m-badge">10 L</li>
                </ul>
              </div>
            </li>
            <li className="bd-card">
              <div className="bd-card__photo">
                <img src="https://images.unsplash.com/photo-1776496085686-ada72438b70a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d2hpdGUlMjBwYyUyMGJ1aWxkfGVufDF8MHx8fDE3OTE0NjI0OTh8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1100&amp;q=60" alt="White case with a checkered front panel and a white air cooler, in black and white" width="1600" height="900" loading="lazy" />
              </div>
              <div className="bd-card__bar">
                <h3 className="m-text-6">Workhorse</h3>
                <p className="m-text-7">Air-cooled and serviceable: renders by day, flight sim by night.</p>
                <ul className="bd-tags" data-8b-items="">
                  <li className="m-badge">Air cooled</li>
                  <li className="m-badge">128 GB</li>
                </ul>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
