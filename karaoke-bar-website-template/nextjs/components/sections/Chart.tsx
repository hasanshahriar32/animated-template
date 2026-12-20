/** chart: red section: the year's top eight songs as a ranked list with artist, a Key change badge on four and play counts; a selection bar walks down the list (animation: scene:chart) */
export default function Chart() {
  return (
    <section id="chart" data-8b-section="chart">
      <div className="ch-head">
        <h2 className="m-text-3" data-8b-motion="sing" data-8b-split="words" data-sing-from="color-2">What Leeds is singing</h2>
        <p className="m-text-5">The eight songs our rooms asked for most this year, out of sixty thousand on the system. Four of them have a key change. That is not a coincidence.</p>
        {" "}
        <a className="m-link-2 m-text-4" href="#contact">Ask for the full songbook</a>
      </div>
      <ol className="ch-list" data-8b-items="">
        <li className="ch-row">
          <span className="m-text-4 ch-rank">1</span>
          <span className="m-text-6 ch-title">Mr. Brightside</span>
          <span className="m-text-4 ch-artist">The Killers</span>
          <span className="ch-tag" />
          <span className="m-text-4 ch-count">2,914 times</span>
          <span className="ch-mark" data-8b-motion="mark" data-8b-enter="50% toggle" aria-hidden="true" hidden />
        </li>
        <li className="ch-row">
          <span className="m-text-4 ch-rank">2</span>
          <span className="m-text-6 ch-title">Livin’ on a Prayer</span>
          <span className="m-text-4 ch-artist">Bon Jovi</span>
          <span className="ch-tag">
            <span className="m-badge">Key change</span>
          </span>
          <span className="m-text-4 ch-count">2,481 times</span>
          <span className="ch-mark" data-8b-motion="mark" data-8b-enter="50% toggle" aria-hidden="true" hidden />
        </li>
        <li className="ch-row">
          <span className="m-text-4 ch-rank">3</span>
          <span className="m-text-6 ch-title">Dancing Queen</span>
          <span className="m-text-4 ch-artist">ABBA</span>
          <span className="ch-tag" />
          <span className="m-text-4 ch-count">2,207 times</span>
          <span className="ch-mark" data-8b-motion="mark" data-8b-enter="50% toggle" aria-hidden="true" hidden />
        </li>
        <li className="ch-row">
          <span className="m-text-4 ch-rank">4</span>
          <span className="m-text-6 ch-title">I Wanna Dance with Somebody</span>
          <span className="m-text-4 ch-artist">Whitney Houston</span>
          <span className="ch-tag">
            <span className="m-badge">Key change</span>
          </span>
          <span className="m-text-4 ch-count">2,032 times</span>
          <span className="ch-mark" data-8b-motion="mark" data-8b-enter="50% toggle" aria-hidden="true" hidden />
        </li>
        <li className="ch-row">
          <span className="m-text-4 ch-rank">5</span>
          <span className="m-text-6 ch-title">Don’t Stop Believin’</span>
          <span className="m-text-4 ch-artist">Journey</span>
          <span className="ch-tag" />
          <span className="m-text-4 ch-count">1,876 times</span>
          <span className="ch-mark" data-8b-motion="mark" data-8b-enter="50% toggle" aria-hidden="true" hidden />
        </li>
        <li className="ch-row">
          <span className="m-text-4 ch-rank">6</span>
          <span className="m-text-6 ch-title">Love on Top</span>
          <span className="m-text-4 ch-artist">Beyoncé</span>
          <span className="ch-tag">
            <span className="m-badge">Key change</span>
          </span>
          <span className="m-text-4 ch-count">1,644 times</span>
          <span className="ch-mark" data-8b-motion="mark" data-8b-enter="50% toggle" aria-hidden="true" hidden />
        </li>
        <li className="ch-row">
          <span className="m-text-4 ch-rank">7</span>
          <span className="m-text-6 ch-title">Valerie</span>
          <span className="m-text-4 ch-artist">Amy Winehouse</span>
          <span className="ch-tag" />
          <span className="m-text-4 ch-count">1,502 times</span>
          <span className="ch-mark" data-8b-motion="mark" data-8b-enter="50% toggle" aria-hidden="true" hidden />
        </li>
        <li className="ch-row">
          <span className="m-text-4 ch-rank">8</span>
          <span className="m-text-6 ch-title">My Heart Will Go On</span>
          <span className="m-text-4 ch-artist">Céline Dion</span>
          <span className="ch-tag">
            <span className="m-badge">Key change</span>
          </span>
          <span className="m-text-4 ch-count">1,311 times</span>
          <span className="ch-mark" data-8b-motion="mark" data-8b-enter="50% toggle" aria-hidden="true" hidden />
        </li>
      </ol>
    </section>
  );
}
