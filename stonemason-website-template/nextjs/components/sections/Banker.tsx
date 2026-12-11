/** banker: a photo of rough stone blocks whose frame is cut step by step, beside four numbered process steps (demo: survey, sawing, working, signing and setting) (animation: scene:banker) */
export default function Banker() {
  return (
    <section id="banker" className="l-panel" data-8b-section="banker" aria-labelledby="banker-title">
      <div className="bk-grid l-wrap">
        <div className="bk-head">
          <h2 className="m-text-2" id="banker-title" data-8b-motion="lines" data-8b-split="lines">From the bed to the wall</h2>
          <p className="m-text-5">A stone is chosen, squared, worked and set by the same few hands. Nothing is cut until it has been drawn full size.</p>
        </div>
        <div className="bk-visual">
          <figure className="bk-frame">
            <img src="https://images.unsplash.com/photo-1759059228251-273b42bbcaf1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y3V0JTIwc3RvbmUlMjBibG9ja3N8ZW58MXwwfHx8MTc5MTQwODgxNXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1350&q=60" width="1600" height="1058" alt="Rough-cut stone blocks lying on the ground at a yard" loading="lazy" />
            {" "}
            <svg className="bk-sign m-mark" viewBox="0 0 48 48" aria-hidden="true">
              <path d="M24 6V42M8 15L40 33M40 15L8 33" />
            </svg>
          </figure>
        </div>
        <ol className="bk-list" data-8b-items=":scope > li">
          <li className="bk-step">
            <span className="m-text-4">Step 1</span>
            {" "}
            <h3 className="m-text-3">Survey and template</h3>
            <p className="m-text">We measure the opening or the decayed stone, draw the profile full size and cut a zinc template from it.</p>
          </li>
          <li className="bk-step">
            <span className="m-text-4">Step 2</span>
            {" "}
            <h3 className="m-text-3">Sawn on its bed</h3>
            <p className="m-text">The block is chosen for colour and grain and sawn square, marked so it will be laid the way it lay in the ground.</p>
          </li>
          <li className="bk-step">
            <span className="m-text-4">Step 3</span>
            {" "}
            <h3 className="m-text-3">Worked at the banker</h3>
            <p className="m-text">Mouldings are worked by hand with drag, claw and chisel until the profile meets the template along its whole length.</p>
          </li>
          <li className="bk-step">
            <span className="m-text-4">Step 4</span>
            {" "}
            <h3 className="m-text-3">Signed and set</h3>
            <p className="m-text">The mason cuts their mark on a hidden face, and the stone is fixed in lime by the team that made it.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
