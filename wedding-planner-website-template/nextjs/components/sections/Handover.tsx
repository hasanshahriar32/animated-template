/** handover: a heap of ten task labels carried into an ordered list, beside what stays with the couple (animation: scene:handover) */
export default function Handover() {
  return (
    <section id="handover" className="handover" data-8b-section="handover">
      <div className="handover__stage l-grid">
        <div className="handover__intro">
          <h2 className="m-text-4">Hand it over</h2>
          <p className="m-text">Planning a wedding is a second job with a deadline. Give us the second job, keep the parts that are yours, and watch the heap become a list.</p>
        </div>
        <div className="handover__keep">
          <h3 className="m-text-5">Stays with you</h3>
          <ul className="m-text-6">
            <li>Saying yes</li>
            <li>Choosing the songs</li>
            <li>Inviting the people you love</li>
            <li>Turning up</li>
          </ul>
        </div>
        <div className="handover__ours">
          <h3 className="m-text-5">Comes to us</h3>
          <ol className="handover__list" data-8b-items=":scope > .handover__item">
            <li className="handover__item m-text-5">Venue visits and the shortlist</li>
            <li className="handover__item m-text-5">Supplier contracts and deposits</li>
            <li className="handover__item m-text-5">The budget, kept monthly</li>
            <li className="handover__item m-text-5">Flowers with our growers</li>
            <li className="handover__item m-text-5">Chairs, linen and glassware</li>
            <li className="handover__item m-text-5">Timings with your photographer</li>
            <li className="handover__item m-text-5">The seating plan, version nine</li>
            <li className="handover__item m-text-5">A rain plan that is not a marquee</li>
            <li className="handover__item m-text-5">The run sheet, minute by minute</li>
            <li className="handover__item m-text-5">Pack-down after the last song</li>
          </ol>
        </div>
      </div>
    </section>
  );
}
