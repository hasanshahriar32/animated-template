/** privacy: four things the app refuses to do, each a short sentence with an explanation */
export default function Vault() {
  return (
    <section id="vault" data-8b-section="privacy">
      <h2 className="vault__title m-text-3" data-8b-motion="fillWords" data-8b-split="words">What Allot can’t do, on purpose.</h2>
      <ul className="vault__list" data-8b-items="">
        <li className="refusal">
          <span className="vault__rule" data-8b-motion="streak" aria-hidden="true" data-8b-enter="92%" />
          {" "}
          <div className="refusal__body" data-8b-motion="laneIn">
            <p className="m-text-7">Move money without you.</p>
            <p className="m-text">Every transfer between your accounts waits for your tap. Allot can suggest one; only you can send it.</p>
          </div>
        </li>
        <li className="refusal">
          <span className="vault__rule" data-8b-motion="streak" aria-hidden="true" data-8b-enter="92%" />
          {" "}
          <div className="refusal__body" data-8b-motion="laneIn">
            <p className="m-text-7">See your bank password.</p>
            <p className="m-text">You sign in on your bank’s own screen. Allot gets read-only access that you can revoke at any time.</p>
          </div>
        </li>
        <li className="refusal">
          <span className="vault__rule" data-8b-motion="streak" aria-hidden="true" data-8b-enter="92%" />
          {" "}
          <div className="refusal__body" data-8b-motion="laneIn">
            <p className="m-text-7">Sell what it learns.</p>
            <p className="m-text">No ads and no data brokers. Plus subscriptions pay for Allot, so you are the customer, not the product.</p>
          </div>
        </li>
        <li className="refusal">
          <span className="vault__rule" data-8b-motion="streak" aria-hidden="true" data-8b-enter="92%" />
          {" "}
          <div className="refusal__body" data-8b-motion="laneIn">
            <p className="m-text-7">Keep your data after you leave.</p>
            <p className="m-text">Delete your account and everything goes with it within 30 days, backups included.</p>
          </div>
        </li>
      </ul>
    </section>
  );
}
