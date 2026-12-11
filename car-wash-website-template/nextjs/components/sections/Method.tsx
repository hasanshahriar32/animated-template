/** method: five wash steps with timings, next to a held window where each step's photo rises over the last (animation: scene:method) */
export default function Method() {
  return (
    <section id="method" data-8b-section="method" aria-labelledby="method-title">
      <div className="l-wrap">
        <div className="method__intro">
          <h2 className="m-text-3" id="method-title">How a wash goes</h2>
          <p className="m-text-6">Same order every time, whatever the car. It is slower than a machine, and that is the point.</p>
        </div>
        <div className="method__body">
          <div className="method__window">
            <div className="method__frames" data-8b-items=":scope > .method__frame" data-8b-fixed="5">
              <figure className="method__frame m-frame">
                <img src="https://images.unsplash.com/photo-1694025893767-9a212606fbc5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8aGFuZCUyMGNhciUyMHdhc2glMjBmb2FtfGVufDF8MHx8fDE3OTE1NzAzNTF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=820&amp;q=60" alt="The front of a car dripping with snow foam in the bay" width="1600" height="1065" loading="lazy" />
              </figure>
              <figure className="method__frame m-frame">
                <img src="https://images.unsplash.com/photo-1736805439939-ed0405d04213?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2FyJTIwd2hlZWwlMjBjbGVhbmluZyUyMGJydXNofGVufDF8MXx8fDE3OTE1NzA1MTB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A gloved hand scrubbing a wheel with a soft brush" width="1067" height="1600" loading="lazy" />
              </figure>
              <figure className="method__frame m-frame">
                <img src="https://images.unsplash.com/photo-1781890381002-8cdb499b406a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c25vdyUyMGZvYW0lMjBjYXJ8ZW58MXwxfHx8MTc5MTU3MDM3NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A wash mitt full of suds moving across dark paint" width="1067" height="1600" loading="lazy" />
              </figure>
              <figure className="method__frame m-frame">
                <img src="https://images.unsplash.com/photo-1560037962-467f95c052c9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2FyJTIwdmFjdXVtJTIwY2xlYW5pbmd8ZW58MXwwfHx8MTc5MTU3MDUwN3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=820&amp;q=60" alt="A white car being rinsed with a hose" width="1600" height="1067" loading="lazy" />
              </figure>
              <figure className="method__frame m-frame">
                <img src="https://images.unsplash.com/photo-1587742379711-0083b22a7ba1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8ZHJ5aW5nJTIwY2FyJTIwbWljcm9maWJlciUyMHRvd2VsfGVufDF8MXx8fDE3OTE1NzA1MTJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=570&amp;q=60" alt="A gloved hand drying a panel with a green towel" width="1188" height="1600" loading="lazy" />
              </figure>
            </div>
          </div>
          <ol className="method__steps" data-8b-items=":scope > li" data-8b-fixed="5">
            <li className="method__step">
              <h3 className="m-text-5">Pre-rinse and snow foam</h3>
              <p className="m-text">We rinse loose grit off from the roof down, then cover the car in thick snow foam and let it dwell for five minutes to lift the dirt before anything touches the paint.</p>
              <span className="m-badge">10 minutes</span>
            </li>
            <li className="method__step">
              <h3 className="m-text-5">Wheels and arches first</h3>
              <p className="m-text">Wheels get their own bucket, brushes and mitts, so brake dust never meets your paintwork. Arches are flushed out and tyres scrubbed.</p>
              <span className="m-badge">8 minutes</span>
            </li>
            <li className="method__step">
              <h3 className="m-text-5">Two-bucket contact wash</h3>
              <p className="m-text">A lambswool mitt, one panel at a time, roof to sills. After every panel the mitt is rinsed in clean water before it goes back into the shampoo.</p>
              <span className="m-badge">12 minutes</span>
            </li>
            <li className="method__step">
              <h3 className="m-text-5">Rinse, top down</h3>
              <p className="m-text">A low-pressure flood rinse sheets the water off glass and panels and carries the last of the suds out of shuts, badges and mirrors.</p>
              <span className="m-badge">4 minutes</span>
            </li>
            <li className="method__step">
              <h3 className="m-text-5">Dried by hand</h3>
              <p className="m-text">Twisted-loop towels for the panels and warm air for grilles, badges and mirrors, so nothing drips or spots on the way home.</p>
              <span className="m-badge">6 minutes</span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
