/** pricing: three plans (Free, Team, Business) with a yellow middle plan (animation: scene:pricing) */
export default function Pricing() {
  return (
    <section className="pricing" id="pricing" data-8b-section="pricing" aria-labelledby="pricing-title">
      <div className="u-wrap">
        <div className="pr-head">
          <h2 className="m-text-2 pr-title" id="pricing-title">Priced for teams, <span className="m-text-2__dim">not enterprises.</span></h2>
          <p className="m-text-4">Every plan checks from all 16 regions. Pay monthly, cancel in two clicks, and keep your status page on Free if you leave.</p>
        </div>
        <ul className="pr-plans" data-8b-items="" data-8b-box="pricing-list@section" data-8b-fixed="3">
          <li className="pr-plan" data-8b-box="pricing-plan">
            <h3 className="m-text-3 pr-name">Free</h3>
            <p className="pr-price">
              <data className="m-text-2 pr-amount" value="0">$0</data>
              <span className="pr-per">forever</span>
            </p>
            <p className="pr-for">For side projects and first launches.</p>
            <ul className="pr-features" data-8b-items="" data-8b-motion="grow">
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />10 monitors</li>
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />Checks every 3 minutes</li>
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />One status page</li>
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />Email and Slack alerts</li>
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />One user</li>
            </ul>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Create a free account</span>
              <span className="m-btn__arrow" aria-hidden="true">→</span>
            </a>
          </li>
          <li className="pr-plan pr-plan--accent" data-8b-box="pricing-plan">
            <h3 className="m-text-3 pr-name">Team</h3>
            <p className="pr-price">
              <data className="m-text-2 pr-amount" value="24">$24</data>
              <span className="pr-per">per month</span>
            </p>
            <p className="pr-for">For products with customers who notice.</p>
            <ul className="pr-features" data-8b-items="" data-8b-motion="grow">
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />50 monitors</li>
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />Checks every 30 seconds</li>
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />On-call rota and escalation</li>
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />SMS and voice calls</li>
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />Three status pages, ten users</li>
            </ul>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn__label">Try Team for 14 days</span>
              <span className="m-btn__arrow" aria-hidden="true">→</span>
            </a>
          </li>
          <li className="pr-plan" data-8b-box="pricing-plan">
            <h3 className="m-text-3 pr-name">Business</h3>
            <p className="pr-price">
              <data className="m-text-2 pr-amount" value="79">$79</data>
              <span className="pr-per">per month</span>
            </p>
            <p className="pr-for">For teams with an uptime promise in a contract.</p>
            <ul className="pr-features" data-8b-items="" data-8b-motion="grow">
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />200 monitors</li>
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />Checks every 15 seconds</li>
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />Private probes</li>
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />SSO and audit log</li>
              <li><span className="pr-tick" data-grow="" aria-hidden="true" />Unlimited pages and users</li>
            </ul>
            {" "}
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Talk to us</span>
              <span className="m-btn__arrow" aria-hidden="true">→</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
