import OpeningJob from '@/components/ui/OpeningJob';

/** opening: first screen: the h1 Proof first. with a lead and button, and four job tabs that swap a photo and a spec list (animation: scene:opening) */
export default function Opening() {
  return (
    <section id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op-s2">
        <div className="op-body">
          <div className="op-head">
            <h1 className="m-text-3" id="opening-title">
              <span className="op-square" aria-hidden="true" />
              <span>Proof first.</span>
            </h1>
            <p className="m-text-5">We print what you meant, not only what you sent: every job gets a printed proof on the real stock before the run starts.</p>
            <div className="op-cta">
              <a className="m-btn" href="#contact">
                <span className="m-btn__label">Start a job</span>
                <span className="m-btn__icon" aria-hidden="true" />
              </a>
            </div>
          </div>
          <OpeningJob />
        </div>
      </div>
    </section>
  );
}
