import type { CSSProperties } from 'react';

/** process: giant Process title, then four steps from choosing a panel to the doctor's call on one sideways track with a red progress line (animation: scene:process) */
export default function Process() {
  return (
    <section id="process" data-8b-section="process">
      <div className="mq" data-8b-motion="marquee">
        <div className="mq__track">
          <div className="mq__pair" data-8b-copies="4">
            <h2 className="m-text-3" style={{ '--len': "7" } as CSSProperties}>Process</h2>
            <span className="mq__star" aria-hidden="true">
              <svg viewBox="0 0 100 100">
                <g>
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(0 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(30 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(60 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(90 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(120 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(150 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(180 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(210 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(240 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(270 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(300 50 50)" />
                  <rect x="45" y="2" width="10" height="38" rx="2" transform="rotate(330 50 50)" />
                </g>
              </svg>
            </span>
          </div>
        </div>
      </div>
      <div className="ps__intro">
        <p className="m-text-2 ps__lead">From arm to answer in four steps <span className="m-text-2__dim">and, for most panels, about a day.</span></p>
      </div>
      <div className="ps__stage">
        <div className="ps__sticky" data-8b-box="process-m2@section">
          <ol className="ps__track" data-8b-items="" data-8b-box="process-m1@section">
            <li className="ps__step">
              <div className="ps__photo">
                <img src="https://images.unsplash.com/photo-1634218525769-156d31e91a75?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aGFuZCUyMGhvbGRpbmclMjBwaG9uZSUyMGNvZmZlZSUyMHRhYmxlfGVufDF8MXx8fDE3OTE0NzEzNDB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=510&q=60" alt="A hand holding a phone at a bright table beside a vase of flowers" width="1065" height="1600" loading="lazy" />
              </div>
              <div className="ps__text">
                <span className="m-text-4 ps__num">Step 1</span>
                <h3 className="m-text-5">Choose a panel</h3>
                <p className="m-text">Book online in two minutes, or ask us which panel fits. No referral needed.</p>
              </div>
            </li>
            <li className="ps__step">
              <div className="ps__photo">
                <img src="https://images.unsplash.com/photo-1615461066841-6116e61058f4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cGhsZWJvdG9taXN0JTIwYmxvb2QlMjBkcmF3JTIwYXJtfGVufDF8MHx8fDE3OTE0NzExNjN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" alt="A nurse in gloves tying a tourniquet on an arm before a blood draw" width="1600" height="944" loading="lazy" />
              </div>
              <div className="ps__text">
                <span className="m-text-4 ps__num">Step 2</span>
                <h3 className="m-text-5">Give your sample</h3>
                <p className="m-text">Ten minutes at the clinic, a nurse at your door or a kit through the letterbox.</p>
              </div>
            </li>
            <li className="ps__step">
              <div className="ps__photo">
                <img src="https://images.unsplash.com/photo-1631557675464-77cf8f0d9426?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Ymxvb2QlMjB0ZXN0JTIwdHViZXN8ZW58MXwxfHx8MTc5MTQ3MTE2Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=510&q=60" alt="A gloved hand lifting a sample tube from a rotor of tubes" width="1067" height="1600" loading="lazy" />
              </div>
              <div className="ps__text">
                <span className="m-text-4 ps__num">Step 3</span>
                <h3 className="m-text-5">The lab runs it</h3>
                <p className="m-text">Spun, split and analysed the same day on the instruments hospitals use.</p>
              </div>
            </li>
            <li className="ps__step">
              <div className="ps__photo">
                <img src="https://images.unsplash.com/photo-1758691463620-188ca7c1a04f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dmlkZW8lMjBjYWxsJTIwZG9jdG9yJTIwbGFwdG9wfGVufDF8MHx8fDE3OTE0NzEyMTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=680&q=60" alt="A doctor at his desk talking with a patient on a video call" width="1600" height="900" loading="lazy" />
              </div>
              <div className="ps__text">
                <span className="m-text-4 ps__num">Step 4</span>
                <h3 className="m-text-5">A doctor reads it</h3>
                <p className="m-text">Your GP's note goes out with the results. Questions? Book the call in one tap.</p>
              </div>
            </li>
          </ol>
          <div className="ps__progress" aria-hidden="true">
            <span />
          </div>
        </div>
      </div>
    </section>
  );
}
