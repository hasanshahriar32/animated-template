/** steps: seven numbered service steps, each with a photo and text, that open one after another like a row of drawers (animation: scene:steps) */
export default function Steps() {
  return (
    <section id="steps" className="l-cut" data-8b-section="steps">
      <div className="l-wrap l-grid">
        <div className="steps__head">
          <h2 className="steps__title m-text-3"><span>A full service,</span> <span className="m-tone">in seven steps.</span></h2>
          <p className="steps__lead m-text">Every mechanical watch that comes in for a service goes through the same seven steps on the same bench, whatever it cost new. It takes three to five weeks, most of them spent waiting for oils to settle and the watch to prove itself.</p>
        </div>
        <div className="steps__track">
          <ol className="steps__stage" data-8b-items="" data-8b-fixed="7">
            <li className="steps__step">
              <span className="steps__num m-text-5">01</span>
              <figure className="steps__photo">
                <img src="https://images.unsplash.com/photo-1788125856699-ddd59e4f24c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8d2F0Y2glMjBtb3ZlbWVudCUyMG1hY3JvfGVufDF8Mnx8fDE3OTE0NzEwODV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="An automatic movement held open in a blue case holder on the bench" width="1600" height="1600" loading="lazy" />
              </figure>
              <div className="steps__body">
                <h3 className="m-text-5">Listen and look</h3>
                <p className="m-text">We open the caseback with you, time the watch on the bench and tell you what we see. You get a fixed price before anything else happens.</p>
              </div>
            </li>
            <li className="steps__step">
              <span className="steps__num m-text-5">02</span>
              <figure className="steps__photo">
                <img src="https://images.unsplash.com/photo-1646724810360-abfa1bb76d6d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8d2F0Y2glMjBtb3ZlbWVudCUyMG1hY3JvfGVufDF8Mnx8fDE3OTE0NzEwODV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="A watch movement close up with its wheels and screws exposed" width="1600" height="1448" loading="lazy" />
              </figure>
              <div className="steps__body">
                <h3 className="m-text-5">Strip it down</h3>
                <p className="m-text">Hands, dial, train, balance and mainspring all come out and are laid on paper in the order they left the case.</p>
              </div>
            </li>
            <li className="steps__step">
              <span className="steps__num m-text-5">03</span>
              <figure className="steps__photo">
                <img src="https://images.unsplash.com/photo-1787181236024-7f0074602e4e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8d2F0Y2glMjBtb3ZlbWVudCUyMG1hY3JvfGVufDF8Mnx8fDE3OTE0NzEwODV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="A clean brass watch movement with exposed wheels on a black ground" width="1600" height="1600" loading="lazy" />
              </figure>
              <div className="steps__body">
                <h3 className="m-text-5">Clean</h3>
                <p className="m-text">Parts go through five ultrasonic baths and a warm dry. Old oil turns to varnish over the years; this is where it goes.</p>
              </div>
            </li>
            <li className="steps__step">
              <span className="steps__num m-text-5">04</span>
              <figure className="steps__photo">
                <img src="https://images.unsplash.com/photo-1763226011765-ae990bba479c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHdhdGNobWFrZXJ8ZW58MXwwfHx8MTc5MTQ3MTEyN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60" alt="Close-up of a movement’s jewels and balance under bright light" width="1600" height="1078" loading="lazy" />
              </figure>
              <div className="steps__body">
                <h3 className="m-text-5">Inspect and replace</h3>
                <p className="m-text">Every pivot, jewel and spring is checked under the loupe. Worn parts are replaced with original or made-to-match ones, and the old ones are bagged for you.</p>
              </div>
            </li>
            <li className="steps__step">
              <span className="steps__num m-text-5">05</span>
              <figure className="steps__photo">
                <img src="https://images.unsplash.com/photo-1763226015334-9a2d3fb11ea5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fHdhdGNoJTIwbW92ZW1lbnR8ZW58MXwwfHx8MTc5MTQ3MTExOHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="A gold automatic rotor and train bridge, reassembled" width="1600" height="1121" loading="lazy" />
              </figure>
              <div className="steps__body">
                <h3 className="m-text-5">Rebuild and oil</h3>
                <p className="m-text">The movement goes back together with five oils and greases, each in its own place, each drop the size of a pinhead.</p>
              </div>
            </li>
            <li className="steps__step">
              <span className="steps__num m-text-5">06</span>
              <figure className="steps__photo">
                <img src="https://images.unsplash.com/photo-1768062251786-e4ab40cdc2e1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHdhdGNoJTIwbW92ZW1lbnR8ZW58MXwwfHx8MTc5MTQ3MTExOHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60" alt="A balance wheel beating inside a rose gold case" width="1600" height="1067" loading="lazy" />
              </figure>
              <div className="steps__body">
                <h3 className="m-text-5">Regulate</h3>
                <p className="m-text">The balance is adjusted on a timing machine in six positions, until the rate sits within a few seconds a day.</p>
              </div>
            </li>
            <li className="steps__step">
              <span className="steps__num m-text-5">07</span>
              <figure className="steps__photo">
                <img src="https://images.unsplash.com/photo-1634140704051-58a787556cd1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d2F0Y2glMjBnZWFycyUyMGRhcmt8ZW58MXwwfHx8MTc5MTQ3MTEwNXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="A skeleton watch resting in its presentation case in low light" width="1600" height="1200" loading="lazy" />
              </figure>
              <div className="steps__body">
                <h3 className="m-text-5">Seal, test and wait</h3>
                <p className="m-text">New gaskets, a pressure test to the watch’s rated depth, then 72 hours on a winder and a wrist before it goes home.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
