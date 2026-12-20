/** callout: four timed steps of a call-out as panels on a horizontal rail, with a yellow progress line (demo: minute 0, 4, 38 and 70) (animation: scene:callout) */
export default function Callout() {
  return (
    <section id="callout" className="co" data-8b-section="callout">
      <div className="co__stage" data-8b-box="callout-stage@section">
        <div className="co__rail" data-8b-box="callout-rail@section">
          <div className="co__head">
            <h2 className="m-text-3">
              <span className="co__tl">One call,</span>
              <span className="co__tl">four moves</span>
            </h2>
            <p className="co__intro m-text-2">From the moment you dial to the moment you drive away, this is how an average call-out runs.</p>
          </div>
          <ol className="co__track" data-8b-items="">
            <li className="co__step" data-8b-box="callout-step">
              <p className="m-text-5">Minute 0</p>
              <h3 className="co__name m-text-4">You call</h3>
              <div className="co__photo">
                <img src="https://images.unsplash.com/photo-1612113258377-ae15536472a3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bWFuJTIwb24lMjBwaG9uZSUyMG5leHQlMjB0byUyMGNhcnxlbnwxfDF8fHwxNzkxNTcwOTI3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" width="1600" height="2400" alt="A driver on the phone in the front seat of his car" loading="lazy" />
              </div>
              <p className="m-text">A person in our Leeds control room answers, takes your position from your phone and stays on the line until you are safely off the road.</p>
            </li>
            <li className="co__step" data-8b-box="callout-step">
              <p className="m-text-5">Minute 4</p>
              <h3 className="co__name m-text-4">A crew sets off</h3>
              <div className="co__photo">
                <img src="https://images.unsplash.com/photo-1788173755899-422e9ffbff81?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bW90b3J3YXklMjBhdCUyMG5pZ2h0fGVufDF8MHx8fDE3OTE1NzA5NTR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=490&amp;q=60" width="1600" height="1067" alt="Light trails of traffic on a dual carriageway through a wooded valley at dusk" loading="lazy" />
              </div>
              <p className="m-text">The nearest truck with the right kit for your car is sent, and a text shows you where it is the whole way.</p>
            </li>
            <li className="co__step" data-8b-box="callout-step">
              <p className="m-text-5">Minute 38</p>
              <h3 className="co__name m-text-4">We're at your car</h3>
              <div className="co__photo">
                <img src="https://images.unsplash.com/photo-1569176330438-fa1ed1042542?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGNoYW5naW5nJTIwY2FyJTIwdHlyZXxlbnwxfDB8fHwxNzkxNTcwOTI0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=580&amp;q=60" width="1600" height="900" alt="A mechanic crouching behind a car to work on it at the roadside" loading="lazy" />
              </div>
              <p className="m-text">Most faults are fixed where you stopped: batteries, tyres, fuel, keys and the usual electrics.</p>
            </li>
            <li className="co__step" data-8b-box="callout-step">
              <p className="m-text-5">Minute 70</p>
              <h3 className="co__name m-text-4">You're moving</h3>
              <div className="co__photo">
                <img src="https://images.unsplash.com/photo-1730514784243-f0e7f09c9f50?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dG93JTIwdHJ1Y2t8ZW58MXwwfHx8MTc5MTU3MDg2OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" width="1600" height="916" alt="A recovery truck carrying a car on its flatbed along a town road" loading="lazy" />
              </div>
              <p className="m-text">Driving away yourself, or on our flatbed to your home, your garage or our yard, with your passengers in the cab.</p>
            </li>
          </ol>
        </div>
        <div className="co__line" aria-hidden="true">
          <span className="co__fill" />
        </div>
      </div>
    </section>
  );
}
