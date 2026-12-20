/** opening: two screens: heading "Hi-fi that gets out of the way" over a white panel with horn towers, a review line, a model card and a thumbnail; then "You'll stop hearing the system." with a card (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-stage">
        <div className="op-panel m-panel">
          <div className="op-listen" aria-hidden="true">
            <img loading="lazy" className="m-photo" src="https://images.unsplash.com/photo-1724914221468-e5620437d4cd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGF1ZGlvcGhpbGUlMjBsaXN0ZW5pbmclMjByb29tJTIwc3BlYWtlcnN8ZW58MXwwfHx8MTc5MTQ0NjIzOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="" width="1600" height="1067" />
          </div>
        </div>
        <div className="op-towers">
          <div className="op-towers__float">
            <div className="op-towers__in">
              <img className="m-photo-2" src="https://images.unsplash.com/photo-1599474857723-b166d634dcb3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bG91ZHNwZWFrZXIlMjBpc29sYXRlZCUyMHdoaXRlJTIwYmFja2dyb3VuZHxlbnwxfDB8fHwxNzkxNDQ2MTAxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1070&amp;q=60" alt="A pair of black floorstanding loudspeakers with white horn tweeters" width="1600" height="1067" fetchPriority="high" />
            </div>
          </div>
        </div>
        <h1 className="op-title m-text-2" id="opening-title">
          <span className="op-line op-line--1">
            <span className="op-line__in">Hi-fi that gets<span className="op-badges" aria-hidden="true"><span className="m-badge"><img src="https://images.unsplash.com/photo-1669801158950-f663cf15298c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dHVybnRhYmxlJTIwd2hpdGUlMjBiYWNrZ3JvdW5kfGVufDF8MHx8fDE3OTE0NDU4MDF8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=160&amp;q=60" alt="" width="200" height="200" /></span><span className="m-badge-2"><svg viewBox="0 0 24 24"><path d="M6 10v4M10 7v10M14 9v6M18 11v2" /></svg></span></span></span>
          </span>
          {" "}
          <span className="op-line op-line--2">
            <span className="op-line__in">out of the way</span>
          </span>
        </h1>
        <div className="op-reviews">
          <ul className="op-faces" data-8b-items="">
            <li className="op-face">
              <img src="https://images.unsplash.com/photo-1650381473833-3e2c74a40fbf?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cG9ydHJhaXQlMjBncmV5JTIwYmFja2Ryb3AlMjBzbWlsaW5nfGVufDF8Mnx8fDE3OTE0NDYyNDB8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=90&amp;q=60" alt="" width="200" height="200" />
            </li>
            <li className="op-face">
              <img src="https://images.unsplash.com/photo-1701878133751-8279cb13aabd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHBvcnRyYWl0JTIwZ3JleSUyMGJhY2tkcm9wJTIwc21pbGluZ3xlbnwxfDJ8fHwxNzkxNDQ2MjQwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=60&amp;q=60" alt="" width="200" height="200" />
            </li>
            <li className="op-face">
              <img src="https://images.unsplash.com/photo-1569164661830-43b5273f83a6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fHBvcnRyYWl0JTIwZ3JleSUyMGJhY2tkcm9wJTIwc21pbGluZ3xlbnwxfDJ8fHwxNzkxNDQ2MjQwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=100&amp;q=60" alt="" width="200" height="200" />
            </li>
            <li className="op-plus" aria-hidden="true">+</li>
          </ul>
          <p className="m-text-4">Rated 4.9 by 1,800 listeners</p>
          <p className="op-stars" aria-label="Five stars">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
            </svg>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z" />
            </svg>
          </p>
        </div>
        <div className="op-model">
          <div className="op-card-in">
            <p className="op-model__name">Horn towers</p>
            <p className="m-text-4">Floorstanding pair</p>
            <p className="m-text">Played every Saturday in our listening room. Bring three records you know by heart and hear what they've been hiding.</p>
          </div>
        </div>
        {" "}
        <a className="m-icon-2 op-go" href="#room" aria-label="Book a listen in the room">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17 17 7M9 7h8v8" />
          </svg>
        </a>
        {" "}
        <a className="op-thumb m-surface-2" href="#shelf">
          <span className="op-thumb__img">
            <img loading="lazy" className="m-photo-2" src="https://images.unsplash.com/photo-1561701374-4baad1cd365d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YXVkaW8lMjBhbXBsaWZpZXIlMjB3aGl0ZSUyMGJhY2tncm91bmR8ZW58MXwwfHx8MTc5MTQ0NjEwMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=130&amp;q=60" alt="A silver headphone amplifier with one large volume knob" width="400" height="267" />
          </span>
          <span>
            <span className="m-text-5">Bench-built amp</span>
            <br />
            <span className="m-text-4">Headphone amplifier</span>
          </span>
        </a>
      </div>
      <div className="op-screen2">
        <div className="op-panel2 m-panel">
          <img className="m-photo" src="https://images.unsplash.com/photo-1724914221468-e5620437d4cd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGF1ZGlvcGhpbGUlMjBsaXN0ZW5pbmclMjByb29tJTIwc3BlYWtlcnN8ZW58MXwwfHx8MTc5MTQ0NjIzOXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A man stands with his arms folded and eyes closed beside a pair of wooden loudspeakers, listening" width="1600" height="1067" loading="lazy" />
        </div>
        <h2 className="op-s2-title m-text-3">You'll stop hearing the system.</h2>
        <div className="op-s2-card">
          <p className="m-text-6">We stock fewer boxes, set every one up in the room it will live in and tune it until it goes quiet, so all that's left is the record.</p>
          <ul className="op-points" data-8b-items="">
            <li>Home setup with every system</li>
            <li>Thirty days to live with it</li>
            <li>Bench service for as long as you own it</li>
          </ul>
          <p>
            <a className="m-link" href="#setup">How setup works</a>
          </p>
        </div>
      </div>
    </section>
  );
}
