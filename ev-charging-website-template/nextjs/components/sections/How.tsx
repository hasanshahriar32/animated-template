/** how: a charge in four moves with a charge bar that fills as the steps light up (animation: scene:how) */
export default function How() {
  return (
    <section id="how" data-8b-section="how">
      <div className="l-wrap l-bento hw__grid">
        <div className="m-surface hw__intro">
          <h2 className="m-text-2">A charge in four moves</h2>
          <p className="m-text-5">No app to download, no account to open. Most drivers are back on the road inside twenty minutes.</p>
        </div>
        <figure className="hw__photo">
          <img src="https://images.unsplash.com/photo-1671782584185-1300064c5289?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fGVsZWN0cmljJTIwdmVoaWNsZSUyMGNoYXJnaW5nfGVufDF8MHx8fDE3OTE0NzA5OTV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=840&q=60" width="1200" height="711" alt="A driver lifting a charging connector towards a car's charge port" loading="lazy" />
        </figure>
        <div className="m-surface hw__meter">
          <p className="m-text-4 hw__from">Arrive at 10%</p>
          <div className="hw__track" aria-hidden="true">
            <span className="hw__fill" />
          </div>
          <p className="m-text-4 hw__to">Leave at 80%</p>
        </div>
        <ol className="hw__steps" data-8b-items="" data-8b-fixed="4">
          <li className="m-surface hw__step">
            <span className="hw__mark" data-8b-motion="mark" data-8b-enter="92% toggle" aria-hidden="true" hidden />
            <span className="hw__num">1</span>
            <h3 className="m-text-3">Pull into any bay</h3>
            <p className="m-text">Every bay takes every car: no brand-only bays, no adapters. A white light means it is free.</p>
            <p className="m-text-4 hw__time">At the start</p>
          </li>
          <li className="m-surface hw__step">
            <span className="hw__mark" data-8b-motion="mark" data-8b-enter="92% toggle" aria-hidden="true" hidden />
            <span className="hw__num">2</span>
            <h3 className="m-text-3">Plug in</h3>
            <p className="m-text">The cable is attached and long enough for a charge port at the front, side or back.</p>
            <p className="m-text-4 hw__time">Thirty seconds in</p>
          </li>
          <li className="m-surface hw__step">
            <span className="hw__mark" data-8b-motion="mark" data-8b-enter="92% toggle" aria-hidden="true" hidden />
            <span className="hw__num">3</span>
            <h3 className="m-text-3">Tap a card</h3>
            <p className="m-text">Hold any contactless card, phone or watch to the reader. Power flows in seconds.</p>
            <p className="m-text-4 hw__time">Under a minute in</p>
          </li>
          <li className="m-surface hw__step">
            <span className="hw__mark" data-8b-motion="mark" data-8b-enter="92% toggle" aria-hidden="true" hidden />
            <span className="hw__num">4</span>
            <h3 className="m-text-3">Leave at 80%</h3>
            <p className="m-text">We text the receipt and a nudge at 80%. The last fifth is slow; leave it for the next driver.</p>
            <p className="m-text-4 hw__time">About eighteen minutes in</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
