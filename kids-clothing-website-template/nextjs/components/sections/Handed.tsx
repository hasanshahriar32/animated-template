/** hand-me-down: one yellow coat passes between three children while a red marker steps down their names (animation: scene:coat-relay) */
export default function Handed() {
  return (
    <section id="handed" data-8b-section="hand-me-down" aria-labelledby="handed-title">
      <div className="handed-stage-room">
        <div className="handed-stage">
          <div className="m-capsule handed-frame">
            <img className="handed-photo" src="https://images.unsplash.com/photo-1622630893218-52686fbdde23?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2hpbGQlMjB5ZWxsb3clMjByYWluY29hdHxlbnwxfDF8fHwxNzkxNDYyNDY4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="Child in a yellow raincoat holding yellow balloons by a painted wall" width="4160" height="6240" loading="lazy" />
            {" "}
            <img className="handed-photo" src="https://images.unsplash.com/photo-1781735974892-360b1cbf8765?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2hpbGQlMjB5ZWxsb3clMjByYWluY29hdHxlbnwxfDF8fHwxNzkxNDYyNDY4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" alt="Child in a yellow raincoat crouching on a wet path" width="4000" height="6016" loading="lazy" />
            {" "}
            <img className="handed-photo" src="https://images.unsplash.com/photo-1636363285075-5494f25c78fd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2hpbGQlMjB5ZWxsb3clMjByYWluY29hdHxlbnwxfDF8fHwxNzkxNDYyNDY4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=360&q=60" alt="Small child in a yellow raincoat walking away across a wet court" width="2914" height="5180" loading="lazy" />
          </div>
          <div className="handed-copy">
            <h2 id="handed-title" className="m-text-3">One coat, three winters</h2>
            <p className="m-text handed-lead">Every Tumbli label has room for three names. When the first child grows out of it, it goes to the next, and we patch whatever needs it on the way.</p>
            <ol className="handed-names" data-8b-items="" data-8b-fixed="3">
              <li className="handed-name" data-8b-box="handed-r0@section">
                <span className="m-text-2 handed-name__who">Isla</span>
                <span className="m-text-4 handed-name__when">Winter 2023</span>
                <span className="m-text handed-name__line">Wore it to nursery and up every tree in Preston Park.</span>
              </li>
              <li className="handed-name" data-8b-box="handed-r1@section">
                <span className="m-text-2 handed-name__who">Arlo</span>
                <span className="m-text-4 handed-name__when">Winter 2024</span>
                <span className="m-text handed-name__line">Got it with a new hood toggle and two patched elbows.</span>
              </li>
              <li className="handed-name" data-8b-box="handed-r2@section">
                <span className="m-text-2 handed-name__who">Wren</span>
                <span className="m-text-4 handed-name__when">Winter 2025</span>
                <span className="m-text handed-name__line">Wears it now. The label is full; the coat is not.</span>
                <span className="handed-marker" aria-hidden="true" />
              </li>
            </ol>
          </div>
        </div>
        <div className="handed-stage-room-space" aria-hidden="true" hidden />
      </div>
    </section>
  );
}
