/** faq: six questions and answers in native details elements */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="faq__inner l-wrap">
        <h2 className="m-text-3">Before you come</h2>
        <div className="faq__list" data-8b-items="">
          <details className="faq__item" data-8b-motion="walk" data-8b-enter="90%">
            <summary className="m-text-6">
              <span className="faq__q">Can anyone buy a seat at a runway show?</span>
            </summary>
            <p className="m-text">Yes. Half of every front row and all the standing room are sold to the public with a day or week pass. The other half goes to press, buyers and the designers' own guests.</p>
          </details>
          <details className="faq__item" data-8b-motion="walk" data-8b-enter="90%">
            <summary className="m-text-6">
              <span className="faq__q">How does the front-row ballot work?</span>
            </summary>
            <p className="m-text">Each pass gives you ballot entries: one for a day pass, one a day for a week pass. Seats for each show are drawn two days before it, and winners get a seat number by email.</p>
          </details>
          <details className="faq__item" data-8b-motion="walk" data-8b-enter="90%">
            <summary className="m-text-6">
              <span className="faq__q">How do I get between the venues?</span>
            </summary>
            <p className="m-text">A free water taxi links all five piers every twenty minutes from noon to midnight. Silo Hall and the Ropewalk are also ten minutes apart on foot.</p>
          </details>
          <details className="faq__item" data-8b-motion="walk" data-8b-enter="90%">
            <summary className="m-text-6">
              <span className="faq__q">Are the venues accessible?</span>
            </summary>
            <p className="m-text">All five have step-free routes and accessible toilets; Crane Quay is open, level ground. Tell us when you book and we will keep a front-row space for you.</p>
          </details>
          <details className="faq__item" data-8b-motion="walk" data-8b-enter="90%">
            <summary className="m-text-6">
              <span className="faq__q">What should I wear?</span>
            </summary>
            <p className="m-text">Whatever you would wear to the quay in March: it is cold by the water. The street photographers are looking for real clothes, not costumes.</p>
          </details>
          <details className="faq__item" data-8b-motion="walk" data-8b-enter="90%">
            <summary className="m-text-6">
              <span className="faq__q">I work in press or retail. How do I get accredited?</span>
            </summary>
            <p className="m-text">Write to us with the form below and name your publication or shop. Press and buyer accreditation closes on 22 February.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
