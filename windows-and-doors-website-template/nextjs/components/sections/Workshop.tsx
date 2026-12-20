/** workshop: dark section over a workshop photo: heading, text, a visit button and four reason cards climbing in stairs (animation: scene:workshop) */
export default function Workshop() {
  return (
    <section id="workshop" data-8b-section="workshop" aria-labelledby="workshop-title" data-ground="dark">
      <div className="ws-bg">
        <div className="ws-strip" data-8b-copies="3">
          <img src="https://images.unsplash.com/photo-1578058404413-1234a4bad74c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d29vZHdvcmtpbmclMjB3b3Jrc2hvcCUyMGRhcmt8ZW58MXwwfHx8MTc5MTQ2NjQ5MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A dim joinery workshop with benches and machines lit by one window" width="5350" height="3565" loading="lazy" />
        </div>
      </div>
      <div className="grid-lines" aria-hidden="true" />
      <div className="ws-inner">
        <div className="ws-head">
          <h2 className="m-text-3" id="workshop-title">Made two miles from your door</h2>
          <div className="ws-copy">
            <p className="m-text">Every frame is cut, jointed, glazed and test-opened in our Kelham Island workshop. Nothing arrives on a pallet from somewhere else, so when something needs adjusting, the person who made it comes back.</p>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Visit the workshop</span>
              <span className="m-btn__mark" aria-hidden="true" />
            </a>
          </div>
        </div>
        <ul className="ws-cards" data-8b-items="" data-8b-fixed="4">
          <li className="m-surface-2 ws-card">
            <p className="m-text-4">Survey</p>
            <div>
              <h3 className="m-text-6">Measured, never estimated</h3>
              <p className="m-text-7">A laser, a tape and a level at every opening, because old Sheffield walls are rarely square.</p>
            </div>
          </li>
          <li className="m-surface-2 ws-card">
            <p className="m-text-4">Drawing</p>
            <div>
              <h3 className="m-text-6">Drawn before it is made</h3>
              <p className="m-text-7">You see each frame's sightlines and handing on paper before a single length is cut.</p>
            </div>
          </li>
          <li className="m-surface-2 ws-card">
            <p className="m-text-4">Crew</p>
            <div>
              <h3 className="m-text-6">One crew from start to finish</h3>
              <p className="m-text-7">The fitters who arrive are the joiners who built your frames. No subcontractors, ever.</p>
            </div>
          </li>
          <li className="m-surface-2 ws-card">
            <p className="m-text-4">Guarantee</p>
            <div>
              <h3 className="m-text-6">Ten years, in writing</h3>
              <p className="m-text-7">Frames, glass, hardware and the fitting itself, with one phone number to call.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
