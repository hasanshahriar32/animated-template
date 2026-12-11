import OpeningSection from '@/components/ui/OpeningSection';

/** opening: two screens: a jumping photo between the halves of the h1 "Sweat like it's 1986" with stickers, then a sunset floor with a three-line promise and two snapshots (animation: scene:opening) */
export default function Opening() {
  return (
    <OpeningSection id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op__dusk" aria-hidden="true" />
      <div className="op__s1">
        <h1 className="op__title m-text-2" id="opening-title">
          <span className="op__half op__half--a">
            <span className="op__in">Sweat like</span>
          </span>
          {" "}
          <span className="op__half op__half--b">
            <span className="op__in">it’s 1986</span>
          </span>
        </h1>
        <div className="op__copy">
          <p className="m-text-5">A group fitness studio in Leeds: step, dance, box, skate and stretch classes to the loudest playlist in town.</p>
        </div>
        <div className="op__actions">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a free class</span>
          </a>
          {" "}
          <a className="m-btn-2" href="#week">
            <span className="m-btn__label">See the timetable</span>
          </a>
        </div>
        <figure className="op__frame">
          <div className="op__frame-in m-photo">
            <img src="https://images.unsplash.com/photo-1634788699152-8456796c14eb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8d29tYW4lMjBqdW1waW5nJTIwd29ya291dCUyMGNvbG9yZnVsfGVufDF8MXx8fDE3OTEzNjU1MjR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="A smiling woman in black workout kit mid-jump, knees tucked, against a pale pink backdrop" width="2673" height="4009" fetchPriority="high" />
          </div>
        </figure>
        <div className="op__stickers" aria-hidden="true">
          <span className="op__st op__st--1">
            <span className="op__pop">
              <span className="op__bob">
                <svg className="m-sticker" aria-hidden="true" focusable="false">
                  <use href="#st-arc" />
                </svg>
              </span>
            </span>
          </span>
          {" "}
          <span className="op__st op__st--2">
            <span className="op__pop">
              <span className="op__bob">
                <svg className="m-sticker-2" aria-hidden="true" focusable="false">
                  <use href="#st-disc" />
                </svg>
              </span>
            </span>
          </span>
          {" "}
          <span className="op__st op__st--3">
            <span className="op__pop">
              <span className="op__bob">
                <svg className="m-sticker-3" aria-hidden="true" focusable="false">
                  <use href="#st-bolt" />
                </svg>
              </span>
            </span>
          </span>
          {" "}
          <span className="op__st op__st--4">
            <span className="op__pop">
              <span className="op__bob">
                <svg className="m-sticker-4" aria-hidden="true" focusable="false">
                  <use href="#st-arc" />
                </svg>
              </span>
            </span>
          </span>
          {" "}
          <span className="op__st op__st--5">
            <span className="op__pop">
              <span className="op__bob">
                <svg className="m-sticker" aria-hidden="true" focusable="false">
                  <use href="#st-tri" />
                </svg>
              </span>
            </span>
          </span>
        </div>
      </div>
      <div className="op__s2">
        <div className="op__sky" aria-hidden="true">
          <div className="op__sun" />
        </div>
        <div className="op__floor">
          <div className="op__gaps" aria-hidden="true">
            <span className="op__gap" />
            <span className="op__gap" />
            <span className="op__gap" />
            <span className="op__gap" />
            <span className="op__gap" />
            <span className="op__gap" />
          </div>
          <div className="op__say">
            <h2 className="m-text-2">
              <span className="op__line">Fifty minutes.</span>
              <span className="op__line">One loud room.</span>
              <span className="op__line">Zero judgement.</span>
            </h2>
            <p className="m-text-5">Every class is built like a good mixtape: an easy start, a chorus you can’t sit still through, and a slow one to finish. Come as you are, leave a bit louder.</p>
            <ul className="op__facts">
              <li className="m-badge">7 classes</li>
              <li className="m-badge">All levels</li>
              <li className="m-badge">32 spots a class</li>
            </ul>
          </div>
          <figure className="op__snap op__snap--a">
            <div className="m-photo">
              <img src="https://images.unsplash.com/photo-1790015527740-747a94ef34d3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ODBzJTIwYWVyb2JpY3N8ZW58MXwxfHx8MTc5MTM2NTUzOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=370&q=60" alt="A woman in a red leotard, purple leggings and yellow leg warmers crouching" width="3493" height="4657" loading="lazy" />
            </div>
            <figcaption className="m-text-3">Leg warmers optional</figcaption>
          </figure>
          <figure className="op__snap op__snap--b">
            <div className="m-photo">
              <img src="https://images.unsplash.com/photo-1661977597031-19b569b7e5ab?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fHJvbGxlciUyMHNrYXRpbmd8ZW58MXwxfHx8MTc5MTM2NTU0NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=370&q=60" alt="Legs in white roller skates with pink wheels and laces kicked up against a lilac wall" width="3840" height="5760" loading="lazy" />
            </div>
            <figcaption className="m-text-3">Skates to borrow</figcaption>
          </figure>
        </div>
      </div>
    </OpeningSection>
  );
}
