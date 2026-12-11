import type { CSSProperties } from 'react';

/** path: four outlined step pills laid as a descending staircase on a beige band, with an orange diamond marker (demo: trial lesson to stage night) (animation: scene:path-hop) */
export default function Path() {
  return (
    <section id="path" data-8b-section="path" aria-labelledby="path-title">
      <div className="wrap">
        <div className="path__head">
          <h2 id="path-title" className="m-text-5" data-8b-motion="rise" data-8b-split="lines">From the first lesson to the first stage</h2>
          <p className="m-text">Most students play their first short set within two terms. This is the way there, one step a season.</p>
        </div>
        <ol className="stairs" data-8b-items=":scope > .stair" data-8b-fixed="4">
          <li className="stair" style={{ '--k': "0" } as CSSProperties}>
            <span className="stair__slot" aria-hidden="true" />
            <span className="stair__n">Step 1</span>
            <h3 className="m-text-3">Free trial lesson</h3>
            <p className="m-text-4">Thirty minutes to meet a mentor, play a little and pick one goal.</p>
          </li>
          <li className="stair" style={{ '--k': "1" } as CSSProperties}>
            <span className="stair__slot" aria-hidden="true" />
            <span className="stair__n">Step 2</span>
            <h3 className="m-text-3">Weekly lessons</h3>
            <p className="m-text-4">One live lesson a week and a practice plan for the days in between.</p>
          </li>
          <li className="stair" style={{ '--k': "2" } as CSSProperties}>
            <span className="stair__slot" aria-hidden="true" />
            <span className="stair__n">Step 3</span>
            <h3 className="m-text-3">Masterclass and ensemble</h3>
            <p className="m-text-4">Once a month, play with other students in a small online group.</p>
          </li>
          <li className="stair" style={{ '--k': "3" } as CSSProperties}>
            <span className="stair__slot" aria-hidden="true">
              <span className="m-diamond path__marker" />
            </span>
            <span className="stair__n">Step 4</span>
            <h3 className="m-text-3">Stage night</h3>
            <p className="m-text-4">The term ends with a concert, online or at one of our partner venues.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
