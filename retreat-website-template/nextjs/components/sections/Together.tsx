/** together: one pinned photo of a cushion hall, split in two halves that join under the words "Alone, together" (animation: scene:together) */
export default function Together() {
  return (
    <section id="together" className="together" data-8b-section="together">
      <div className="together__stage" data-8b-box="together-stage@section">
        <div className="together__grid" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className="together__frame" data-8b-copies="1">
          <img src="https://images.unsplash.com/photo-1749642955698-ebe5e4579034?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cm93cyUyMG9mJTIwbWVkaXRhdGlvbiUyMGN1c2hpb25zfGVufDF8MHx8fDE3OTE0NjI4NDR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="Round meditation cushions spread across a blue floor in a hall of tall paper-screen windows" width="1600" height="1200" loading="lazy" />
          {" "}
          <span className="together__shade" aria-hidden="true" />
        </div>
        <div className="together__copy">
          <h2 className="m-text-3 together__title"><span className="together__word" data-8b-box="together-word">Alone,</span> <span className="together__word" data-8b-box="together-word">together</span></h2>
          <p className="m-text-4 together__text">Forty cushions, one bell and nobody asking how it went. You sit on your own, in a room full of people doing the same.</p>
        </div>
      </div>
    </section>
  );
}
