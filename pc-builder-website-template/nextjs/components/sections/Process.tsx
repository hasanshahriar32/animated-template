/** process: five steps on a held screen with a tick ruler and a red cursor (demo: spec call to doorstep in about three weeks) (animation: scene:process-ruler) */
export default function Process() {
  return (
    <section id="process" data-8b-section="process">
      <div className="l-wrap">
        <div className="pr-head" data-8b-motion="lift">
          <div className="m-head">
            <p className="m-head__label">Process</p>
            <p className="m-head__meta">Call to doorstep in about three weeks</p>
          </div>
          <div className="l-intro">
            <h2 className="m-text-3">From the first call to your desk</h2>
            <p className="m-text pr-lead">Five steps, one builder from start to finish. You get a photo at every one of them.</p>
          </div>
        </div>
      </div>
      <div className="pr-track">
        <div className="pr-stage">
          <ol className="pr-steps l-wrap" data-8b-items="" data-8b-fixed="5">
            <li className="pr-step">
              <p className="m-text-4 pr-num">Step 1 · Day 1</p>
              <h3 className="pr-title">
                <span>Spec call</span>
              </h3>
              <div className="pr-photo">
                <img src="https://images.unsplash.com/photo-1758876022649-ab858801c6dc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8aGFuZHMlMjBhc3NlbWJsaW5nJTIwY29tcHV0ZXJ8ZW58MXwwfHx8MTc5MTQ2MjQ5OXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" alt="A builder thinking through a parts list at her desk" width="800" height="500" loading="lazy" />
              </div>
              <p className="m-text-7 pr-copy">Thirty minutes about what you play, where the PC will sit and what you want to spend. You get a written parts list the same day.</p>
            </li>
            <li className="pr-step">
              <p className="m-text-4 pr-num">Step 2 · Days 2–6</p>
              <h3 className="pr-title">
                <span>Parts in</span>
              </h3>
              <div className="pr-photo">
                <img src="https://images.unsplash.com/photo-1672923491001-3e58a608e418?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHJhbSUyMG1lbW9yeSUyMHN0aWNrc3xlbnwxfDB8fHwxNzkxNDYyNTIxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" alt="Memory, processors and drives laid out before a build" width="800" height="500" loading="lazy" />
              </div>
              <p className="m-text-7 pr-copy">We order from distributors, not marketplaces, and check every serial on arrival. Anything dented goes straight back.</p>
            </li>
            <li className="pr-step">
              <p className="m-text-4 pr-num">Step 3 · Days 7–10</p>
              <h3 className="pr-title">
                <span>Assembly</span>
              </h3>
              <div className="pr-photo">
                <img src="https://images.unsplash.com/photo-1657214059169-c01172e56be0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGhhbmRzJTIwYXNzZW1ibGluZyUyMGNvbXB1dGVyfGVufDF8MHx8fDE3OTE0NjI0OTl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" alt="Hands fitting a graphics card with a screwdriver" width="800" height="500" loading="lazy" />
              </div>
              <p className="m-text-7 pr-copy">One builder, one bench, one rig at a time. Cables are sleeved and routed before the first boot.</p>
            </li>
            <li className="pr-step">
              <p className="m-text-4 pr-num">Step 4 · Days 11–13</p>
              <h3 className="pr-title">
                <span>Burn-in</span>
              </h3>
              <div className="pr-photo">
                <img src="https://images.unsplash.com/photo-1552693231-d2e8269a5dfb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHdhdGVyJTIwY29vbGluZyUyMHBjfGVufDF8MHx8fDE3OTE0NjI0OTd8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" alt="Black tower glowing blue in a dark test room" width="800" height="500" loading="lazy" />
              </div>
              <p className="m-text-7 pr-copy">Forty-eight hours of stress tests and your own games on loop. Temperatures and noise go into the printed report in the box.</p>
            </li>
            <li className="pr-step">
              <p className="m-text-4 pr-num">Step 5 · Day 14 onward</p>
              <h3 className="pr-title">
                <span>Your desk</span>
              </h3>
              <div className="pr-photo">
                <img src="https://images.unsplash.com/photo-1587075946867-6c2a61326a97?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cmdiJTIwcGMlMjBpbnRlcmlvcnxlbnwxfDF8fHwxNzkxNDYyNDc1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" alt="Gaming desk lit in violet with a screen and a tower" width="800" height="500" loading="lazy" />
              </div>
              <p className="m-text-7 pr-copy">Insured shipping in a reusable crate, or we drive it over and set it up within 60 miles of Austin.</p>
            </li>
          </ol>
          <div className="pr-ruler" aria-hidden="true">
            <div className="pr-ticks" />
            <span className="pr-cursor" />
          </div>
        </div>
      </div>
    </section>
  );
}
