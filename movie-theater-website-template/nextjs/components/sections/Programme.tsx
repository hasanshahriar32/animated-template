/** programme: "This week at Halide": a sticky photo screen beside six day tiles with times, titles and screen notes (animation: scene:programme) */
export default function Programme() {
  return (
    <section id="programme" data-8b-section="programme" aria-labelledby="programme-title">
      <div className="programme__head">
        <h2 className="m-text-3" id="programme-title">This week<br />at Halide</h2>
        <p className="m-text-7">Six days, two screens. Every film starts on time, after one short and no adverts.</p>
      </div>
      <div className="programme__body">
        <div className="programme__screen">
          <div className="programme__pane">
            <figure className="programme__still">
              <img src="https://images.unsplash.com/photo-1601161012276-67faa4b860de?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMHN0b3JteSUyMHNlYSUyMGxpZ2h0aG91c2V8ZW58MXwwfHx8MTc5MTQwNTA4OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=820&amp;q=60" alt="A man stands on a pier as a storm wave breaks over the sea wall" width="1600" height="1068" loading="lazy" />
            </figure>
            <figure className="programme__still">
              <img src="https://images.unsplash.com/photo-1637055667163-ad033183b329?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMGJveGVyJTIwdHJhaW5pbmd8ZW58MXwwfHx8MTc5MTQwNTA5M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=890&amp;q=60" alt="A boxer trains alone between heavy bags in a bright gym" width="1600" height="984" loading="lazy" />
            </figure>
            <figure className="programme__still">
              <img src="https://images.unsplash.com/photo-1680260435994-7671f79d8883?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMHRyYWluJTIwc3RhdGlvbiUyMHN0ZWFtfGVufDF8MHx8fDE3OTE0MDUwOTZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" alt="A steam train waits under the arches of an old station" width="1600" height="1129" loading="lazy" />
            </figure>
            <figure className="programme__still">
              <img src="https://images.unsplash.com/photo-1732522925582-4725ccd3c7ec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGJsYWNrJTIwYW5kJTIwd2hpdGUlMjBmaWxtJTIwbm9pciUyMG5pZ2h0JTIwc3RyZWV0fGVufDF8MHx8fDE3OTE0MDUwNTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=820&amp;q=60" alt="Two people walk down a lit street at night" width="1600" height="1067" loading="lazy" />
            </figure>
            <figure className="programme__still">
              <img src="https://images.unsplash.com/photo-1488215356330-e59a130e9b6a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMGhvcnNlJTIwcmlkZXJ8ZW58MXwwfHx8MTc5MTQwNTA5MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=820&amp;q=60" alt="A rider holds a rearing horse on a boardwalk by the shore" width="1600" height="1068" loading="lazy" />
            </figure>
            <figure className="programme__still">
              <img src="https://images.unsplash.com/photo-1570576459332-5e98ba52f19b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YmxhY2slMjBhbmQlMjB3aGl0ZSUyMGRlc2VydCUyMHJvYWQlMjBjYXJ8ZW58MXwwfHx8MTc5MTQwNTA5MXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=820&amp;q=60" alt="An empty desert road runs straight towards a mesa" width="1600" height="1067" loading="lazy" />
            </figure>
          </div>
        </div>
        <ol className="programme__days" data-8b-items=":scope > li">
          <li className="programme__day m-surface-3">
            <h3 className="m-text-4">Tuesday</h3>
            <ul className="programme__shows" data-8b-items=":scope > li">
              <li>
                <a className="programme__show" href="#visit">
                  <time className="m-text-4" dateTime="18:15">18:15</time>
                  <span className="programme__show-title m-text">The Breakwater</span>
                  <span className="programme__show-meta m-text-5">Screen One · 35mm</span>
                </a>
              </li>
              <li>
                <a className="programme__show" href="#visit">
                  <time className="m-text-4" dateTime="20:45">20:45</time>
                  <span className="programme__show-title m-text">Night Walkers</span>
                  <span className="programme__show-meta m-text-5">Screen Two</span>
                </a>
              </li>
            </ul>
          </li>
          <li className="programme__day m-surface-3">
            <h3 className="m-text-4">Wednesday</h3>
            <ul className="programme__shows" data-8b-items=":scope > li">
              <li>
                <a className="programme__show" href="#visit">
                  <time className="m-text-4" dateTime="14:00">14:00</time>
                  <span className="programme__show-title m-text">Platform Fog</span>
                  <span className="programme__show-meta m-text-5">Screen Two · relaxed</span>
                </a>
              </li>
              <li>
                <a className="programme__show" href="#visit">
                  <time className="m-text-4" dateTime="18:30">18:30</time>
                  <span className="programme__show-title m-text">Twelve Rounds in Leith</span>
                  <span className="programme__show-meta m-text-5">Screen One · Q&amp;A</span>
                </a>
              </li>
              <li>
                <a className="programme__show" href="#visit">
                  <time className="m-text-4" dateTime="21:00">21:00</time>
                  <span className="programme__show-title m-text">The Breakwater</span>
                  <span className="programme__show-meta m-text-5">Screen Two · captioned</span>
                </a>
              </li>
            </ul>
          </li>
          <li className="programme__day m-surface-3">
            <h3 className="m-text-4">Thursday</h3>
            <ul className="programme__shows" data-8b-items=":scope > li">
              <li>
                <a className="programme__show" href="#visit">
                  <time className="m-text-4" dateTime="18:00">18:00</time>
                  <span className="programme__show-title m-text">Platform Fog</span>
                  <span className="programme__show-meta m-text-5">Screen One · 35mm</span>
                </a>
              </li>
              <li>
                <a className="programme__show" href="#visit">
                  <time className="m-text-4" dateTime="20:30">20:30</time>
                  <span className="programme__show-title m-text">Waltz for an Empty Flat</span>
                  <span className="programme__show-meta m-text-5">Screen Two</span>
                </a>
              </li>
            </ul>
          </li>
          <li className="programme__day m-surface-3">
            <h3 className="m-text-4">Friday</h3>
            <ul className="programme__shows" data-8b-items=":scope > li">
              <li>
                <a className="programme__show" href="#visit">
                  <time className="m-text-4" dateTime="19:00">19:00</time>
                  <span className="programme__show-title m-text">Night Walkers</span>
                  <span className="programme__show-meta m-text-5">Screen One</span>
                </a>
              </li>
              <li>
                <a className="programme__show" href="#visit">
                  <time className="m-text-4" dateTime="22:15">22:15</time>
                  <span className="programme__show-title m-text">Late Double: Mesa Road + Wild Shore</span>
                  <span className="programme__show-meta m-text-5">Screen One · one ticket</span>
                </a>
              </li>
            </ul>
          </li>
          <li className="programme__day m-surface-3">
            <h3 className="m-text-4">Saturday</h3>
            <ul className="programme__shows" data-8b-items=":scope > li">
              <li>
                <a className="programme__show" href="#visit">
                  <time className="m-text-4" dateTime="11:00">11:00</time>
                  <span className="programme__show-title m-text">The Paper Kite</span>
                  <span className="programme__show-meta m-text-5">Screen Two · for under-tens</span>
                </a>
              </li>
              <li>
                <a className="programme__show" href="#visit">
                  <time className="m-text-4" dateTime="16:00">16:00</time>
                  <span className="programme__show-title m-text">Wild Shore</span>
                  <span className="programme__show-meta m-text-5">Screen One · 35mm</span>
                </a>
              </li>
              <li>
                <a className="programme__show" href="#visit">
                  <time className="m-text-4" dateTime="20:00">20:00</time>
                  <span className="programme__show-title m-text">Waltz for an Empty Flat</span>
                  <span className="programme__show-meta m-text-5">Screen One</span>
                </a>
              </li>
            </ul>
          </li>
          <li className="programme__day m-surface-3">
            <h3 className="m-text-4">Sunday</h3>
            <ul className="programme__shows" data-8b-items=":scope > li">
              <li>
                <a className="programme__show" href="#visit">
                  <time className="m-text-4" dateTime="15:00">15:00</time>
                  <span className="programme__show-title m-text">Sunday Reels: Mesa Road</span>
                  <span className="programme__show-meta m-text-5">Screen One · 35mm</span>
                </a>
              </li>
              <li>
                <a className="programme__show" href="#visit">
                  <time className="m-text-4" dateTime="19:30">19:30</time>
                  <span className="programme__show-title m-text">Twelve Rounds in Leith</span>
                  <span className="programme__show-meta m-text-5">Screen Two</span>
                </a>
              </li>
            </ul>
          </li>
        </ol>
      </div>
    </section>
  );
}
