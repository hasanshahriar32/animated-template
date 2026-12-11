/** nights: "The lights go on underwater": dusk ground, a glowing pool photo and three dated event tiles (animation: scene:nights) */
export default function Nights() {
  return (
    <section id="nights" data-8b-section="nights" aria-labelledby="nights-title">
      <div className="nt-wrap u-wrap">
        <div className="nt-head">
          <h2 className="m-text-3" id="nights-title">The lights go on underwater</h2>
          <p className="m-text-7">On summer evenings the lido stays open late. The pool glows from below, the kiosk keeps the urn on and a few nights a season are something else entirely.</p>
        </div>
        <div className="m-photo nt-photo">
          <img loading="lazy" src="https://images.unsplash.com/photo-1778154997569-8d10cab6df66?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cG9vbCUyMGF0JTIwbmlnaHQlMjBsaWdodHN8ZW58MXwwfHx8MTc5MTQ1NDM5OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" width="1100" height="733" alt="A pool glowing pale blue in the dark" />
        </div>
        <ul className="nt-events" data-8b-items=":scope > .nt-event">
          <li className="nt-event m-surface">
            <p className="m-text-8">
              <time dateTime="2026-08-15T20:30">Saturday 15 August, 20:30</time>
            </p>
            <h3 className="m-text-4">Lido cinema</h3>
            <p className="m-text">A film on a screen over the deep end. Watch from the water on a float or from a deckchair on the lawn.</p>
            {" "}
            <a className="m-link" href="#visit">Ask about tickets</a>
          </li>
          <li className="nt-event m-surface-3">
            <p className="m-text-8">
              <time dateTime="2026-08-28T19:30">Friday 28 August, 19:30</time>
            </p>
            <h3 className="m-text-4">Glow swim</h3>
            <p className="m-text">Music, floats and glow sticks for 12 to 16 year olds, with lifeguards and a quiet room for parents.</p>
            {" "}
            <a className="m-link" href="#visit">Ask about tickets</a>
          </li>
          <li className="nt-event m-surface-2">
            <p className="m-text-8">
              <time dateTime="2026-09-26T20:00">Saturday 26 September, 20:00</time>
            </p>
            <h3 className="m-text-4">Full moon swim</h3>
            <p className="m-text">The pool lights go off for an hour of swimming by moonlight, then hot chocolate by the sauna.</p>
            {" "}
            <a className="m-link" href="#visit">Ask about tickets</a>
          </li>
        </ul>
      </div>
    </section>
  );
}
