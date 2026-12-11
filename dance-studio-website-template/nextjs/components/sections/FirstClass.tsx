import type { CSSProperties } from 'react';

/** first-class: a first class in four steps along a hand-drawn path with a red dot walking it, and a class photo (animation: scene:first-class) */
export default function FirstClass() {
  return (
    <section id="first-class" data-8b-section="first-class" aria-labelledby="first-class-title">
      <div className="wrap">
        <div className="fc__head">
          <h2 id="first-class-title" className="fc__title m-text-2">Your first class, step by step</h2>
          {" "}
          <a className="fc__cta m-btn" href="#contact">
            <span className="m-btn__label">Book your free first class</span>
          </a>
        </div>
        <div className="fc__map">
          <svg className="fc__path m-mark" viewBox="0 0 1200 860" aria-hidden="true">
            <path pathLength="1" d="M20 90 C80 80 140 150 168 200 C196 250 200 330 250 350 C300 370 330 330 300 315 C270 300 250 360 330 385 C480 420 640 400 720 360 C770 335 790 300 816 280 C830 330 860 420 900 430 C950 440 960 400 930 395 C890 390 880 470 800 470 C680 470 500 440 420 455 C380 462 350 495 360 520 C370 560 360 640 400 680 C440 720 480 690 455 670 C430 650 420 730 520 735 C620 740 700 720 760 650 C790 700 780 780 860 795 C960 812 1080 790 1170 800" />
          </svg>
          {" "}
          <span className="fc__line" aria-hidden="true" />
          {" "}
          <span className="fc__walker" aria-hidden="true" />
          {" "}
          <ol className="fc__steps" data-8b-items=":scope > .fc__step" data-8b-fixed="4">
            <li className="fc__step" style={{ '--x': "14%", '--y': "23.26%" } as CSSProperties}>
              <span className="fc__num m-text-5">1</span>
              {" "}
              <div className="fc__text">
                <h3 className="fc__name m-text-5">Walk in on your own</h3>
                <p className="m-text">Most people do. Say hi at the desk, leave your coat in a locker and keep your trainers on.</p>
              </div>
            </li>
            <li className="fc__step" style={{ '--x': "68%", '--y': "32.56%" } as CSSProperties}>
              <span className="fc__num m-text-5">2</span>
              {" "}
              <div className="fc__text">
                <h3 className="fc__name m-text-5">Warm up in the circle</h3>
                <p className="m-text">Ten easy minutes to the night's playlist. Everybody is busy with their own feet, so nobody is looking at yours.</p>
              </div>
            </li>
            <li className="fc__step" style={{ '--x': "30%", '--y': "60.47%" } as CSSProperties}>
              <span className="fc__num m-text-5">3</span>
              {" "}
              <div className="fc__text">
                <h3 className="fc__name m-text-5">Learn eight counts</h3>
                <p className="m-text">The teacher breaks one short routine into eight beats and repeats it until it sticks, then puts the music back on.</p>
              </div>
            </li>
            <li className="fc__step" style={{ '--x': "63.33%", '--y': "75.58%" } as CSSProperties}>
              <span className="fc__num m-text-5">4</span>
              {" "}
              <div className="fc__text">
                <h3 className="fc__name m-text-5">Dance it, swap, again</h3>
                <p className="m-text">Once with the lights up, once with them down, a new partner each time. Then tea, and usually a plan for next week.</p>
              </div>
            </li>
          </ol>
          <figure className="fc__photo m-frame-2">
            <img src="https://images.unsplash.com/photo-1702648158754-484755fadf79?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YWR1bHRzJTIwZGFuY2UlMjBjbGFzc3xlbnwxfDB8fHwxNzkxNDA1MDI2fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=520&amp;q=60" alt="A class of adult beginners dancing together in a bright studio" width="1600" height="1067" loading="lazy" />
          </figure>
        </div>
      </div>
    </section>
  );
}
