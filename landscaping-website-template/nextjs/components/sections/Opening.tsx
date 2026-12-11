import LoopSection from '@/components/ui/LoopSection';

/** opening: one screen: a garden photo with a lime panel holding the promise, three never-use lines and the buttons (animation: scene:opening) */
export default function Opening() {
  return (
    <LoopSection id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op__plot">
        <div className="op__photo m-plot">
          <div className="op__sticky">
            <div className="op__pan">
              <img src="https://images.unsplash.com/photo-1776004481053-a260805421a8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGdhcmRlbmVycyUyMHBsYW50aW5nJTIwZ2FyZGVuJTIwYm9yZGVyfGVufDF8MHx8fDE3OTE0MTA2NjR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A gravel path between deep summer borders of salvia, achillea and echinacea, leading to a red door in an old garden wall" width="3280" height="2187" fetchPriority="high" />
            </div>
          </div>
        </div>
        <div className="op__second">
          <div className="op__panel m-surface">
            <h1 className="m-text-3 op__statement" id="opening-title"><span className="op__sline">A garden is never finished.</span> <span className="op__sline">We design it, build it, plant it</span> <span className="op__sline">and stay for the seasons after.</span></h1>
            <div className="op__foot">
              <ul className="op__never m-text-4" aria-label="What we never use">
                <li>No peat, ever</li>
                <li>No plastic lawns</li>
                <li>No chemical feeds</li>
              </ul>
              <div className="op__cta">
                <a className="m-btn" href="#contact">
                  <span className="m-btn__label">Book a site visit</span>
                </a>
                <a className="m-link" href="#principles">How we garden</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </LoopSection>
  );
}
