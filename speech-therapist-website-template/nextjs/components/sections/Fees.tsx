/** fees: a price list of five items and four questions on one panel */
export default function Fees() {
  return (
    <section id="fees" className="fees" data-8b-section="fees">
      <div className="fees__panel">
        <div className="fees__grid l-wrap">
          <div className="fees__intro">
            <h2 className="m-text-2" data-8b-motion="rise" data-8b-enter="92%">Fees, plainly</h2>
            <p className="m-text-5" data-8b-motion="rise" data-8b-enter="92%">No packages to sign up to, and no charge for cancelling with 48 hours' notice. You pay after each session.</p>
            <div className="fees__faq" data-8b-items=":scope > details">
              <details className="fees__q">
                <summary className="m-text-3">Do we need a referral?</summary>
                <p className="fees__a m-text">No. Parents can book with us directly. If your GP or health visitor has written to you, bring the letter along.</p>
              </details>
              <details className="fees__q">
                <summary className="m-text-3">What if my child won't join in?</summary>
                <p className="fees__a m-text">That's common, and it tells us something too. The first session is play on their terms, and you stay in the room.</p>
              </details>
              <details className="fees__q">
                <summary className="m-text-3">How many sessions will we need?</summary>
                <p className="fees__a m-text">It varies. We review the plan every six sessions and tell you honestly when it's time to stop.</p>
              </details>
              <details className="fees__q">
                <summary className="m-text-3">Can we claim the cost back?</summary>
                <p className="fees__a m-text">Some health insurers cover therapy from an HCPC-registered therapist. You'll get an itemised receipt for every session.</p>
              </details>
            </div>
          </div>
          <div className="fees__list m-surface">
            <dl data-8b-items=":scope > .fees__row">
              <div className="fees__row">
                <dt className="fees__name m-text">Free call with a therapist</dt>
                <dd className="fees__price">£0</dd>
                <dd className="fees__note m-text-4">15 minutes, by phone, at a time that suits you</dd>
              </div>
              <div className="fees__row">
                <dt className="fees__name m-text">First assessment and written plan</dt>
                <dd className="fees__price">£165</dd>
                <dd className="fees__note m-text-4">75 minutes in clinic or at home, plan within a week</dd>
              </div>
              <div className="fees__row">
                <dt className="fees__name m-text">Clinic or online session</dt>
                <dd className="fees__price">£72</dd>
                <dd className="fees__note m-text-4">45 minutes, with that week's games to take home</dd>
              </div>
              <div className="fees__row">
                <dt className="fees__name m-text">Home or nursery visit</dt>
                <dd className="fees__price">£85</dd>
                <dd className="fees__note m-text-4">45 minutes, travel included within Exeter</dd>
              </div>
              <div className="fees__row">
                <dt className="fees__name m-text">Report for school or an EHCP</dt>
                <dd className="fees__price">£120</dd>
                <dd className="fees__note m-text-4">From this price, quoted before we start</dd>
              </div>
            </dl>
            <p className="fees__small m-text-4">Sibling sessions back to back are £10 off each. Ask us about reduced fees if cost is what's stopping you.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
