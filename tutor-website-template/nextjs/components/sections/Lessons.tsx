/** lessons: heading with a button, a photo and a five-step list of what happens in one lesson */
export default function Lessons() {
  return (
    <section id="lessons" data-8b-section="lessons" aria-labelledby="lessons-title">
      <div className="wrap">
        <div className="le-head">
          <h2 className="m-text-3" id="lessons-title">What happens in fifty-five minutes</h2>
          {" "}
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a taster lesson</span>
          </a>
        </div>
        <div className="le-body">
          <figure className="le-photo m-frame" data-8b-motion="soften" data-8b-enter="90%">
            <img src="https://images.unsplash.com/photo-1653276071161-379c70560951?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c3R1ZHlpbmclMjB0b2dldGhlciUyMHRhYmxlfGVufDF8MHx8fDE3OTE0NzQyMDR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1000&amp;q=60" alt="A tutor leaning over a student's worksheet, pointing at a line with a pencil" width="1000" height="667" loading="lazy" />
          </figure>
          <div className="m-surface">
            <ol className="le-list m-surface-2" data-8b-items="" data-8b-motion="settle" data-8b-enter="90%">
              <li className="le-item">
                <h3 className="m-text-4">Recall</h3>
                <p className="m-text">Five questions from last week, no notes. What gets forgotten tells us where to start.</p>
              </li>
              <li className="le-item">
                <h3 className="m-text-4">One new idea</h3>
                <p className="m-text">Taught once, slowly, on paper, with the tutor's own worked example beside the textbook's.</p>
              </li>
              <li className="le-item">
                <h3 className="m-text-4">Your turn</h3>
                <p className="m-text">Exam questions in silence while the tutor watches the working, not the answer.</p>
              </li>
              <li className="le-item">
                <h3 className="m-text-4">Mark together</h3>
                <p className="m-text">Mistakes sorted into slips, gaps and misunderstandings, because each needs a different fix.</p>
              </li>
              <li className="le-item">
                <h3 className="m-text-4">The note</h3>
                <p className="m-text">Five minutes to write the note home before the tutor leaves the table.</p>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
