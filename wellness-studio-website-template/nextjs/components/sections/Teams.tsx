import type { CSSProperties } from 'react';

/** teams: giant word Together, a black column with the numeral 3, a team photo and three formats with prices (animation: scene:circle) */
export default function Teams() {
  return (
    <section id="teams" className="tm" data-8b-section="teams">
      <div className="tm-head">
        <p className="tm-word m-text-3" style={{ '--len': "8" } as CSSProperties}>Together</p>
        {" "}
        <span className="tm-ast">
          <svg className="m-ast" viewBox="-50 -50 100 100" aria-hidden="true" focusable="false">
            <path d="M-8-48h16v96h-16z" />
            <path d="M-8-48h16v96h-16z" transform="rotate(60)" />
            <path d="M-8-48h16v96h-16z" transform="rotate(-60)" />
          </svg>
        </span>
      </div>
      <div className="tm-grid">
        <div className="tm-num">
          <p className="tm-num__n m-text-6">3.</p>
        </div>
        <figure className="m-frame tm-photo">
          <img src="https://images.unsplash.com/photo-1646066489838-aa1eddbe5964?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fHRlYW0lMjB3b3Jrc2hvcCUyMGRpc2N1c3Npb258ZW58MXwwfHx8MTc5MTMyMTg3NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="Five colleagues sitting in a loose circle on a sunny terrace, talking" width="1600" height="1067" loading="lazy" />
        </figure>
        <div className="tm-offer">
          <h2 className="m-text-2 tm-h2"><span className="m-text-2__line">Bring</span> <span className="m-text-2__line">your team</span></h2>
          <ul className="tm-formats" data-8b-items=":scope > li">
            <li className="tm-format">
              <h3 className="m-text-4">Half-day reset</h3>
              <p className="m-text-4 tm-price">$1,900</p>
              <p className="m-text-5">Up to sixteen people, at your office or ours, on the one feeling the team keeps stepping around.</p>
            </li>
            <li className="tm-format">
              <h3 className="m-text-4">Monthly check-in</h3>
              <p className="m-text-4 tm-price">$650 a month</p>
              <p className="m-text-5">An hour online every month with the same coach, so the habit outlives the workshop.</p>
            </li>
            <li className="tm-format">
              <h3 className="m-text-4">Two-day retreat</h3>
              <p className="m-text-4 tm-price">from $8,400</p>
              <p className="m-text-5">A quiet house outside the city, two coaches and a plan the team writes for itself.</p>
            </li>
          </ul>
          <p className="tm-act">
            <a className="m-btn" href="#contact">
              <svg className="m-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="6.5" r="2.5" />
                <circle cx="5.8" cy="16.5" r="2.5" />
                <circle cx="18.2" cy="16.5" r="2.5" />
              </svg>
              <span className="m-btn__label">Plan a session</span>
            </a>
          </p>
          <p className="m-text-5 tm-note">* Together: where feelings stop being private problems and start being shared information.</p>
        </div>
      </div>
    </section>
  );
}
