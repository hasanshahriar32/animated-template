/** faq: five questions and answers in native details elements under a heading */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="fq-grid grid12 wrap">
        <h2 className="fq-label m-text-2">Before you come</h2>
        <p className="fq-lead m-text-3" data-8b-motion="rise" data-8b-split="lines">The questions the pro shop answers most.</p>
        <div className="fq-list" data-8b-items="" data-8b-motion="rule">
          <details>
            <summary className="m-text-5">Is there a dress code?</summary>
            <p className="m-text">Smart golf clothes on the course and in the clubhouse: a collared or crew-neck golf shirt, tailored shorts are fine. No denim on the course, and soft spikes only.</p>
          </details>
          <details>
            <summary className="m-text-5">Do I need a handicap?</summary>
            <p className="m-text">Visitors need an official handicap index of 36 or under. Beginners are very welcome on the practice ground and in the beginners' course.</p>
          </details>
          <details>
            <summary className="m-text-5">Can I hire clubs or a buggy?</summary>
            <p className="m-text">Club sets are £30 a round from the pro shop. We have four buggies at £35 a round; book one with your tee time, as the dunes holes need a careful driver.</p>
          </details>
          <details>
            <summary className="m-text-5">Are dogs allowed?</summary>
            <p className="m-text">Dogs on a lead are welcome on the course on weekdays, outside the nesting areas in spring. Only assistance dogs in the clubhouse.</p>
          </details>
          <details>
            <summary className="m-text-5">What if the weather is bad?</summary>
            <p className="m-text">A links drains fast, so we rarely close. If frost or a gale shuts the course, we refund your green fee or move your booking.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
