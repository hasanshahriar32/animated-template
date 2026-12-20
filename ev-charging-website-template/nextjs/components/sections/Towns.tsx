/** towns: four rows of town names set in giant type and a postcode finder (animation: scene:towns) */
export default function Towns() {
  return (
    <section id="towns" data-8b-section="towns">
      <div className="l-wrap">
        <div className="tw__head">
          <h2 className="m-text-6">Open in 38 towns across the North, with four more by spring.</h2>
        </div>
      </div>
      <div className="tw__rows">
        <p className="tw__row">Leeds—Bradford—York—Harrogate—Wakefield</p>
        <p className="tw__row">Hull—Doncaster—Sheffield—Barnsley—Halifax</p>
        <p className="tw__row tw__row--new">Huddersfield—Ripon—Scarborough—Selby—Skipton</p>
        <p className="tw__row">Durham—Darlington—Middlesbrough—Lancaster—Preston</p>
      </div>
      <div className="l-wrap">
        <form data-8b-placeholder="form" className="m-surface tw__finder" action="#towns" data-done="Showing hubs near “{q}”: the three closest are on the live map, nearest first." data-empty="Type a postcode or a town first.">
          <h3 className="m-text-3">Find the nearest hub</h3>
          <div>
            <label className="m-text-4" htmlFor="tw-q">Postcode or town</label>
            <input className="m-field" id="tw-q" name="q" type="text" autoComplete="postal-code" placeholder="LS5 0ZZ or Harrogate" />
          </div>
          {" "}
          <button className="m-btn" type="submit">
            <span className="m-btn__label">Find hubs</span>
          </button>
          {" "}
          <p className="m-text tw__status" role="status" aria-live="polite" />
        </form>
      </div>
    </section>
  );
}
