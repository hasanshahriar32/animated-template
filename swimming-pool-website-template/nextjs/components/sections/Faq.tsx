/** faq: "Good to know": six questions as native details elements beside a heading and the phone number */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-wrap u-wrap">
        <div className="fq-intro">
          <h2 className="m-text-3" id="faq-title" data-8b-motion="rise" data-8b-enter="90%">Good to know</h2>
          <p className="m-text-7" data-8b-motion="rise" data-8b-enter="90%">Anything else? Call the front desk on <a data-8b-placeholder="phone" className="m-link" href="tel:+441630000000">01632 000000</a> or ask at the kiosk hatch.</p>
        </div>
        <div className="fq-list m-surface" data-8b-items=":scope > details">
          <details>
            <summary className="m-text-8">Do I need to book?</summary>
            <p className="m-text">Booking guarantees your place, but a third of every session is kept for walk-ups. On grey days there is nearly always room.</p>
          </details>
          <details>
            <summary className="m-text-8">How warm is the water?</summary>
            <p className="m-text">From May to September the solar roof keeps it at about 24 degrees. In winter it follows the weather, usually between 4 and 12 degrees.</p>
          </details>
          <details>
            <summary className="m-text-8">Can children swim on their own?</summary>
            <p className="m-text">From age eight, if they can swim 25 metres. Younger children swim with an adult in the water, one adult for two children.</p>
          </details>
          <details>
            <summary className="m-text-8">Are there lockers and showers?</summary>
            <p className="m-text">Yes: lockers that take a pound coin and return it, warm showers, and a changing village with family cubicles.</p>
          </details>
          <details>
            <summary className="m-text-8">Is the lido accessible?</summary>
            <p className="m-text">There is step-free access from the gate to the deck, a pool hoist at the shallow end and an accessible changing room. Carers swim free.</p>
          </details>
          <details>
            <summary className="m-text-8">Can I bring my own food?</summary>
            <p className="m-text">Of course. Picnics are welcome on the lawn; we only ask that glass stays at home.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
