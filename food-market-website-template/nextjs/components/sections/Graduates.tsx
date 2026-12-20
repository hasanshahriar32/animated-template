import type { CSSProperties } from 'react';

/** graduates: two stories of stalls that grew into shops, each with a photo and text that zip together, under a wavy ribbon of text (demo: Mama Wu's, Smoke Signal) (animation: scene:graduates) */
export default function Graduates() {
  return (
    <section id="graduates" className="g-light" data-8b-section="graduates">
      <svg className="gr-ribbon" viewBox="0 0 1440 260" preserveAspectRatio="xMidYMid meet">
        {" "}
        <path id="gr-wave" d="M-40 170 C 160 60, 360 60, 560 140 S 960 230, 1160 120 S 1440 60, 1520 110" fill="none" />
        {" "}
        <path className="gr-ribbon-band" d="M-40 170 C 160 60, 360 60, 560 140 S 960 230, 1160 120 S 1440 60, 1520 110" fill="none" />
        {" "}
        <text className="gr-ribbon-text" dy="15">
          <textPath href="#gr-wave" startOffset="4%">Started with a gazebo ✦ now they have a front door ✦<tspan aria-hidden="true"> Started with a gazebo ✦ now they have a front door ✦</tspan><tspan aria-hidden="true"> Started with a gazebo ✦ now they have a front door ✦</tspan><tspan aria-hidden="true"> Started with a gazebo ✦ now they have a front door ✦</tspan></textPath>
        </text>
        {" "}
      </svg>
      {" "}
      <div className="gr-head l-wrap">
        <h2 className="m-text-2 gr-title">Started on Lot 9</h2>
        <p className="m-text gr-lede">Some stalls never leave. Some grow up and get a front door of their own, and still come back on Sundays.</p>
      </div>
      <div className="gr-rows l-wrap" data-8b-items="" data-8b-fixed="2">
        <article className="gr-row" style={{ '--graduates-figure-gr-photo-rotate-from': "-4deg" } as CSSProperties}>
          <figure className="gr-photo">
            <img src="https://images.unsplash.com/photo-1771694583810-db9568dc9b8d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bm9vZGxlcyUyMHdvayUyMGZsYW1lfGVufDF8MHx8fDE3OTE0NjY3NjV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=60" width="1600" height="1063" loading="lazy" alt="A chef smiling over a flaming wok" />
          </figure>
          <div className="gr-text g-accent">
            <h3 className="m-text-3">Mama Wu's</h3>
            <p className="m-text-4">Stall 2019 · Dumpling house 2023</p>
            <p className="m-text">Wu Lian folded dumplings at a folding table under a borrowed gazebo. Four winters of queues later she opened forty seats on Canal Street, and she still brings a stall here on Sundays.</p>
          </div>
        </article>
        <article className="gr-row gr-row--flip" style={{ '--graduates-figure-gr-photo-rotate-from': "4deg" } as CSSProperties}>
          <figure className="gr-photo">
            <img src="https://images.unsplash.com/photo-1790009602009-5dc107122d00?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2hlZiUyMHBvcnRyYWl0JTIwYXByb24lMjBmb29kJTIwdHJ1Y2t8ZW58MXwxfHx8MTc5MTQ2Njc5N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" width="1600" height="2400" loading="lazy" alt="A cook in a striped apron handing a paper bag across the counter" />
          </figure>
          <div className="gr-text g-dark">
            <h3 className="m-text-3">Smoke Signal</h3>
            <p className="m-text-4">Stall 2021 · Smokehouse 2025</p>
            <p className="m-text">Dele welded his first smoker out of an oil drum and sold out by eight every Friday. The smokehouse on Mill Lane now has a waiting list; the drum stands by its door.</p>
          </div>
        </article>
      </div>
      <div className="gr-cta l-wrap">
        <a className="m-link" href="#trade">Apply for a pitch</a>
      </div>
    </section>
  );
}
