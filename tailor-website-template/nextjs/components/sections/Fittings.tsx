/** fittings: four steps as extra-wide words joined by dashes; the track travels sideways while the section is held, photos open as they arrive (animation: scene:fittings-track) */
export default function Fittings() {
  return (
    <section id="fittings" className="ft" data-8b-section="fittings">
      <div className="u-head ft-head">
        <h2 className="m-text-5" data-8b-motion="rise" data-8b-enter="90%" data-8b-split="lines">Three fittings, twelve weeks</h2>
        <div>
          <p className="m-text">No coat leaves the workroom on a first try. Each fitting moves it closer to the way you stand, sit and reach, and each is booked around your diary.</p>
        </div>
      </div>
      <div className="ft-stage">
        <div className="ft-view">
          <ol className="ft-track" data-8b-items=":scope > .ft-step">
            <li className="ft-step">
              <h3 className="m-text-4 ft-word">Measure</h3>
              <div className="ft-joint">
                <p className="m-text-2 ft-note"><span className="m-text-6 ft-num">Step 1</span>Twenty-six measures and notes on how you stand; your pattern is drafted by hand that week.</p>
                {" "}
                <span className="ft-dash" aria-hidden="true" />
              </div>
              <figure className="m-pill ft-photo">
                <img src="https://images.unsplash.com/photo-1637666418115-305af1338928?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8dGFwZSUyMG1lYXN1cmUlMjBzaG91bGRlcnMlMjBqYWNrZXR8ZW58MXwwfHx8MTc5MTQwNTIxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" alt="Loops of tailor’s tape measure lit gold" width="3071" height="2047" loading="lazy" />
              </figure>
            </li>
            <li className="ft-step">
              <h3 className="m-text-4 ft-word">Baste</h3>
              <div className="ft-joint">
                <p className="m-text-2 ft-note"><span className="m-text-6 ft-num">Step 2</span>A coat held together with loose white stitches, opened and chalked again on you.</p>
                {" "}
                <span className="ft-dash" aria-hidden="true" />
              </div>
              <figure className="m-pill ft-photo">
                <img src="https://images.unsplash.com/photo-1633655442168-c6ef0ed2f984?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c3VpdCUyMG1hbm5lcXVpbiUyMHdvcmtzaG9wfGVufDF8MHx8fDE3OTE0MDUxMzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" alt="A brown jacket on a dress form with a paper pattern piece pinned at the shoulder" width="3091" height="2048" loading="lazy" />
              </figure>
            </li>
            <li className="ft-step">
              <h3 className="m-text-4 ft-word">Forward</h3>
              <div className="ft-joint">
                <p className="m-text-2 ft-note"><span className="m-text-6 ft-num">Step 3</span>Pockets, lapels and sleeves in place; the balance and the collar are set.</p>
                {" "}
                <span className="ft-dash" aria-hidden="true" />
              </div>
              <figure className="m-pill ft-photo">
                <img src="https://images.unsplash.com/photo-1621533463397-f292bd0745f9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dGFpbG9yJTIwZml0dGluZyUyMGphY2tldCUyMGNsaWVudHxlbnwxfDB8fHwxNzkxNDA1MjEyfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" alt="A tailor adjusting the front of a client’s navy jacket" width="4240" height="2384" loading="lazy" />
              </figure>
            </li>
            <li className="ft-step">
              <h3 className="m-text-4 ft-word">Finish</h3>
              <div className="ft-joint">
                <p className="m-text-2 ft-note"><span className="m-text-6 ft-num">Step 4</span>Hand-sewn buttonholes, a last press, and the suit goes home with you.</p>
                {" "}
                <span className="ft-dash" aria-hidden="true" />
              </div>
              <figure className="m-pill ft-photo">
                <img src="https://images.unsplash.com/photo-1644375857048-f6dc7b47f002?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGJlc3Bva2UlMjBzdWl0JTIwdGFpbG9yfGVufDF8MHx8fDE3OTE0MDUwNTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=410&amp;q=60" alt="A man buttoning a finished charcoal suit" width="5228" height="3485" loading="lazy" />
              </figure>
            </li>
          </ol>
          <div className="m-rule ft-progress" aria-hidden="true">
            <span className="m-rule__line" />
          </div>
        </div>
      </div>
    </section>
  );
}
