/** ritual: three steps of one round (heat, cold, rest) beside a held photo frame that opens into each in turn (animation: scene:round-frame) */
export default function Round() {
  return (
    <section id="round" className="l-sec" data-8b-section="ritual" aria-labelledby="round-title">
      <p className="m-rail">The round</p>
      <div className="rd-head">
        <h2 id="round-title" className="m-text-3 rd-title">
          <span>One round,</span>
          <span>three temperatures</span>
        </h2>
        <p className="m-text-5" data-8b-motion="steam">Bathers here follow an old order. Repeat it three or four times; nobody keeps count but you.</p>
      </div>
      <div className="rd-body">
        <ol className="rd-steps" data-8b-items=":scope > .rd-step" data-8b-fixed="3">
          <li className="rd-step" data-tone="hot">
            <p className="rd-num m-text-4">Step 1</p>
            <h3 className="m-text-7">Heat</h3>
            <p className="m-text-5">Twelve minutes on the upper bench.</p>
            <p className="m-text">Sit high and breathe slowly. Pour water on the stones when the room asks for it, and let the heat climb until your shoulders drop.</p>
            <p className="rd-meta m-text-4">8–15 min · 80–95 °C</p>
          </li>
          <li className="rd-step" data-tone="cold">
            <p className="rd-num m-text-4">Step 2</p>
            <h3 className="m-text-7">Cold</h3>
            <p className="m-text-5">Twenty steps to the lake.</p>
            <p className="m-text">Walk out along the jetty and go in to the shoulders. For one minute the cold shuts every thought out; that is the point of it.</p>
            <p className="rd-meta m-text-4">1–2 min · 4–16 °C</p>
          </li>
          <li className="rd-step" data-tone="still">
            <p className="rd-num m-text-4">Step 3</p>
            <h3 className="m-text-7">Rest</h3>
            <p className="m-text-5">As long as it takes.</p>
            <p className="m-text">Wrap up by the stove, drink something warm and say nothing. The calm that arrives now is the reason you came.</p>
            <p className="rd-meta m-text-4">15–20 min · by the window</p>
          </li>
        </ol>
        <div className="rd-aside">
          <div className="rd-frame">
            <figure className="rd-shot rd-shot--heat">
              <img src="https://images.unsplash.com/photo-1741601273990-df3fca1d2bd9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d2F0ZXIlMjBwb3VyZWQlMjBzYXVuYSUyMHN0b25lc3xlbnwxfDF8fHwxNzkxMzg0MTg5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=510&q=60" alt="A bather pours a ladle of water onto the hot stones" width="1600" height="2400" loading="lazy" />
            </figure>
            <figure className="rd-shot rd-shot--cold">
              <img src="https://images.unsplash.com/photo-1677467836095-c153c1f7a35b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8aWNlJTIwaG9sZSUyMGZyb3plbiUyMGxha2UlMjBzd2ltbWluZ3xlbnwxfDF8fHwxNzkxMzg0MTkwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=510&q=60" alt="A round hole cut through snow and ice into the dark lake" width="1600" height="2133" loading="lazy" />
            </figure>
            <figure className="rd-shot rd-shot--rest">
              <img src="https://images.unsplash.com/photo-1733324769520-4b26642779de?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8cmVzdGluZyUyMGJsYW5rZXQlMjB0ZWElMjB3aW5kb3d8ZW58MXwxfHx8MTc5MTM4NDE5MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=510&q=60" alt="A guest resting under a wool blanket with a warm drink by the window" width="1600" height="2240" loading="lazy" />
            </figure>
            {" "}
            <span className="rd-tint rd-tint--hot" aria-hidden="true" />
            {" "}
            <span className="rd-tint rd-tint--cold" aria-hidden="true" />
          </div>
          <ul className="rd-labels m-text-4" aria-hidden="true">
            <li>Heat</li>
            <li>Cold</li>
            <li>Rest</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
