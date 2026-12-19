/** restore: a worn hat photo beside a heading, a paragraph, four repair prices and a lead-time line (animation: scene:restore) */
export default function Restore() {
  return (
    <section id="restore" data-8b-section="restore">
      <div className="l-wrap rs-grid">
        <div className="rs-frame">
          <figure className="m-card rs-card">
            <img src="https://images.unsplash.com/photo-1687445868540-4982bf135523?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8dmludGFnZSUyMGhhdHxlbnwxfDB8fHwxNzkxNzM1Nzk3fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1010&q=60" alt="A crumpled crochet straw hat left on the dashboard of a car" width="1600" height="1067" loading="lazy" />
          </figure>
        </div>
        <div className="rs-copy">
          <h2 className="m-weave rs-title" data-8b-motion="weave" data-8b-enter="86%">
            <span className="m-weave__line"><span className="m-weave__big">worn,</span> <span className="m-weave__small">crushed, left in the car all August?</span></span>
            {" "}
            <span className="m-weave__line"><span className="m-weave__small">we put it back</span> <span className="m-weave__big">in shape</span></span>
          </h2>
          <p className="m-text rs-text">Any hat, ours or not. We clean it with steam and a brush, re-block it to your card so it fits you rather than whoever wore it first, and replace whatever has worn through.</p>
          <dl className="rs-list" data-8b-items="">
            <div className="rs-row">
              <dt className="m-text">Clean, steam and brush</dt>
              <dd className="m-price">€30</dd>
            </div>
            <div className="rs-row">
              <dt className="m-text">Re-block to your card</dt>
              <dd className="m-price">€65</dd>
            </div>
            <div className="rs-row">
              <dt className="m-text">New leather sweatband</dt>
              <dd className="m-price">€40</dd>
            </div>
            <div className="rs-row">
              <dt className="m-text">New ribbon or band</dt>
              <dd className="m-price">€25</dd>
            </div>
          </dl>
          <p className="m-text-3 rs-after">Most repairs are ready in ten days.</p>
        </div>
      </div>
    </section>
  );
}
