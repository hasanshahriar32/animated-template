/** day: timetable of eleven rows from 05:45 to 21:00 on a colour field that passes from dawn to night (animation: scene:day) */
export default function Day() {
  return (
    <section id="day" className="day" data-8b-section="day">
      <div className="day__back" aria-hidden="true">
        <div className="day__field" />
      </div>
      <div className="day__head" data-band="dawn">
        <h2 className="m-text-3">A day at Tarn</h2>
        <p className="m-text-4">The same day, every day of every retreat. It is easier than it looks.</p>
      </div>
      <ol className="day__list" data-8b-items="">
        <li className="day__row" data-band="dawn">
          <time className="m-text-3 day__time" dateTime="05:45">05:45</time>
          {" "}
          <h3 className="m-text-5 day__what">Wake bell</h3>
          <p className="m-text day__note">One bell along the corridor, then tea in the hall.</p>
        </li>
        <li className="day__row" data-band="dawn">
          <time className="m-text-3 day__time" dateTime="06:15">06:15</time>
          {" "}
          <h3 className="m-text-5 day__what">First sitting</h3>
          <p className="m-text day__note">Forty minutes, then ten of slow walking.</p>
        </li>
        <li className="day__row" data-band="morning">
          <time className="m-text-3 day__time" dateTime="07:15">07:15</time>
          {" "}
          <h3 className="m-text-5 day__what">Breakfast</h3>
          <p className="m-text day__note">Porridge and fruit, eaten in silence.</p>
        </li>
        <li className="day__row" data-band="morning">
          <time className="m-text-3 day__time" dateTime="08:30">08:30</time>
          {" "}
          <h3 className="m-text-5 day__what">Work period</h3>
          <p className="m-text day__note">An hour of sweeping, chopping or washing up.</p>
        </li>
        <li className="day__row" data-band="noon">
          <time className="m-text-3 day__time" dateTime="10:00">10:00</time>
          {" "}
          <h3 className="m-text-5 day__what">Sitting and walking</h3>
          <p className="m-text day__note">Two rounds, with instructions for new people.</p>
        </li>
        <li className="day__row" data-band="noon">
          <time className="m-text-3 day__time" dateTime="12:30">12:30</time>
          {" "}
          <h3 className="m-text-5 day__what">Lunch</h3>
          <p className="m-text day__note">The main meal. Silence ends when the bowls are washed.</p>
        </li>
        <li className="day__row" data-band="afternoon">
          <time className="m-text-3 day__time" dateTime="13:30">13:30</time>
          {" "}
          <h3 className="m-text-5 day__what">Rest</h3>
          <p className="m-text day__note">Sleep, read, or walk the shore.</p>
        </li>
        <li className="day__row" data-band="afternoon">
          <time className="m-text-3 day__time" dateTime="15:30">15:30</time>
          {" "}
          <h3 className="m-text-5 day__what">Talk and questions</h3>
          <p className="m-text day__note">A plain talk, then any question at all.</p>
        </li>
        <li className="day__row" data-band="evening">
          <time className="m-text-3 day__time" dateTime="17:30">17:30</time>
          {" "}
          <h3 className="m-text-5 day__what">Supper</h3>
          <p className="m-text day__note">Soup and bread by the stove.</p>
        </li>
        <li className="day__row" data-band="dusk">
          <time className="m-text-3 day__time" dateTime="19:00">19:00</time>
          {" "}
          <h3 className="m-text-5 day__what">Evening sitting</h3>
          <p className="m-text day__note">Candles in the hall, then the last bell.</p>
        </li>
        <li className="day__row" data-band="night">
          <time className="m-text-3 day__time" dateTime="21:00">21:00</time>
          {" "}
          <h3 className="m-text-5 day__what">Silence</h3>
          <p className="m-text day__note">Until the wake bell. The stars are worth a look.</p>
        </li>
      </ol>
    </section>
  );
}
