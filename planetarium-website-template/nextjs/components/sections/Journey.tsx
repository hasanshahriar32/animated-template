/** journey: a held section where five space stops slide sideways as a road, with a glowing runner on a progress line (animation: scene:journey) */
export default function Journey() {
  return (
    <section id="journey" data-8b-section="journey" aria-labelledby="journey-title">
      <div className="jr__pin">
        <div className="jr__head">
          <h2 className="jr__title m-text-3" id="journey-title">Outward</h2>
          <p className="jr__intro m-text-7">Our flagship show runs fifty-two minutes and makes five stops, each one further from home than the last. The astronomer at the console decides how long we stay.</p>
        </div>
        <ol className="jr__track" data-8b-items=":scope > li">
          <li className="jr__stop">
            <figure className="jr__media">
              <img className="jr__img" src="https://images.unsplash.com/photo-1778683588612-43b762220eb7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8cGVvcGxlJTIwbHlpbmclMjBncmFzcyUyMG5pZ2h0JTIwc2t5fGVufDF8MHx8fDE3OTE0NTQzMzV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="A person standing on a grassy hill under a starry night sky" width="1600" height="1067" loading="lazy" />
            </figure>
            <div className="jr__text">
              <span className="jr__num m-text-6">01</span>
              {" "}
              <h3 className="m-text-8">Tonight’s sky</h3>
              <p className="jr__far m-text-5">Straight above the roof</p>
              <p className="m-text">The sky over the city at ten tonight with every streetlight switched off: which planets are up and where to find them on the walk home.</p>
            </div>
          </li>
          <li className="jr__stop">
            <figure className="jr__media">
              <img className="jr__img" src="https://images.unsplash.com/photo-1777277539243-17e4f2c41aaa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bW9vbiUyMHN1cmZhY2UlMjBjbG9zZSUyMHVwfGVufDF8MHx8fDE3OTE0NTQyODZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=590&q=60" alt="Close view of craters on the surface of the Moon" width="1600" height="1067" loading="lazy" />
            </figure>
            <div className="jr__text">
              <span className="jr__num m-text-6">02</span>
              {" "}
              <h3 className="m-text-8">The Moon</h3>
              <p className="jr__far m-text-5">1.3 light-seconds away</p>
              <p className="m-text">We drop low over the craters at the edge of the dark side, where shadows run for miles and the ground is older than any rock on Earth.</p>
            </div>
          </li>
          <li className="jr__stop">
            <figure className="jr__media">
              <img className="jr__img" src="https://images.unsplash.com/photo-1643168200977-d357d2a9b362?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c3VuJTIwc29sYXIlMjBmbGFyZXxlbnwxfDB8fHwxNzkxNDU0Mjg5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=630&q=60" alt="The Sun seen from space with a flare leaving its edge" width="1600" height="1000" loading="lazy" />
            </figure>
            <div className="jr__text">
              <span className="jr__num m-text-6">03</span>
              {" "}
              <h3 className="m-text-8">The Sun</h3>
              <p className="jr__far m-text-5">8 light-minutes away</p>
              <p className="m-text">Close enough to watch a flare lift off the surface, in the colours a space telescope sees and with a sound you will feel in the seat.</p>
            </div>
          </li>
          <li className="jr__stop">
            <figure className="jr__media">
              <img className="jr__img" src="https://images.unsplash.com/photo-1658781553137-258fb51ae096?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bWlsa3klMjB3YXklMjBuaWdodCUyMHNreXxlbnwxfDF8fHwxNzkxNDU0Mjg3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60&ar=4:3" alt="The band of the Milky Way rising over a dark mountain ridge" width="1600" height="1200" loading="lazy" />
            </figure>
            <div className="jr__text">
              <span className="jr__num m-text-6">04</span>
              {" "}
              <h3 className="m-text-8">The Milky Way</h3>
              <p className="jr__far m-text-5">100,000 light-years across</p>
              <p className="m-text">We leave the Sun behind and turn to look back at our galaxy from the outside, a slow spiral with us somewhere in an outer arm.</p>
            </div>
          </li>
          <li className="jr__stop">
            <figure className="jr__media">
              <img className="jr__img" src="https://images.unsplash.com/photo-1709409903038-06b1242fed1c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8Z2FsYXh5JTIwbmVidWxhJTIwZGVlcCUyMHNwYWNlfGVufDF8MHx8fDE3OTE0NTQyODh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="Two galaxies colliding in a cloud of blue and pink light" width="1600" height="1263" loading="lazy" />
            </figure>
            <div className="jr__text">
              <span className="jr__num m-text-6">05</span>
              {" "}
              <h3 className="m-text-8">First galaxies</h3>
              <p className="jr__far m-text-5">13 billion years back</p>
              <p className="m-text">The last stop is as far as light allows: galaxies caught colliding, and behind them the first ones that ever shone.</p>
            </div>
          </li>
        </ol>
        <div className="jr__progress" aria-hidden="true">
          <span className="jr__line" />
          {" "}
          <span className="jr__mark" />
          <span className="jr__mark" />
          <span className="jr__mark" />
          <span className="jr__mark" />
          <span className="jr__mark" />
          {" "}
          <span className="jr__runner" />
        </div>
      </div>
    </section>
  );
}
