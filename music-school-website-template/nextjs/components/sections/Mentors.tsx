/** mentors: five overlapping round portraits with name, instrument and one line each (demo: piano, guitar, voice, drums, production) */
export default function Mentors() {
  return (
    <section id="mentors" data-8b-section="mentors" aria-labelledby="mentors-title">
      <div className="wrap">
        <div className="mentors__head">
          <h2 id="mentors-title" className="m-text-5" data-8b-motion="rise" data-8b-split="lines">Mentors who still play every weekend</h2>
          <p className="m-text">Every mentor gigs, records or tours, and teaches no more than twenty students. You meet yours in the free lesson and keep them as long as you like.</p>
        </div>
        <ul className="mentors__row" data-8b-items=":scope > .mentor">
          <li className="mentor">
            <figure className="mentor__photo" data-8b-motion="echo" data-8b-enter="90%">
              <img src="https://images.unsplash.com/photo-1620730389901-ba3d6070c45c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fG11c2ljJTIwdGVhY2hlciUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEyMzIyMzZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="Arjun Mehta at a keyboard in an orange shirt" width="300" height="300" loading="lazy" style={{ objectPosition: "55% 30%" }} />
            </figure>
            <div className="mentor__text">
              <h3 className="m-text-3">Arjun Mehta</h3>
              <p className="m-text-6"><span className="m-diamond" data-8b-motion="turn" aria-hidden="true" data-8b-enter="92%" />Piano</p>
              <p className="m-text-4">Jazz trio pianist, arranges for two theatre companies.</p>
            </div>
          </li>
          <li className="mentor">
            <figure className="mentor__photo" data-8b-motion="echo" data-8b-enter="90%">
              <img src="https://images.unsplash.com/photo-1618674782816-1c1c777bd2c1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fG11c2ljJTIwdGVhY2hlciUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEyMzIyMzZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="Daniel Asfaw holding a hollow-body guitar" width="300" height="300" loading="lazy" style={{ objectPosition: "50% 22%" }} />
            </figure>
            <div className="mentor__text">
              <h3 className="m-text-3">Daniel Asfaw</h3>
              <p className="m-text-6"><span className="m-diamond" data-8b-motion="turn" aria-hidden="true" data-8b-enter="92%" />Guitar</p>
              <p className="m-text-4">Session guitarist, plays on about forty records a year.</p>
            </div>
          </li>
          <li className="mentor">
            <figure className="mentor__photo" data-8b-motion="echo" data-8b-enter="90%">
              <img src="https://images.unsplash.com/photo-1520872024865-3ff2805d8bb3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2luZ2VyJTIwcG9ydHJhaXR8ZW58MXwyfHx8MTc5MTIzMjIzNHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="Lena Brandt singing into a microphone" width="300" height="300" loading="lazy" style={{ objectPosition: "62% 40%" }} />
            </figure>
            <div className="mentor__text">
              <h3 className="m-text-3">Lena Brandt</h3>
              <p className="m-text-6"><span className="m-diamond" data-8b-motion="turn" aria-hidden="true" data-8b-enter="92%" />Voice</p>
              <p className="m-text-4">Fronts an indie band and leads a sixty-voice city choir.</p>
            </div>
          </li>
          <li className="mentor">
            <figure className="mentor__photo" data-8b-motion="echo" data-8b-enter="90%">
              <img src="https://images.unsplash.com/photo-1632723295326-9b17888cb531?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fG11c2ljJTIwdGVhY2hlciUyMHBvcnRyYWl0fGVufDF8MXx8fDE3OTEyMzIyMzZ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=280&amp;q=60" alt="Ama Mensah resting her arm on a djembe" width="300" height="300" loading="lazy" style={{ objectPosition: "48% 26%" }} />
            </figure>
            <div className="mentor__text">
              <h3 className="m-text-3">Ama Mensah</h3>
              <p className="m-text-6"><span className="m-diamond" data-8b-motion="turn" aria-hidden="true" data-8b-enter="92%" />Drums</p>
              <p className="m-text-4">Percussionist with an Afrobeat big band, teaches hand drums too.</p>
            </div>
          </li>
          <li className="mentor">
            <figure className="mentor__photo" data-8b-motion="echo" data-8b-enter="90%">
              <img src="https://images.unsplash.com/photo-1614302092816-3a081c6e7d86?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bXVzaWNpYW4lMjBwb3J0cmFpdCUyMHN0dWRpb3xlbnwxfDF8fHwxNzkxMjMyMjM1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=240&amp;q=60" alt="Jonah Reyes in headphones and glasses" width="300" height="300" loading="lazy" style={{ objectPosition: "50% 28%" }} />
            </figure>
            <div className="mentor__text">
              <h3 className="m-text-3">Jonah Reyes</h3>
              <p className="m-text-6"><span className="m-diamond" data-8b-motion="turn" aria-hidden="true" data-8b-enter="92%" />Production</p>
              <p className="m-text-4">Mixes for small indie labels from a studio in his flat.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
