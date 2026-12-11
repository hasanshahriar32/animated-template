/** programs: five tall outlined program cards in one overlapping row (demo: piano, guitar, voice, drums, production) (animation: scene:programs-deal) */
export default function Programs() {
  return (
    <section id="programs" data-8b-section="programs" aria-labelledby="programs-title">
      <div className="programs__hold">
        <div className="programs__stage wrap">
          <div className="programs__head">
            <h2 id="programs-title" className="m-text-5" data-8b-motion="rise" data-8b-split="lines">Choose what you want to play</h2>
            <p className="m-text">Five programs, each with its own mentors, practice plans and stage repertoire. Switch instruments in any month; your notes and recordings travel with you.</p>
          </div>
          <ul className="deck" data-8b-items=":scope > .program" data-8b-fixed="5">
            <li className="program m-surface">
              <div className="program__top">
                <span className="m-badge-2">Ages 6+</span>
                <span className="m-text-6">45 min</span>
              </div>
              {" "}
              <img className="program__photo" src="https://images.unsplash.com/photo-1652181820522-cc76583c9950?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGlhbm8lMjBoYW5kc3xlbnwxfDF8fHwxNzkxMjMyMjU2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" alt="Hands on a piano keyboard below an open music book" width="400" height="400" loading="lazy" />
              {" "}
              <h3 className="m-text-3">Piano</h3>
              <p className="m-text-4">From first scales to your own arrangements of the songs you love.</p>
              {" "}
              <a className="m-icon-btn program__link" href="#contact" aria-label="Book a free piano lesson">
                <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M4 14 14 4M6 4h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </a>
            </li>
            <li className="program m-surface">
              <div className="program__top">
                <span className="m-badge-2">Ages 8+</span>
                <span className="m-text-6">45 min</span>
              </div>
              {" "}
              <img className="program__photo" src="https://images.unsplash.com/photo-1579797990179-4ca11c8b47fd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZWxlY3RyaWMlMjBndWl0YXIlMjBwbGF5ZXIlMjBjbG9zZXxlbnwxfDF8fHwxNzkxMjMyMjU2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" alt="Close-up of a hand fretting a chord on an electric guitar" width="400" height="400" loading="lazy" />
              {" "}
              <h3 className="m-text-3">Guitar</h3>
              <p className="m-text-4">Acoustic or electric: chords, riffs, fingerstyle and reading tab.</p>
              {" "}
              <a className="m-icon-btn program__link" href="#contact" aria-label="Book a free guitar lesson">
                <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M4 14 14 4M6 4h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </a>
            </li>
            <li className="program m-surface">
              <div className="program__top">
                <span className="m-badge-2">Ages 10+</span>
                <span className="m-text-6">30 min</span>
              </div>
              {" "}
              <img className="program__photo" src="https://images.unsplash.com/photo-1556296569-44d434fb28d6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHNpbmdlciUyMHBvcnRyYWl0fGVufDF8Mnx8fDE3OTEyMzIyMzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=210&amp;q=60" alt="A singer leans into a microphone under blue and red light" width="400" height="400" loading="lazy" />
              {" "}
              <h3 className="m-text-3">Voice</h3>
              <p className="m-text-4">Breath, range and the confidence to sing into a real microphone.</p>
              {" "}
              <a className="m-icon-btn program__link" href="#contact" aria-label="Book a free voice lesson">
                <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M4 14 14 4M6 4h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </a>
            </li>
            <li className="program m-surface">
              <div className="program__top">
                <span className="m-badge-2">Ages 8+</span>
                <span className="m-text-6">45 min</span>
              </div>
              {" "}
              <img className="program__photo" src="https://images.unsplash.com/photo-1620726990396-e0e479cf4f04?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZHJ1bW1lcnxlbnwxfDF8fHwxNzkxMjMyMjU3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" alt="A drum kit under three spotlights on a dark stage" width="400" height="400" loading="lazy" />
              {" "}
              <h3 className="m-text-3">Drums</h3>
              <p className="m-text-4">Groove, timing and reading, on a full kit or a quiet practice pad.</p>
              {" "}
              <a className="m-icon-btn program__link" href="#contact" aria-label="Book a free drums lesson">
                <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M4 14 14 4M6 4h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </a>
            </li>
            <li className="program m-surface">
              <div className="program__top">
                <span className="m-badge-2">Ages 13+</span>
                <span className="m-text-6">60 min</span>
              </div>
              {" "}
              <img className="program__photo" src="https://images.unsplash.com/photo-1627407661127-fe96129c06dc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bXVzaWMlMjBwcm9kdWNlciUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxMjMyMjU3fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=250&amp;q=60" alt="A home studio desk with monitors, speakers and a keyboard" width="400" height="400" loading="lazy" />
              {" "}
              <h3 className="m-text-3">Production</h3>
              <p className="m-text-4">Write, record and mix your own songs in the software you already have.</p>
              {" "}
              <a className="m-icon-btn program__link" href="#contact" aria-label="Book a free production lesson">
                <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
                  <path d="M4 14 14 4M6 4h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
