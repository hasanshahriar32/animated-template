/** schedule: six hours of the day over a held lake photo that goes from morning mist to night; the hour at the middle of the screen lights up (animation: scene:day-light) */
export default function Day() {
  return (
    <section id="day" data-8b-section="schedule" aria-labelledby="day-title">
      <div className="dy-stage-wrap">
        <div className="dy-stage">
          <img className="dy-photo dy-morning" src="https://images.unsplash.com/photo-1761880702819-b2ba3973d00d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Zm9nZ3klMjBwaW5lJTIwZm9yZXN0JTIwbGFrZXxlbnwxfDB8fHwxNzkxMzg0MTI3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="Morning mist over the lake and the pines on the far shore" width="1600" height="1067" loading="lazy" />
          {" "}
          <img className="dy-photo dy-night" src="https://images.unsplash.com/photo-1782827928667-d99a358cb278?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8c2F1bmElMjBjYWJpbiUyMGxha2UlMjBuaWdodHxlbnwxfDB8fHwxNzkxMzg0MjEwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A lit cabin on the water at night below dark mountains" width="1600" height="1067" loading="lazy" />
          {" "}
          <span className="dy-tint dy-tint--dawn" />
          {" "}
          <span className="dy-tint dy-tint--dusk" />
          {" "}
          <span className="dy-shade" />
        </div>
      </div>
      <div className="dy-content l-sec">
        <p className="m-rail">A day</p>
        <h2 id="day-title" className="m-text-3">
          <span>A day at Brume,</span>
          <span>mist to lanterns</span>
        </h2>
        <ol className="dy-hours" data-8b-items=":scope > .dy-hour">
          <li className="dy-hour">
            <time className="m-text-7" dateTime="08:00">08:00</time>
            <p className="m-text">Doors open with the mist still on the water. Coffee and rye bread by the stove.</p>
          </li>
          <li className="dy-hour">
            <time className="m-text-7" dateTime="10:30">10:30</time>
            <p className="m-text">First round. The window sauna is quiet and the lake lies flat as glass.</p>
          </li>
          <li className="dy-hour">
            <time className="m-text-7" dateTime="13:00">13:00</time>
            <p className="m-text">Lunch at the long table: soup of the day, smoked trout, pickles from the cellar.</p>
          </li>
          <li className="dy-hour">
            <time className="m-text-7" dateTime="15:00">15:00</time>
            <p className="m-text">The smoke sauna opens. Our sauna masters pour with birch, mint and tar.</p>
          </li>
          <li className="dy-hour">
            <time className="m-text-7" dateTime="18:30">18:30</time>
            <p className="m-text">Lanterns go out along the jetty and the evening swimmers arrive from town.</p>
          </li>
          <li className="dy-hour">
            <time className="m-text-7" dateTime="22:00">22:00</time>
            <p className="m-text">Last call at the stove. The house goes dark and the lake keeps the quiet.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
