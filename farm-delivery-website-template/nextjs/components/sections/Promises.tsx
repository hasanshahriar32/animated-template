/** promises: six promises read one at a time while a six-armed asterisk assembles and turns (animation: scene:promises-dial) */
export default function Promises() {
  return (
    <section id="promises" data-8b-section="promises" aria-labelledby="promises-title">
      <div className="pr-mark" aria-hidden="true">
        <div className="pr-mark__hold">
          <div className="pr-star">
            <svg className="m-star" viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
              <g fill="currentColor">
                <g>
                  <rect className="m-star__arm" x="-2" y="-17" width="102" height="34" />
                </g>
                <g transform="rotate(300)">
                  <rect className="m-star__arm" x="-2" y="-17" width="102" height="34" />
                </g>
                <g transform="rotate(60)">
                  <rect className="m-star__arm" x="-2" y="-17" width="102" height="34" />
                </g>
                <g transform="rotate(240)">
                  <rect className="m-star__arm" x="-2" y="-17" width="102" height="34" />
                </g>
                <g transform="rotate(120)">
                  <rect className="m-star__arm" x="-2" y="-17" width="102" height="34" />
                </g>
                <g transform="rotate(180)">
                  <rect className="m-star__arm" x="-2" y="-17" width="102" height="34" />
                </g>
              </g>
            </svg>
          </div>
        </div>
      </div>
      <div className="pr-body">
        <h2 className="m-text-3" id="promises-title" data-8b-motion="rows" data-8b-split="lines" data-8b-enter="86%">The asterisk is the promise, not the small print.</h2>
        <ol className="pr-list" data-8b-items=":scope > .pr-item" data-8b-fixed="6">
          <li className="pr-item">
            <h3 className="m-text-6">Nothing flown in.</h3>
            <p className="m-text">If it can't come by road from within forty miles, it isn't in the box. That's why there are no bananas.</p>
          </li>
          <li className="pr-item">
            <h3 className="m-text-6">Nothing heated under glass.</h3>
            <p className="m-text">Tunnels keep the rain off; they never burn gas. Tomatoes arrive in July, not in March.</p>
          </li>
          <li className="pr-item">
            <h3 className="m-text-6">No plastic, not even the tape.</h3>
            <p className="m-text">Paper bags, a waxed cotton wrap for the leaves, and a crate that comes back.</p>
          </li>
          <li className="pr-item">
            <h3 className="m-text-6">Growers set the price.</h3>
            <p className="m-text">Each farm names its price before the season starts, and the box price is built up from there.</p>
          </li>
          <li className="pr-item">
            <h3 className="m-text-6">Picked the day it travels.</h3>
            <p className="m-text">Leaves and roots leave the field the morning they reach you. Only squash and onions are cured, on the farm.</p>
          </li>
          <li className="pr-item">
            <h3 className="m-text-6">Skip or stop any week.</h3>
            <p className="m-text">No contract and no minimum. Pause for a holiday from your account up to Sunday midnight.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
