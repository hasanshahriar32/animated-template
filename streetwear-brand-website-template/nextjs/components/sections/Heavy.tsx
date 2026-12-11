/** made heavy: one hoodie up close: a hoodie photo with four numbered details: hood, cords, shoulder, pocket (animation: scene:heavy-tour) */
export default function Heavy() {
  return (
    <section id="heavy" data-8b-section="made heavy: one hoodie up close">
      <div className="hv-head">
        <h2 className="m-text-2">Made<br />heavy</h2>
        <p className="m-text-7">Doodles deserve a canvas that lasts. Our hoodie is cut boxy from brushed fleece and built to be worn through a hundred washes.</p>
      </div>
      <div className="hv-stage">
        <ol className="hv-list" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="hv-item" data-x="52" data-y="27">
            <span className="hv-num m-text-3">1</span>
            <h3 className="m-text-6">Double-layer hood</h3>
            <p className="m-text">Holds its shape, frames the face, never flops.</p>
          </li>
          <li className="hv-item" data-x="51" data-y="58">
            <span className="hv-num m-text-3">2</span>
            <h3 className="m-text-6">Flat cotton cords</h3>
            <p className="m-text">Knotted by hand, metal-free tips.</p>
          </li>
          <li className="hv-item" data-x="26" data-y="52">
            <span className="hv-num m-text-3">3</span>
            <h3 className="m-text-6">Dropped shoulder</h3>
            <p className="m-text">Room to move, room for a big back print.</p>
          </li>
          <li className="hv-item" data-x="50" data-y="86">
            <span className="hv-num m-text-3">4</span>
            <h3 className="m-text-6">Deep kangaroo pocket</h3>
            <p className="m-text">Fits a sketchbook, a phone and cold hands.</p>
          </li>
        </ol>
        <div className="hv-frame">
          <div className="hv-zoom">
            <img src="https://images.unsplash.com/photo-1642978277577-83c6ceac4820?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8aG9vZGllJTIwY2xvc2UlMjB1cHxlbnwxfDF8fHwxNzkxMjM2NDM4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="A smiling young man in a light grey heavyweight hoodie with his hands in the front pocket" width="1400" height="1750" loading="lazy" />
            {" "}
            <svg className="hv-marks" viewBox="0 0 400 500" aria-hidden="true">
              {" "}
              <ellipse cx="208" cy="135" rx="70" ry="80" />
              {" "}
              <ellipse cx="204" cy="290" rx="40" ry="62" />
              {" "}
              <ellipse cx="104" cy="260" rx="44" ry="50" />
              {" "}
              <ellipse cx="200" cy="430" rx="80" ry="40" />
              {" "}
            </svg>
            {" "}
            <span className="hv-pin m-text-3" style={{ left: "70%", top: "16%" }} aria-hidden="true">1</span>
            {" "}
            <span className="hv-pin m-text-3" style={{ left: "63%", top: "50%" }} aria-hidden="true">2</span>
            {" "}
            <span className="hv-pin m-text-3" style={{ left: "14%", top: "42%" }} aria-hidden="true">3</span>
            {" "}
            <span className="hv-pin m-text-3" style={{ left: "72%", top: "84%" }} aria-hidden="true">4</span>
          </div>
        </div>
      </div>
    </section>
  );
}
