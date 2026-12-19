/** callout: dark night call-out panel: heading, big phone number and four numbered steps */
export default function Callout() {
  return (
    <section id="callout" data-8b-section="callout" className="is-dark">
      <div className="wrap co-grid">
        <div className="co-main">
          <div className="co-head">
            <h2 className="m-text-3" data-8b-motion="cutIn">Locked out at 2 a.m.?</h2>
            {" "}
            <span className="m-badge" data-8b-motion="ellipse">
              <svg className="m-badge__ring" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
                <ellipse cx="50" cy="25" rx="48" ry="22" pathLength="1" />
              </svg>
              <span className="m-badge__label">Answered by family</span>
            </span>
          </div>
          {" "}
          <a data-8b-placeholder="phone" className="m-link-2 co-phone" href="tel:+61800000000">08 0000 0000</a>
          {" "}
          <p className="m-text co-note">Call or text, any hour. The after-hours rate is quoted on the phone, never at the door.</p>
        </div>
        <ol className="co-steps" data-8b-items="">
          <li className="co-step" data-8b-motion="plateIn">
            <div className="co-plate m-surface-5">
              <span className="co-num">1</span>
              <h3 className="m-text-5">You call, a Marchetti answers</h3>
              <p className="m-text">No call centre. The person on the phone is the person in the van, or sitting next to them.</p>
            </div>
          </li>
          <li className="co-step" data-8b-motion="plateIn">
            <div className="co-plate m-surface-5">
              <span className="co-num">2</span>
              <h3 className="m-text-5">A fixed price before we leave</h3>
              <p className="m-text">Tell us the door and the lock and we give you the price. It doesn't grow on your doorstep.</p>
            </div>
          </li>
          <li className="co-step" data-8b-motion="plateIn">
            <div className="co-plate m-surface-5">
              <span className="co-num">3</span>
              <h3 className="m-text-5">On your step in about forty minutes</h3>
              <p className="m-text">Across metro Adelaide, day or night. We text you a photo of who's coming.</p>
            </div>
          </li>
          <li className="co-step" data-8b-motion="plateIn">
            <div className="co-plate m-surface-5">
              <span className="co-num">4</span>
              <h3 className="m-text-5">Opened, not wrecked</h3>
              <p className="m-text">We pick or bypass first. If a lock has to be drilled, we tell you why and replace it on the spot.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
