/** faq: six questions and answers as native details elements beside a sticky heading */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-head">
        <h2 className="m-text-2" id="faq-title">Questions from the <span className="m-mark" data-8b-motion="mark" data-8b-enter="84%">door</span></h2>
        <p className="fq-intro m-text">What people usually ask on their first evening, before they sit down.</p>
      </div>
      <div className="fq-list" data-8b-items="">
        <details className="fq-item">
          <summary className="fq-q m-text-6">I can't draw at all. Is that a problem?<span className="fq-sign" aria-hidden="true" /></summary>
          <p className="fq-a m-text">That is who most of our courses are for. Drawing and lettering are taught skills; nobody in week one is expected to be good, only to turn up.</p>
        </details>
        <details className="fq-item">
          <summary className="fq-q m-text-6">I'm left-handed.<span className="fq-sign" aria-hidden="true" /></summary>
          <p className="fq-a m-text">So is about one student in eight. Tutors show left-handed pen positions and we keep left-oblique nibs in the kit cupboard.</p>
        </details>
        <details className="fq-item">
          <summary className="fq-q m-text-6">What if I miss a week?<span className="fq-sign" aria-hidden="true" /></summary>
          <p className="fq-a m-text">Each course has a catch-up evening at the end of term, and the evening's exemplar sheet is emailed to everyone after class.</p>
        </details>
        <details className="fq-item">
          <summary className="fq-q m-text-6">Do I need to bring anything?<span className="fq-sign" aria-hidden="true" /></summary>
          <p className="fq-a m-text">No. The kit is included and stays at the studio between classes, so you never carry ink on the bus.</p>
        </details>
        <details className="fq-item">
          <summary className="fq-q m-text-6">How big are the classes?<span className="fq-sign" aria-hidden="true" /></summary>
          <p className="fq-a m-text">Eight people to a table and two tables at most, so the tutor reaches everyone at least three times an evening.</p>
        </details>
        <details className="fq-item">
          <summary className="fq-q m-text-6">Can I give a course as a present?<span className="fq-sign" aria-hidden="true" /></summary>
          <p className="fq-a m-text">Yes. Gift places are valid for a year and can be moved to any course of the same fee, or topped up for a longer one.</p>
        </details>
      </div>
    </section>
  );
}
