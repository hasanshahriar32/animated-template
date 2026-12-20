/** fleets: fleet cover for trades and small firms: a heading block with a quote button and a grid of one large photo, two small photos and two text cells (animation: scene:fleets) */
export default function Fleets() {
  return (
    <section id="fleets" className="fl" data-8b-section="fleets">
      <div className="fl-stage-room">
        <div className="fl__stage" data-8b-box="fleets-stage@section">
          <div className="fl__head" data-8b-box="fleets-head@section">
            <h2 className="fl__title m-text-3">
              <span className="fl__tl">Vans that</span>
              <span className="fl__tl">can't stop</span>
            </h2>
            <p className="fl__intro m-text-2">Fleet cover for trades and small firms: one account, any driver, and a hire van at the roadside when yours is off the road.</p>
            {" "}
            <a className="m-btn-2" href="#contact">
              <span className="m-btn__label">Ask for a fleet quote</span>
            </a>
          </div>
          <ul className="fl__grid" data-8b-items="" data-8b-fixed="5" data-8b-box="fleets-grid@section">
            <li className="fl__cell fl__cell--lead" data-8b-box="fleets-lead@section">
              <img src="https://images.unsplash.com/photo-1625148230889-8195e85aae6b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZWxlY3RyaWNpYW4lMjB2YW4lMjB0b29sc3xlbnwxfDB8fHwxNzkxNTcyNTA0fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=770&amp;q=60" width="1600" height="1067" alt="A tradesman with a loaded tool belt and a yellow ladder walking past his van" loading="lazy" />
            </li>
            <li className="fl__cell fl__cell--text">
              <h3 className="m-text-6">Plumbers, heating engineers, electricians</h3>
              <p className="m-text">Priority dispatch when the van carries the day's job, and the tools stay locked inside.</p>
            </li>
            <li className="fl__cell fl__cell--photo">
              <img src="https://images.unsplash.com/photo-1768400554801-2002b63e0591?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8d2hpdGUlMjB2YW58ZW58MXwwfHx8MTc5MTU3MDk1M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=470&amp;q=60" width="1600" height="901" alt="A white cargo van parked on gravel by a field" loading="lazy" />
            </li>
            <li className="fl__cell fl__cell--photo">
              <img src="https://images.unsplash.com/photo-1742858492775-8f58f645aa12?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d2hpdGUlMjB2YW58ZW58MXwwfHx8MTc5MTU3MDk1M3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=400&amp;q=60" width="1600" height="1067" alt="A delivery van with its back doors open beside a building" loading="lazy" />
            </li>
            <li className="fl__cell fl__cell--text">
              <h3 className="m-text-6">Couriers, florists, caterers</h3>
              <p className="m-text">The load moved into a hire van at the roadside, so the round goes on.</p>
            </li>
          </ul>
        </div>
        <div className="fl-stage-room-space" aria-hidden="true" hidden />
      </div>
    </section>
  );
}
