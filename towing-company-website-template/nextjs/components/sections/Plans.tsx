/** plans: a comparison table of three cover plans with monthly prices and a yellow column that follows the reading line (animation: scene:plans) */
export default function Plans() {
  return (
    <section id="plans" className="pl" data-8b-section="plans">
      <div className="pl__head">
        <h2 className="m-text-3" data-8b-motion="rise">Cover, three ways</h2>
        <p className="m-text-2">Or no plan at all: a call-out without cover is £145 at the kerb and £190 with a tow inside the county.</p>
      </div>
      <div className="pl__wrap">
        <div className="pl__hi" aria-hidden="true" />
        <table className="pl__table">
          <caption className="sr-only">What each plan covers</caption>
          {" "}
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Included help</span>
              </th>
              <th scope="col">
                <span className="pl__plan m-text-6">Kerbside</span>
                <span className="pl__price m-text-5">£6 a month</span>
              </th>
              <th scope="col">
                <span className="pl__plan m-text-6">Recovery</span>
                <span className="pl__price m-text-5">£11 a month</span>
              </th>
              <th scope="col">
                <span className="pl__plan m-text-6">Anywhere</span>
                <span className="pl__price m-text-5">£17 a month</span>
              </th>
            </tr>
          </thead>
          <tbody data-8b-items="">
            <tr data-plan="1" data-8b-motion="mark" data-8b-enter="56% toggle">
              <th scope="row" className="m-text">Repair at the roadside, any hour</th>
              <td>
                <span className="pl__yes">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="m3 10 5 5 9-10" />
                  </svg>
                  <span className="sr-only">Included</span>
                </span>
              </td>
              <td>
                <span className="pl__yes">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="m3 10 5 5 9-10" />
                  </svg>
                  <span className="sr-only">Included</span>
                </span>
              </td>
              <td>
                <span className="pl__yes">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="m3 10 5 5 9-10" />
                  </svg>
                  <span className="sr-only">Included</span>
                </span>
              </td>
            </tr>
            <tr data-plan="2" data-8b-motion="mark" data-8b-enter="56% toggle">
              <th scope="row" className="m-text">Help when the car won't start at home</th>
              <td>
                <span className="pl__no">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5 10h10" />
                  </svg>
                  <span className="sr-only">Not included</span>
                </span>
              </td>
              <td>
                <span className="pl__yes">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="m3 10 5 5 9-10" />
                  </svg>
                  <span className="sr-only">Included</span>
                </span>
              </td>
              <td>
                <span className="pl__yes">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="m3 10 5 5 9-10" />
                  </svg>
                  <span className="sr-only">Included</span>
                </span>
              </td>
            </tr>
            <tr data-plan="2" data-8b-motion="mark" data-8b-enter="56% toggle">
              <th scope="row" className="m-text">A tow to any garage in the county</th>
              <td>
                <span className="pl__no">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5 10h10" />
                  </svg>
                  <span className="sr-only">Not included</span>
                </span>
              </td>
              <td>
                <span className="pl__yes">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="m3 10 5 5 9-10" />
                  </svg>
                  <span className="sr-only">Included</span>
                </span>
              </td>
              <td>
                <span className="pl__yes">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="m3 10 5 5 9-10" />
                  </svg>
                  <span className="sr-only">Included</span>
                </span>
              </td>
            </tr>
            <tr data-plan="3" data-8b-motion="mark" data-8b-enter="56% toggle">
              <th scope="row" className="m-text">Cover in any car you drive</th>
              <td>
                <span className="pl__no">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5 10h10" />
                  </svg>
                  <span className="sr-only">Not included</span>
                </span>
              </td>
              <td>
                <span className="pl__no">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5 10h10" />
                  </svg>
                  <span className="sr-only">Not included</span>
                </span>
              </td>
              <td>
                <span className="pl__yes">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="m3 10 5 5 9-10" />
                  </svg>
                  <span className="sr-only">Included</span>
                </span>
              </td>
            </tr>
            <tr data-plan="3" data-8b-motion="mark" data-8b-enter="56% toggle">
              <th scope="row" className="m-text">A tow anywhere in mainland Britain</th>
              <td>
                <span className="pl__no">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5 10h10" />
                  </svg>
                  <span className="sr-only">Not included</span>
                </span>
              </td>
              <td>
                <span className="pl__no">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5 10h10" />
                  </svg>
                  <span className="sr-only">Not included</span>
                </span>
              </td>
              <td>
                <span className="pl__yes">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="m3 10 5 5 9-10" />
                  </svg>
                  <span className="sr-only">Included</span>
                </span>
              </td>
            </tr>
            <tr data-plan="3" data-8b-motion="mark" data-8b-enter="56% toggle">
              <th scope="row" className="m-text">A courtesy car for three days</th>
              <td>
                <span className="pl__no">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5 10h10" />
                  </svg>
                  <span className="sr-only">Not included</span>
                </span>
              </td>
              <td>
                <span className="pl__no">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M5 10h10" />
                  </svg>
                  <span className="sr-only">Not included</span>
                </span>
              </td>
              <td>
                <span className="pl__yes">
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="m3 10 5 5 9-10" />
                  </svg>
                  <span className="sr-only">Included</span>
                </span>
              </td>
            </tr>
          </tbody>
        </table>
        {" "}
        <span className="pl__end" data-8b-motion="mark" data-8b-enter="56% toggle" aria-hidden="true" hidden />
      </div>
      <div className="pl__foot">
        <a className="m-btn" href="#contact">
          <span className="m-btn__label">Join Winch</span>
        </a>
        {" "}
        <p className="pl__note m-text">Most members choose Recovery. Every plan starts the day you join and stops any month you like.</p>
      </div>
    </section>
  );
}
