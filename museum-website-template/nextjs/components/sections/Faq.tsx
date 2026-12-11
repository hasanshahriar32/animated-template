/** faq: six questions in native <details> */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="fq-grid">
        <div className="fq-head">
          <h2 className="m-text-4"><span className="m-stroke" aria-hidden="true" data-8b-motion="stroke" />Before you come</h2>
          <p className="m-text">Anything else, ask the front desk or write to us.</p>
        </div>
        <div className="fq-list" data-8b-items=":scope > details">
          <details>
            <summary className="m-text-4">
              <span>Is entry really free?</span>
              <span className="fq-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">Yes. The six halls are free for everyone, every day we are open. Booking a free ticket only helps us plan busy days; you can always walk in.</p>
          </details>
          <details>
            <summary className="m-text-4">
              <span>Can I bring a pushchair or a wheelchair?</span>
              <span className="fq-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">Every hall is step-free, with lifts to each floor. Pushchairs are welcome everywhere, and we lend wheelchairs and folding stools at the front desk.</p>
          </details>
          <details>
            <summary className="m-text-4">
              <span>Can I take photographs?</span>
              <span className="fq-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">Yes, without flash, in the halls and The Colour of Flight. Tripods are fine on quiet mornings.</p>
          </details>
          <details>
            <summary className="m-text-4">
              <span>Will you identify something I found?</span>
              <span className="fq-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">Bring it to the identification desk on the first Saturday of each month, 11:00 to 15:00. Bones, shells, fossils, insects and pressed plants all welcome.</p>
          </details>
          <details>
            <summary className="m-text-4">
              <span>Is there somewhere to eat?</span>
              <span className="fq-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">The café on the landing serves lunch until 15:00, and the picnic room on the lower ground floor is open to school groups and families.</p>
          </details>
          <details>
            <summary className="m-text-4">
              <span>How do I give a specimen to the museum?</span>
              <span className="fq-mark" aria-hidden="true" />
            </summary>
            <p className="m-text">Write to the collections team with a photograph and where it was found. We accept most donations that come with a record of their place and date.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
