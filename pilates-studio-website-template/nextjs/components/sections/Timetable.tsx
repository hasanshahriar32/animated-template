/** timetable: a week of classes in seven day columns, Reformer slots filled coral, with a booking button */
export default function Timetable() {
  return (
    <section id="timetable" data-8b-section="timetable" aria-labelledby="timetable-title">
      <header className="tt-head">
        <h2 className="m-text-3" id="timetable-title" data-8b-motion="rise">This week on the floor</h2>
        <div className="tt-head-copy" data-8b-motion="rise">
          <p className="m-text">Filled slots are Reformer classes. Book up to two weeks ahead; cancel up to twelve hours before and the place goes back on your pass.</p>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a place</span>
          </a>
        </div>
      </header>
      <div className="tt-week" data-8b-items=":scope > .tt-day">
        <div className="tt-day" data-8b-motion="glide">
          <h3 className="m-text-4">Mon</h3>
          <ul className="tt-list" data-8b-items=":scope > li">
            <li className="tt-slot m-surface-2">
              <time className="m-text-7">07:00</time>
              <span className="tt-class m-text-4">Reformer</span>
              <span className="m-text-7">Callum</span>
            </li>
            <li className="tt-slot m-surface">
              <time className="m-text-7">12:15</time>
              <span className="tt-class m-text-4">Mat</span>
              <span className="m-text-7">Marisol</span>
            </li>
            <li className="tt-slot m-surface-2">
              <time className="m-text-7">18:00</time>
              <span className="tt-class m-text-4">Reformer</span>
              <span className="m-text-7">Isla</span>
            </li>
            <li className="tt-slot m-surface">
              <time className="m-text-7">19:15</time>
              <span className="tt-class m-text-4">Tower</span>
              <span className="m-text-7">Isla</span>
            </li>
          </ul>
        </div>
        <div className="tt-day" data-8b-motion="glide">
          <h3 className="m-text-4">Tue</h3>
          <ul className="tt-list" data-8b-items=":scope > li">
            <li className="tt-slot m-surface-2">
              <time className="m-text-7">07:00</time>
              <span className="tt-class m-text-4">Reformer</span>
              <span className="m-text-7">Callum</span>
            </li>
            <li className="tt-slot m-surface">
              <time className="m-text-7">10:00</time>
              <span className="tt-class m-text-4">Mat</span>
              <span className="m-text-7">Mothers · Marisol</span>
            </li>
            <li className="tt-slot m-surface">
              <time className="m-text-7">18:30</time>
              <span className="tt-class m-text-4">Tower</span>
              <span className="m-text-7">Backs · Isla</span>
            </li>
            <li className="tt-slot m-surface">
              <time className="m-text-7">19:30</time>
              <span className="tt-class m-text-4">Ring</span>
              <span className="m-text-7">Tom</span>
            </li>
          </ul>
        </div>
        <div className="tt-day" data-8b-motion="glide">
          <h3 className="m-text-4">Wed</h3>
          <ul className="tt-list" data-8b-items=":scope > li">
            <li className="tt-slot m-surface-2">
              <time className="m-text-7">07:00</time>
              <span className="tt-class m-text-4">Reformer</span>
              <span className="m-text-7">Callum</span>
            </li>
            <li className="tt-slot m-surface-2">
              <time className="m-text-7">12:15</time>
              <span className="tt-class m-text-4">Reformer</span>
              <span className="m-text-7">Isla</span>
            </li>
            <li className="tt-slot m-surface-2">
              <time className="m-text-7">18:00</time>
              <span className="tt-class m-text-4">Reformer</span>
              <span className="m-text-7">Runners · Callum</span>
            </li>
            <li className="tt-slot m-surface">
              <time className="m-text-7">19:15</time>
              <span className="tt-class m-text-4">Mat</span>
              <span className="m-text-7">Marisol</span>
            </li>
          </ul>
        </div>
        <div className="tt-day" data-8b-motion="glide">
          <h3 className="m-text-4">Thu</h3>
          <ul className="tt-list" data-8b-items=":scope > li">
            <li className="tt-slot m-surface-2">
              <time className="m-text-7">07:00</time>
              <span className="tt-class m-text-4">Reformer</span>
              <span className="m-text-7">Tom</span>
            </li>
            <li className="tt-slot m-surface">
              <time className="m-text-7">10:00</time>
              <span className="tt-class m-text-4">Mat</span>
              <span className="m-text-7">Sixty plus · Isla</span>
            </li>
            <li className="tt-slot m-surface">
              <time className="m-text-7">18:00</time>
              <span className="tt-class m-text-4">Tower</span>
              <span className="m-text-7">Isla</span>
            </li>
            <li className="tt-slot m-surface-2">
              <time className="m-text-7">19:15</time>
              <span className="tt-class m-text-4">Reformer</span>
              <span className="m-text-7">Callum</span>
            </li>
          </ul>
        </div>
        <div className="tt-day" data-8b-motion="glide">
          <h3 className="m-text-4">Fri</h3>
          <ul className="tt-list" data-8b-items=":scope > li">
            <li className="tt-slot m-surface-2">
              <time className="m-text-7">07:00</time>
              <span className="tt-class m-text-4">Reformer</span>
              <span className="m-text-7">Callum</span>
            </li>
            <li className="tt-slot m-surface">
              <time className="m-text-7">12:15</time>
              <span className="tt-class m-text-4">Ring</span>
              <span className="m-text-7">Tom</span>
            </li>
            <li className="tt-slot m-surface-2">
              <time className="m-text-7">17:30</time>
              <span className="tt-class m-text-4">Reformer</span>
              <span className="m-text-7">Isla</span>
            </li>
          </ul>
        </div>
        <div className="tt-day" data-8b-motion="glide">
          <h3 className="m-text-4">Sat</h3>
          <ul className="tt-list" data-8b-items=":scope > li">
            <li className="tt-slot m-surface-2">
              <time className="m-text-7">08:30</time>
              <span className="tt-class m-text-4">Reformer</span>
              <span className="m-text-7">Tom</span>
            </li>
            <li className="tt-slot m-surface-2">
              <time className="m-text-7">10:00</time>
              <span className="tt-class m-text-4">Reformer</span>
              <span className="m-text-7">Isla</span>
            </li>
            <li className="tt-slot m-surface">
              <time className="m-text-7">11:30</time>
              <span className="tt-class m-text-4">Mat</span>
              <span className="m-text-7">Marisol</span>
            </li>
          </ul>
        </div>
        <div className="tt-day" data-8b-motion="glide">
          <h3 className="m-text-4">Sun</h3>
          <ul className="tt-list" data-8b-items=":scope > li">
            <li className="tt-slot m-surface-2">
              <time className="m-text-7">10:00</time>
              <span className="tt-class m-text-4">Reformer</span>
              <span className="m-text-7">Callum</span>
            </li>
            <li className="tt-slot m-surface">
              <time className="m-text-7">11:30</time>
              <span className="tt-class m-text-4">Mat</span>
              <span className="m-text-7">Release · Tom</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
