/** timetable: the week as seven day columns, each with one or two classes (time, style, level, teacher), and a closing line */
export default function Timetable() {
  return (
    <section id="timetable" data-8b-section="timetable" aria-labelledby="timetable-title">
      <span className="tt__plus m-plus" data-8b-motion="spinIn" aria-hidden="true" />
      {" "}
      <div className="wrap">
        <div className="tt__head">
          <h2 id="timetable-title" className="tt__title m-text-2">This week on the floor</h2>
          <p className="tt__lead m-text-4">Fourteen classes and one open night. Beginners' classes need no experience at all; improvers' classes suit anyone with a term behind them.</p>
        </div>
        <div className="tt__week" data-8b-items=":scope > .tt__day" data-8b-motion="beatIn" data-8b-enter="86%">
          <div className="tt__day" data-8b-items=":scope > .tt__class">
            <h3 className="m-text-3">Monday</h3>
            <article className="tt__class m-surface">
              <p className="m-text-3">18:30–19:30</p>
              <p className="tt__style m-text-4">Hip-hop</p>
              <p className="m-text-3">Beginners</p>
              <p className="tt__who m-text-3">with Kofi</p>
            </article>
            <article className="tt__class m-surface-2">
              <p className="m-text-3">19:45–20:45</p>
              <p className="tt__style m-text-4">Salsa</p>
              <p className="m-text-3">Beginners</p>
              <p className="tt__who m-text-3">with Marco</p>
            </article>
          </div>
          <div className="tt__day" data-8b-items=":scope > .tt__class">
            <h3 className="m-text-3">Tuesday</h3>
            <article className="tt__class m-surface-3">
              <p className="m-text-3">18:30–19:30</p>
              <p className="tt__style m-text-4">Contemporary</p>
              <p className="m-text-3">Open level</p>
              <p className="tt__who m-text-3">with Ines</p>
            </article>
            <article className="tt__class m-surface-2">
              <p className="m-text-3">19:45–20:45</p>
              <p className="tt__style m-text-4">Bachata</p>
              <p className="m-text-3">Beginners</p>
              <p className="tt__who m-text-3">with Marco</p>
            </article>
          </div>
          <div className="tt__day" data-8b-items=":scope > .tt__class">
            <h3 className="m-text-3">Wednesday</h3>
            <article className="tt__class m-surface-4">
              <p className="m-text-3">18:30–19:30</p>
              <p className="tt__style m-text-4">Heels</p>
              <p className="m-text-3">Beginners</p>
              <p className="tt__who m-text-3">with Tash</p>
            </article>
            <article className="tt__class m-surface">
              <p className="m-text-3">19:45–20:45</p>
              <p className="tt__style m-text-4">Hip-hop</p>
              <p className="m-text-3">Improvers</p>
              <p className="tt__who m-text-3">with Kofi</p>
            </article>
          </div>
          <div className="tt__day" data-8b-items=":scope > .tt__class">
            <h3 className="m-text-3">Thursday</h3>
            <article className="tt__class m-surface-5">
              <p className="m-text-3">18:30–19:30</p>
              <p className="tt__style m-text-4">Swing</p>
              <p className="m-text-3">Beginners</p>
              <p className="tt__who m-text-3">with Dev</p>
            </article>
            <article className="tt__class m-surface-2">
              <p className="m-text-3">19:45–20:45</p>
              <p className="tt__style m-text-4">Salsa</p>
              <p className="m-text-3">Improvers</p>
              <p className="tt__who m-text-3">with Marco</p>
            </article>
          </div>
          <div className="tt__day" data-8b-items=":scope > .tt__class">
            <h3 className="m-text-3">Friday</h3>
            <article className="tt__class tt__class--wide m-surface">
              <p className="m-text-3">19:00–21:00</p>
              <p className="tt__style m-text-4">Open class</p>
              <p className="m-text-3">All styles, all levels</p>
              <p className="tt__who m-text-3">with the whole team</p>
            </article>
          </div>
          <div className="tt__day" data-8b-items=":scope > .tt__class">
            <h3 className="m-text-3">Saturday</h3>
            <article className="tt__class m-surface-3">
              <p className="m-text-3">11:00–12:00</p>
              <p className="tt__style m-text-4">Contemporary</p>
              <p className="m-text-3">Beginners</p>
              <p className="tt__who m-text-3">with Ines</p>
            </article>
            <article className="tt__class m-surface-4">
              <p className="m-text-3">12:30–13:30</p>
              <p className="tt__style m-text-4">Heels</p>
              <p className="m-text-3">Improvers</p>
              <p className="tt__who m-text-3">with Tash</p>
            </article>
          </div>
          <div className="tt__day" data-8b-items=":scope > .tt__class">
            <h3 className="m-text-3">Sunday</h3>
            <article className="tt__class m-surface-5">
              <p className="m-text-3">11:00–12:00</p>
              <p className="tt__style m-text-4">Swing</p>
              <p className="m-text-3">Open level</p>
              <p className="tt__who m-text-3">with Dev</p>
            </article>
            <article className="tt__class m-surface-2">
              <p className="m-text-3">12:30–13:30</p>
              <p className="tt__style m-text-4">Bachata</p>
              <p className="m-text-3">Improvers</p>
              <p className="tt__who m-text-3">with Marco</p>
            </article>
          </div>
        </div>
        <div className="tt__foot">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a class</span>
          </a>
          {" "}
          <p className="m-text-6">Classes run all year except 24 December to 2 January.</p>
        </div>
      </div>
    </section>
  );
}
