import type { CSSProperties } from 'react';

/** member-stories: three member stories: a small result curve with a lime result tag, a quote, an avatar, a name and how long they have been members */
export default function Stories() {
  return (
    <section id="stories" className="l-panel m-surface-2" data-8b-section="member-stories">
      <div className="m-notch">
        <h2 className="m-text-2" data-8b-motion="stretch">Real people,<br />real curves</h2>
      </div>
      <ul className="st-list l-panel__body" data-8b-items=":scope > li">
        <li className="st-card">
          <div className="st-spark">
            <svg viewBox="0 0 310 110" aria-hidden="true">
              <path pathLength="100" data-8b-motion="draw" d="M10,90 C18.3,86.7 43.3,71.7 60,70 C76.7,68.3 93.3,83.3 110,80 C126.7,76.7 143.3,53.7 160,50 C176.7,46.3 193.3,62.3 210,58 C226.7,53.7 245,31.7 260,24 C275,16.3 293.3,14 300,12" />
              <circle cx="300" cy="12" r="7" />
            </svg>
            <span className="m-badge-3" data-8b-motion="drop" style={{ '--drop-rotate-from': "28deg" } as CSSProperties}>10 km in 52:40</span>
          </div>
          <blockquote>
            <p>I stopped skipping Mondays once the plan stopped pretending Mondays were easy.</p>
          </blockquote>
          <div className="st-who">
            <img className="m-avatar" src="https://images.unsplash.com/photo-1734830268394-6c4a1f165af1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YXRobGV0ZSUyMGhlYWRzaG90JTIwcGxhaW4lMjBiYWNrZ3JvdW5kfGVufDF8Mnx8fDE3OTEyMzIyMDZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=80&q=60" alt="Tomás Reyes" width="3903" height="3903" loading="lazy" />
            <span>
              <b>Tomás Reyes</b>
              <small>Member for 8 months</small>
            </span>
          </div>
        </li>
        <li className="st-card">
          <div className="st-spark">
            <svg viewBox="0 0 310 110" aria-hidden="true">
              <path pathLength="100" data-8b-motion="draw" d="M10,80 C18.3,78.7 43.3,71.3 60,72 C76.7,72.7 93.3,86 110,84 C126.7,82 143.3,67.3 160,60 C176.7,52.7 193.3,45 210,40 C226.7,35 245,34.3 260,30 C275,25.7 293.3,16.7 300,14" />
              <circle cx="300" cy="14" r="7" />
            </svg>
            <span className="m-badge-3" data-8b-motion="drop" style={{ '--drop-rotate-from': "-28deg" } as CSSProperties}>Deadlift +20 kg</span>
          </div>
          <blockquote>
            <p>Three kids, two jobs, and finally a plan that moves when my week does.</p>
          </blockquote>
          <div className="st-who">
            <img className="m-avatar" src="https://images.unsplash.com/photo-1770908714581-be644af7044f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YXRobGV0ZSUyMGhlYWRzaG90JTIwcGxhaW4lMjBiYWNrZ3JvdW5kfGVufDF8Mnx8fDE3OTEyMzIyMDZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=80&q=60" alt="Nadia Karim" width="2778" height="2832" loading="lazy" />
            <span>
              <b>Nadia Karim</b>
              <small>Member for 1 year</small>
            </span>
          </div>
        </li>
        <li className="st-card">
          <div className="st-spark">
            <svg viewBox="0 0 310 110" aria-hidden="true">
              <path pathLength="100" data-8b-motion="draw" d="M10,96 C18.3,94.7 43.3,88.7 60,88 C76.7,87.3 93.3,95.7 110,92 C126.7,88.3 143.3,69.3 160,66 C176.7,62.7 193.3,77.3 210,72 C226.7,66.7 245,43.3 260,34 C275,24.7 293.3,19 300,16" />
              <circle cx="300" cy="16" r="7" />
            </svg>
            <span className="m-badge-3" data-8b-motion="drop" style={{ '--drop-rotate-from': "28deg" } as CSSProperties}>First marathon, 4:48</span>
          </div>
          <blockquote>
            <p>At 61 I ran my first marathon. The app held me back in month two, and that is why I finished.</p>
          </blockquote>
          <div className="st-who">
            <img className="m-avatar" src="https://images.unsplash.com/photo-1776860976478-729261a586ae?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Z3JvdXAlMjBydW4lMjBjbHViJTIwY2l0eXxlbnwxfDB8fHwxNzkxMjMyMzc0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=120&q=60" alt="Ruth Miller" width="5434" height="3623" loading="lazy" />
            <span>
              <b>Ruth Miller</b>
              <small>Member for 2 years</small>
            </span>
          </div>
        </li>
      </ul>
    </section>
  );
}
