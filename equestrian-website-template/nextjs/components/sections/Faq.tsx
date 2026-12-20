/** faq: six questions and answers as native details elements */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq__head">
        <h2 className="m-text-3" id="faq-title" data-8b-motion="rise">Before Your First Ride</h2>
        <p className="m-text-4 fq__lead" data-8b-motion="rise">What most people ask us on the phone, answered once here.</p>
      </div>
      <div className="fq__list" data-8b-items="">
        <details className="fq__item" data-8b-motion="rise">
          <summary className="fq__q">What should I wear?</summary>
          <p className="m-text fq__a">Long trousers without thick seams, boots with a small heel and no tread, and gloves in winter. We lend hats and body protectors, fitted at the yard before every lesson.</p>
        </details>
        <details className="fq__item" data-8b-motion="rise">
          <summary className="fq__q">Is there a weight limit?</summary>
          <p className="m-text fq__a">Our school horses carry riders up to 15 stone. Tell us your height and weight when you book and we will choose the horse with you in mind.</p>
        </details>
        <details className="fq__item" data-8b-motion="rise">
          <summary className="fq__q">Can a complete beginner ride on the beach?</summary>
          <p className="m-text fq__a">Not on the first day. Beginners walk the dune tracks from stage four; the strand ride waits until an instructor has seen a steady canter in the arena.</p>
        </details>
        <details className="fq__item" data-8b-motion="rise">
          <summary className="fq__q">How far ahead should I book?</summary>
          <p className="m-text fq__a">Two weeks for weekend lessons and a month for summer beach rides, which follow the tide table and fill quickly.</p>
        </details>
        <details className="fq__item" data-8b-motion="rise">
          <summary className="fq__q">What happens if the weather turns?</summary>
          <p className="m-text fq__a">Lessons move indoors. Beach and marsh rides are moved to another day at no charge if the wind is over thirty miles an hour.</p>
        </details>
        <details className="fq__item" data-8b-motion="rise">
          <summary className="fq__q">From what age do you teach children?</summary>
          <p className="m-text fq__a">From five, on the lunge with Bramble or Moss. Pony club mornings run every Saturday in term time for riders aged seven to fourteen.</p>
        </details>
      </div>
    </section>
  );
}
