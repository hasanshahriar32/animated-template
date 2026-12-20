/** faq: six questions and answers in native details elements, in two columns on wide screens */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <h2 className="m-text-3" data-8b-motion="shade">Before the paint goes on</h2>
      <div className="fq-list" data-8b-items="">
        <details className="fq-item">
          <summary className="m-text-5">How far ahead should I book?</summary>
          <p className="m-text">Fascias and windows are usually booked four to six weeks ahead, wedding calligraphy two months before the invitations go out. Small jobs sometimes fit in sooner, so ask.</p>
        </details>
        <details className="fq-item">
          <summary className="m-text-5">Do you work outside Hastings?</summary>
          <p className="m-text">Across Sussex and Kent as a rule, further for larger jobs. Travel beyond twenty miles is added at cost.</p>
        </details>
        <details className="fq-item">
          <summary className="m-text-5">What does a painted fascia cost?</summary>
          <p className="m-text">Most land between £650 and £1,800, depending on length, height, gold and how much preparation the board needs. The price is fixed when you approve the sketch.</p>
        </details>
        <details className="fq-item">
          <summary className="m-text-5">How long does gold on glass last?</summary>
          <p className="m-text">Gilded from the inside and backed up properly, thirty years and more: the leaf sits behind the glass, away from the weather and the window cleaner.</p>
        </details>
        <details className="fq-item">
          <summary className="m-text-5">Can you match an old sign or a brand typeface?</summary>
          <p className="m-text">Yes. I draw from your typeface or from what is left of the old lettering and show you a full-size layout before any paint goes on.</p>
        </details>
        <details className="fq-item">
          <summary className="m-text-5">Do you letter things other than signs and paper?</summary>
          <p className="m-text">Mirrors, slate, chalkboards, fabric banners and the odd cake board. If it holds still, it can be lettered.</p>
        </details>
      </div>
    </section>
  );
}
