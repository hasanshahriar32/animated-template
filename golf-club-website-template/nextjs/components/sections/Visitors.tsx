/** visitors: a portrait photo, a table of six green fees and a tee time request form (animation: scene:visitors) */
export default function Visitors() {
  return (
    <section id="visitors" data-8b-section="visitors">
      <div className="vs-grid grid12 wrap">
        <figure className="vs-photo">
          <img src="https://images.unsplash.com/photo-1654227651884-99af2fdab3cb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Z29sZiUyMGZsYWd8ZW58MXwxfHx8MTc5MTU3MTE2OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" width="1600" height="2400" alt="Late sun on a green and its bunkers, low dunes beyond" />
        </figure>
        <div className="vs-text">
          <h2 className="vs-label m-text-2">Visitors</h2>
          <p className="vs-lead m-text-3" data-8b-motion="rise" data-8b-split="lines">Visitors tee off every day from 9:30, and after 2 pm at weekends.</p>
          <table className="vs-fees m-text-2">
            <caption className="sr-only">Green fees for one round</caption>
            {" "}
            <tbody data-8b-items="">
              <tr>
                <th scope="row">Summer weekday</th>
                <td>April to October</td>
                <td>£95</td>
              </tr>
              <tr>
                <th scope="row">Summer weekend</th>
                <td>After 2 pm</td>
                <td>£120</td>
              </tr>
              <tr>
                <th scope="row">Winter weekday</th>
                <td>November to March</td>
                <td>£55</td>
              </tr>
              <tr>
                <th scope="row">Winter weekend</th>
                <td>After noon</td>
                <td>£70</td>
              </tr>
              <tr>
                <th scope="row">Twilight</th>
                <td>May to August, from 4 pm</td>
                <td>£65</td>
              </tr>
              <tr>
                <th scope="row">Junior</th>
                <td>Under 18, with an adult</td>
                <td>£20</td>
              </tr>
            </tbody>
          </table>
          <form data-8b-placeholder="form" className="vs-form" action="#" method="post">
            <label className="m-field">
              <span className="m-field__label">Your name</span>
              <input className="m-field__control" name="name" type="text" autoComplete="name" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Email</span>
              <input className="m-field__control" name="email" type="email" autoComplete="email" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Date</span>
              <input className="m-field__control" name="date" type="date" required />
            </label>
            {" "}
            <label className="m-field">
              <span className="m-field__label">Players</span>
              <select className="m-field__control" name="players" defaultValue="2 players">
                <option>1 player</option>
                <option>2 players</option>
                <option>3 players</option>
                <option>4 players</option>
              </select>
            </label>
            {" "}
            <label className="m-field vs-wide">
              <span className="m-field__label">Time of day</span>
              <select className="m-field__control" name="time">
                <option>Morning, from 9:30</option>
                <option>Midday</option>
                <option>Afternoon</option>
                <option>Twilight, from 4 pm</option>
              </select>
            </label>
            {" "}
            <label className="m-field vs-wide">
              <span className="m-field__label">Anything we should know</span>
              <textarea className="m-field__control" name="message" rows={3} />
            </label>
            {" "}
            <div className="vs-send vs-wide">
              <button className="m-btn" type="submit">
                <span className="m-btn__label">Request a tee time</span>
              </button>
              {" "}
              <p className="vs-status m-text-2" role="status" data-error="Please add your name, email and a date." data-done="Thank you. The pro shop will confirm your tee time by email within a day." />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
