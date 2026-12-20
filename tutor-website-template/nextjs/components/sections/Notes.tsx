/** notes: heading and text beside a sample lesson note with four rows and a signature (animation: scene:notes) */
export default function Notes() {
  return (
    <section id="notes" data-8b-section="notes" aria-labelledby="notes-title">
      <div className="wrap no">
        <div className="no-text">
          <h2 className="m-text-3" id="notes-title">A note home after every lesson</h2>
          <p className="m-text-6">Parents shouldn’t have to ask “how did it go?”. Before leaving, the tutor writes four lines: what was covered, what clicked, what still wobbles and what to do before next week.</p>
        </div>
        <div className="m-surface">
          <article className="no-note m-surface-2" aria-labelledby="note-title">
            <header className="no-head">
              <h3 className="m-text-4" id="note-title">Theo, Chemistry</h3>
              <p className="m-text-5">Thursday 13 March, 17:00</p>
            </header>
            <dl className="no-rows" data-8b-items="">
              <div className="no-row">
                <dt className="m-text-5">Covered</dt>
                <dd className="m-text">Moles and the Avogadro constant; two exam questions from the 2023 Paper 1.</dd>
              </div>
              <div className="no-row">
                <dt className="m-text-5">Clicked</dt>
                <dd className="m-text">Theo set up the mole ratio himself on the second question, without a prompt.</dd>
              </div>
              <div className="no-row">
                <dt className="m-text-5">Still wobbly</dt>
                <dd className="m-text">Converting grams to moles under time pressure; he rushes the units.</dd>
              </div>
              <div className="no-row">
                <dt className="m-text-5">Before Thursday</dt>
                <dd className="m-text">Fifteen minutes on questions 4 to 6 in his book. No more than that.</dd>
              </div>
            </dl>
            <footer className="no-foot">
              <span className="mark" aria-hidden="true">
                <i />
                <i />
              </span>
              <p className="m-text-5"><strong>Ngozi Okafor</strong>, sent at 18:02</p>
            </footer>
          </article>
        </div>
      </div>
    </section>
  );
}
