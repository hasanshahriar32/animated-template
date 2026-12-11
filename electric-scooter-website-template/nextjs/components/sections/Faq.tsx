/** faq: six questions and answers in native <details> elements with a phone link */
export default function Faq() {
  return (
    <section id="faq" className="wrap sec" data-8b-section="faq" aria-labelledby="fq-title">
      <div className="fq-head">
        <h2 className="m-text-3" id="fq-title" data-8b-motion="lines" data-8b-split="lines">Before you ride</h2>
        <p className="m-text">Still wondering? Call the showroom on <a data-8b-placeholder="phone" className="m-link" href="tel:+442000000000">020 0000 0000</a>.</p>
      </div>
      <div className="fq-list" data-8b-items=":scope > details">
        <details>
          <summary className="m-text-5">Do I need a licence?</summary>
          <p className="m-text">A Hush is a moped: it tops out at 45 km/h. With a car licence issued before 2001 you can ride straight away; otherwise a one-day CBT is enough.</p>
        </details>
        <details>
          <summary className="m-text-5">How far does one battery go?</summary>
          <p className="m-text">About 80 km of town riding on the H1 and H2, and 160 km on the H3 with both bays filled. Cold mornings take a little off.</p>
        </details>
        <details>
          <summary className="m-text-5">Where do I charge it?</summary>
          <p className="m-text">From any ordinary three-pin socket. The battery lifts out by its handle, so it can charge at your desk or by the sofa.</p>
        </details>
        <details>
          <summary className="m-text-5">What does servicing cost?</summary>
          <p className="m-text">The first service is free. After that a visit to your door is £59, or included in the monthly plan.</p>
        </details>
        <details>
          <summary className="m-text-5">Can I try one first?</summary>
          <p className="m-text">Yes, free, for an hour: from the Hackney showroom, or delivered to your street anywhere inside zone 2.</p>
        </details>
        <details>
          <summary className="m-text-5">What if it's stolen?</summary>
          <p className="m-text">Every Hush has a tracker and an immobiliser that locks the hub motor. Monthly plans include theft cover.</p>
        </details>
      </div>
    </section>
  );
}
