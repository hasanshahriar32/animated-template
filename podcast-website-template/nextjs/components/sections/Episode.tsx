import type { CSSProperties } from 'react';

/** episode: a featured episode: sticky player card beside a six-line transcript whose words light up as you scroll (animation: scene:episode) */
export default function Episode() {
  return (
    <section id="episode" data-8b-section="episode">
      <div className="ep-head">
        <h2 className="m-text-3" data-8b-motion="rise" data-8b-split="lines">This week: the bridge that sings</h2>
        <div className="ep-intro">
          <p className="m-text-6">Mira Okafor spent four years listening to one footbridge. Dan asked her everything. Here is the part everyone quotes.</p>
          {" "}
          <a className="m-btn" href="#shows">
            <span className="m-btn__disc" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </span>
            <span className="m-btn__label">Listen to episode 41</span>
          </a>
        </div>
      </div>
      <div className="ep-grid">
        <aside className="ep-player m-surface-2" aria-label="Episode details">
          <div className="ep-meta">
            <img className="ep-guest" src="https://images.unsplash.com/photo-1745434159123-5b99b94206ca?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGhlYWRzaG90JTIwd29tYW4lMjBsYXVnaGluZ3xlbnwxfDF8fHwxNzkxMzIxOTM2fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=100&h=100&q=60" alt="Mira Okafor, acoustic engineer, smiling" width="400" height="400" loading="lazy" />
            {" "}
            <div className="ep-meta__text">
              <p className="m-text-5">Small Bridges · Ep. 41 · 38 min</p>
              <h3 className="m-text-4">The bridge that sings</h3>
              <p className="m-text-5">with Mira Okafor, acoustic engineer</p>
            </div>
          </div>
          <div className="ep-wave" aria-hidden="true">
            <div className="ep-bars">
              <i style={{ '--ep-h': ".35" } as CSSProperties} />
              <i style={{ '--ep-h': ".6" } as CSSProperties} />
              <i style={{ '--ep-h': ".8" } as CSSProperties} />
              <i style={{ '--ep-h': ".5" } as CSSProperties} />
              <i style={{ '--ep-h': ".9" } as CSSProperties} />
              <i style={{ '--ep-h': ".7" } as CSSProperties} />
              <i style={{ '--ep-h': ".4" } as CSSProperties} />
              <i style={{ '--ep-h': ".55" } as CSSProperties} />
              <i style={{ '--ep-h': "1" } as CSSProperties} />
              <i style={{ '--ep-h': ".75" } as CSSProperties} />
              <i style={{ '--ep-h': ".45" } as CSSProperties} />
              <i style={{ '--ep-h': ".3" } as CSSProperties} />
              <i style={{ '--ep-h': ".6" } as CSSProperties} />
              <i style={{ '--ep-h': ".85" } as CSSProperties} />
              <i style={{ '--ep-h': ".95" } as CSSProperties} />
              <i style={{ '--ep-h': ".6" } as CSSProperties} />
              <i style={{ '--ep-h': ".4" } as CSSProperties} />
              <i style={{ '--ep-h': ".7" } as CSSProperties} />
              <i style={{ '--ep-h': ".5" } as CSSProperties} />
              <i style={{ '--ep-h': ".35" } as CSSProperties} />
              <i style={{ '--ep-h': ".65" } as CSSProperties} />
              <i style={{ '--ep-h': ".9" } as CSSProperties} />
              <i style={{ '--ep-h': ".8" } as CSSProperties} />
              <i style={{ '--ep-h': ".55" } as CSSProperties} />
              <i style={{ '--ep-h': ".3" } as CSSProperties} />
              <i style={{ '--ep-h': ".45" } as CSSProperties} />
              <i style={{ '--ep-h': ".7" } as CSSProperties} />
              <i style={{ '--ep-h': "1" } as CSSProperties} />
              <i style={{ '--ep-h': ".85" } as CSSProperties} />
              <i style={{ '--ep-h': ".6" } as CSSProperties} />
              <i style={{ '--ep-h': ".4" } as CSSProperties} />
              <i style={{ '--ep-h': ".5" } as CSSProperties} />
              <i style={{ '--ep-h': ".75" } as CSSProperties} />
              <i style={{ '--ep-h': ".9" } as CSSProperties} />
              <i style={{ '--ep-h': ".65" } as CSSProperties} />
              <i style={{ '--ep-h': ".35" } as CSSProperties} />
              <i style={{ '--ep-h': ".5" } as CSSProperties} />
              <i style={{ '--ep-h': ".8" } as CSSProperties} />
              <i style={{ '--ep-h': ".6" } as CSSProperties} />
              <i style={{ '--ep-h': ".45" } as CSSProperties} />
            </div>
            <div className="ep-bars ep-bars--fill">
              <i style={{ '--ep-h': ".35" } as CSSProperties} />
              <i style={{ '--ep-h': ".6" } as CSSProperties} />
              <i style={{ '--ep-h': ".8" } as CSSProperties} />
              <i style={{ '--ep-h': ".5" } as CSSProperties} />
              <i style={{ '--ep-h': ".9" } as CSSProperties} />
              <i style={{ '--ep-h': ".7" } as CSSProperties} />
              <i style={{ '--ep-h': ".4" } as CSSProperties} />
              <i style={{ '--ep-h': ".55" } as CSSProperties} />
              <i style={{ '--ep-h': "1" } as CSSProperties} />
              <i style={{ '--ep-h': ".75" } as CSSProperties} />
              <i style={{ '--ep-h': ".45" } as CSSProperties} />
              <i style={{ '--ep-h': ".3" } as CSSProperties} />
              <i style={{ '--ep-h': ".6" } as CSSProperties} />
              <i style={{ '--ep-h': ".85" } as CSSProperties} />
              <i style={{ '--ep-h': ".95" } as CSSProperties} />
              <i style={{ '--ep-h': ".6" } as CSSProperties} />
              <i style={{ '--ep-h': ".4" } as CSSProperties} />
              <i style={{ '--ep-h': ".7" } as CSSProperties} />
              <i style={{ '--ep-h': ".5" } as CSSProperties} />
              <i style={{ '--ep-h': ".35" } as CSSProperties} />
              <i style={{ '--ep-h': ".65" } as CSSProperties} />
              <i style={{ '--ep-h': ".9" } as CSSProperties} />
              <i style={{ '--ep-h': ".8" } as CSSProperties} />
              <i style={{ '--ep-h': ".55" } as CSSProperties} />
              <i style={{ '--ep-h': ".3" } as CSSProperties} />
              <i style={{ '--ep-h': ".45" } as CSSProperties} />
              <i style={{ '--ep-h': ".7" } as CSSProperties} />
              <i style={{ '--ep-h': "1" } as CSSProperties} />
              <i style={{ '--ep-h': ".85" } as CSSProperties} />
              <i style={{ '--ep-h': ".6" } as CSSProperties} />
              <i style={{ '--ep-h': ".4" } as CSSProperties} />
              <i style={{ '--ep-h': ".5" } as CSSProperties} />
              <i style={{ '--ep-h': ".75" } as CSSProperties} />
              <i style={{ '--ep-h': ".9" } as CSSProperties} />
              <i style={{ '--ep-h': ".65" } as CSSProperties} />
              <i style={{ '--ep-h': ".35" } as CSSProperties} />
              <i style={{ '--ep-h': ".5" } as CSSProperties} />
              <i style={{ '--ep-h': ".8" } as CSSProperties} />
              <i style={{ '--ep-h': ".6" } as CSSProperties} />
              <i style={{ '--ep-h': ".45" } as CSSProperties} />
            </div>
          </div>
          <div className="ep-times">
            <span className="m-text-5">00:42</span>
            <span className="m-text-5">12:31</span>
          </div>
        </aside>
        <ol className="ep-script" data-8b-items=":scope > li">
          <li className="ep-line">
            <p className="m-text-5 ep-who">Dan · 00:42</p>
            <blockquote className="m-text-7">
              <p data-8b-split="words">So the bridge actually sings? Like, a melody?</p>
            </blockquote>
          </li>
          <li className="ep-line">
            <p className="m-text-5 ep-who">Mira · 01:10</p>
            <blockquote className="m-text-7">
              <p data-8b-split="words">Not a melody. One note, a low B flat, whenever the wind comes from the north-east faster than thirty kilometres an hour.</p>
            </blockquote>
          </li>
          <li className="ep-line">
            <p className="m-text-5 ep-who">Dan · 03:55</p>
            <blockquote className="m-text-7">
              <p data-8b-split="words">And people noticed before the engineers did.</p>
            </blockquote>
          </li>
          <li className="ep-line">
            <p className="m-text-5 ep-who">Mira · 04:20</p>
            <blockquote className="m-text-7">
              <p data-8b-split="words">A cellist who walked her dog there every morning. She wrote to the city: your bridge is out of tune.</p>
            </blockquote>
          </li>
          <li className="ep-line">
            <p className="m-text-5 ep-who">Dan · 12:08</p>
            <blockquote className="m-text-7">
              <p data-8b-split="words">Did they fix it?</p>
            </blockquote>
          </li>
          <li className="ep-line">
            <p className="m-text-5 ep-who">Mira · 12:31</p>
            <blockquote className="m-text-7">
              <p data-8b-split="words">They tuned it. Four dampers, a lot of arguing, and now it hums a perfect fifth lower. People come on windy days just to listen.</p>
            </blockquote>
          </li>
        </ol>
      </div>
    </section>
  );
}
