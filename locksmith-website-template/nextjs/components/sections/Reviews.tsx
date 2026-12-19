/** reviews: eight customer reviews on plates in two rows, drifting in opposite directions (animation: scene:reviews) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews">
      <div className="wrap rv-head">
        <h2 className="m-text-3">What the neighbours say</h2>
        {" "}
        <span className="m-badge" data-8b-motion="ellipse">
          <svg className="m-badge__ring" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
            <ellipse cx="50" cy="25" rx="48" ry="22" pathLength="1" />
          </svg>
          <span className="m-badge__label">5.0 from 212 reviews</span>
        </span>
      </div>
      <div className="rv-rows">
        <ul className="rv-row" data-8b-items="">
          <li className="rv-card m-surface">
            <p className="m-text-6">“Locked out with the baby asleep inside. Dom was there in 25 minutes and the door didn't get a scratch.”</p>
            <p className="m-text-2">Hannah, Norwood</p>
          </li>
          <li className="rv-card m-surface-4">
            <p className="m-text-6">“They told me I only needed a rekey, not three new locks. Saved me a couple of hundred dollars.”</p>
            <p className="m-text-2">Priya, Prospect</p>
          </li>
          <li className="rv-card m-surface-2">
            <p className="m-text-6">“Lucia opened a safe nobody had the code for since 2009. Very calm, very tidy.”</p>
            <p className="m-text-2">Marco, Unley</p>
          </li>
          <li className="rv-card m-surface">
            <p className="m-text-6">“Quoted on the phone, paid exactly that. Rare, these days.”</p>
            <p className="m-text-2">Jo, Semaphore</p>
          </li>
        </ul>
        <ul className="rv-row" data-8b-items="">
          <li className="rv-card m-surface-2">
            <p className="m-text-6">“Window locks through the whole house in one afternoon, and they vacuumed up after themselves.”</p>
            <p className="m-text-2">Ellen, Brighton</p>
          </li>
          <li className="rv-card m-surface">
            <p className="m-text-6">“Kieran cut six keys for our café while I waited. All six work, which is a first.”</p>
            <p className="m-text-2">Sam, Glenelg</p>
          </li>
          <li className="rv-card m-surface-4">
            <p className="m-text-6">“They sent a photo of who was coming at 1 a.m. Small thing, made me feel safe.”</p>
            <p className="m-text-2">Lin, Kensington</p>
          </li>
          <li className="rv-card m-surface">
            <p className="m-text-6">“Third generation of my family to call them. Same honest prices.”</p>
            <p className="m-text-2">Rob, Walkerville</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
