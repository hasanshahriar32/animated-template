import type { CSSProperties } from 'react';

/** week: the week as a sliding-tile board: seven nights and a booking cell (animation: scene:week) */
export default function Week() {
  return (
    <section id="week" data-8b-section="week" aria-labelledby="week-title">
      <div className="wk-stage">
        <div className="wk-head">
          <p className="m-echo" style={{ '--len': "8" } as CSSProperties} data-8b-motion="slice" data-8b-enter="85%">The week</p>
          <h2 className="m-text-4" id="week-title">Something on every night but Monday</h2>
        </div>
        <ol className="wk-board" data-8b-items=":scope > .wk-day" data-8b-fixed="7">
          <li className="wk-day wk-day--1">
            <h3 className="m-text-5">Mon</h3>
            <p className="m-text-2 wk-what">Closed</p>
            <p className="wk-line">We re-sort the shelves and hunt for missing pieces.</p>
          </li>
          <li className="wk-day wk-day--2">
            <h3 className="m-text-5">Tue</h3>
            <p className="m-text-2 wk-what">Learn-to-play night</p>
            <p className="m-text-2 wk-when">18:00–23:00</p>
            <p className="wk-line">A guide teaches one new game to every table.</p>
          </li>
          <li className="wk-day wk-day--3">
            <h3 className="m-text-5">Wed</h3>
            <p className="m-text-2 wk-what">Two-player league</p>
            <p className="m-text-2 wk-when">From 19:00</p>
            <p className="wk-line">Eight weeks, a new opponent each week.</p>
          </li>
          <li className="wk-day wk-day--4">
            <h3 className="m-text-5">Thu</h3>
            <p className="m-text-2 wk-what">Prototype night</p>
            <p className="m-text-2 wk-when">From 18:30</p>
            <p className="wk-line">Test unfinished games from local designers.</p>
          </li>
          <li className="wk-day wk-day--5">
            <h3 className="m-text-5">Fri</h3>
            <p className="m-text-2 wk-what">Big box Friday</p>
            <p className="m-text-2 wk-when">17:00–late</p>
            <p className="wk-line">Four-hour games on reserved tables.</p>
          </li>
          <li className="wk-day wk-day--6">
            <h3 className="m-text-5">Sat</h3>
            <p className="m-text-2 wk-what">Family morning</p>
            <p className="m-text-2 wk-when">11:00–13:00</p>
            <p className="wk-line">The café to under-12s and their grown-ups.</p>
          </li>
          <li className="wk-day wk-day--7">
            <h3 className="m-text-5">Sun</h3>
            <p className="m-text-2 wk-what">Slow Sunday</p>
            <p className="m-text-2 wk-when">11:00–20:00</p>
            <p className="wk-line">Long co-op games, puzzles and pastries.</p>
          </li>
        </ol>
        <div className="wk-slot">
          <p className="m-text-2">Friday tables go by Wednesday.</p>
          {" "}
          <a className="m-btn" href="#visit">
            <span className="m-btn__label">Book a night</span>
          </a>
        </div>
      </div>
    </section>
  );
}
