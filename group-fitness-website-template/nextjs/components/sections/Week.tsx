import type { CSSProperties } from 'react';

/** week: a seven-day timetable of class slots with times and coaches */
export default function Week() {
  return (
    <section id="week" data-8b-section="week" aria-labelledby="week-title">
      <span className="wk__st wk__st--1" data-8b-motion="spin" data-turn="180" aria-hidden="true" style={{ '--spin-rotate-from': "-90deg", '--spin-rotate-to': "90deg" } as CSSProperties}>
        <svg className="m-sticker-2" aria-hidden="true" focusable="false">
          <use href="#st-disc" />
        </svg>
      </span>
      {" "}
      <div className="wk__head">
        <h2 className="m-text-2" id="week-title" data-8b-motion="rise" data-8b-items=":scope > span"><span>This week</span> <span>on the floor</span></h2>
        <div>
          <p className="m-text-5">Twenty-four classes, early, at lunch and after work. Book up to seven days ahead; cancel up to two hours before.</p>
          <div className="wk__cta">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a class</span>
            </a>
            <a className="m-link m-text-3" href="#passes">See the passes</a>
          </div>
        </div>
      </div>
      <div className="wk__days">
        <div className="wk__day">
          <h3 className="m-text-2">Mon</h3>
          <ul className="wk__list" data-8b-items=":scope > li" data-8b-motion="stamp">
            <li className="wk__slot m-surface">
              <span className="m-text-3">07:00</span>
              <span className="m-text"><strong>Step &amp; Sweat</strong> with Bev</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">12:15</span>
              <span className="m-text"><strong>Pump</strong> with Marco</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">18:00</span>
              <span className="m-text"><strong>Box Burn</strong> with Dani</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">19:15</span>
              <span className="m-text"><strong>Dance Cardio</strong> with Theo</span>
            </li>
          </ul>
        </div>
        <div className="wk__day">
          <h3 className="m-text-2">Tue</h3>
          <ul className="wk__list" data-8b-items=":scope > li" data-8b-motion="stamp">
            <li className="wk__slot m-surface">
              <span className="m-text-3">07:00</span>
              <span className="m-text"><strong>Jump</strong> with Dani</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">18:00</span>
              <span className="m-text"><strong>Skate Fit</strong> with Theo</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">19:15</span>
              <span className="m-text"><strong>Stretch &amp; Unwind</strong> with Bev</span>
            </li>
          </ul>
        </div>
        <div className="wk__day">
          <h3 className="m-text-2">Wed</h3>
          <ul className="wk__list" data-8b-items=":scope > li" data-8b-motion="stamp">
            <li className="wk__slot m-surface">
              <span className="m-text-3">07:00</span>
              <span className="m-text"><strong>Pump</strong> with Marco</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">12:15</span>
              <span className="m-text"><strong>Step &amp; Sweat</strong> with Bev</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">18:00</span>
              <span className="m-text"><strong>Dance Cardio</strong> with Theo</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">19:15</span>
              <span className="m-text"><strong>Box Burn</strong> with Dani</span>
            </li>
          </ul>
        </div>
        <div className="wk__day">
          <h3 className="m-text-2">Thu</h3>
          <ul className="wk__list" data-8b-items=":scope > li" data-8b-motion="stamp">
            <li className="wk__slot m-surface">
              <span className="m-text-3">07:00</span>
              <span className="m-text"><strong>Box Burn</strong> with Dani</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">18:00</span>
              <span className="m-text"><strong>Pump</strong> with Marco</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">19:15</span>
              <span className="m-text"><strong>Skate Fit</strong> with Theo</span>
            </li>
          </ul>
        </div>
        <div className="wk__day">
          <h3 className="m-text-2">Fri</h3>
          <ul className="wk__list" data-8b-items=":scope > li" data-8b-motion="stamp">
            <li className="wk__slot m-surface">
              <span className="m-text-3">07:00</span>
              <span className="m-text"><strong>Step &amp; Sweat</strong> with Bev</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">12:15</span>
              <span className="m-text"><strong>Jump</strong> with Dani</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">17:30</span>
              <span className="m-text"><strong>Dance Cardio</strong> with Theo</span>
            </li>
          </ul>
        </div>
        <div className="wk__day">
          <h3 className="m-text-2">Sat</h3>
          <ul className="wk__list" data-8b-items=":scope > li" data-8b-motion="stamp">
            <li className="wk__slot m-surface">
              <span className="m-text-3">09:00</span>
              <span className="m-text"><strong>Step &amp; Sweat</strong> with Bev</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">10:15</span>
              <span className="m-text"><strong>Box Burn</strong> with Dani</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">11:30</span>
              <span className="m-text"><strong>Skate Fit</strong> with Theo</span>
            </li>
          </ul>
        </div>
        <div className="wk__day">
          <h3 className="m-text-2">Sun</h3>
          <ul className="wk__list" data-8b-items=":scope > li" data-8b-motion="stamp">
            <li className="wk__slot m-surface">
              <span className="m-text-3">10:00</span>
              <span className="m-text"><strong>Stretch &amp; Unwind</strong> with Bev</span>
            </li>
            <li className="wk__slot m-surface">
              <span className="m-text-3">11:15</span>
              <span className="m-text"><strong>Pump</strong> with Marco</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
