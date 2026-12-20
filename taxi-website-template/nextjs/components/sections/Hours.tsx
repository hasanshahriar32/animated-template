/** hours: early and late flights: a tarmac photo with three timed promises */
export default function Hours() {
  return (
    <section id="hours" data-8b-section="hours">
      <figure className="hr-photo" data-8b-motion="stairReveal" data-8b-enter="82%">
        <img src="https://images.unsplash.com/photo-1594243359983-be45dda7ca94?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGVhcmx5JTIwbW9ybmluZyUyMGFpcnBvcnR8ZW58MXwwfHx8MTc5MTU3MTAxMXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=960&amp;q=60" width="1600" height="1200" alt="A jet on the apron at sunset, seen across the tarmac" loading="lazy" />
      </figure>
      <div className="hr-text">
        <h2 className="m-text-2" data-8b-motion="stepRise" data-8b-enter="90%">First Flight Out, Last Flight In</h2>
        <p className="m-text-3" data-8b-motion="stepRise" data-8b-enter="90%">The 6:00 to Sydney and the 23:40 from Singapore get the same car, the same kind of driver and the same fare as a Tuesday lunchtime.</p>
        <ul className="hr-list" data-8b-items="">
          <li data-8b-motion="stepRise" data-8b-enter="90%">
            <span className="m-text-4">Before 6 am</span>
            <p className="m-text">Pre-dawn pickups confirmed by text the night before, with the driver's name and plate.</p>
          </li>
          <li data-8b-motion="stepRise" data-8b-enter="90%">
            <span className="m-text-4">After 11 pm</span>
            <p className="m-text">Late landings tracked to the minute the plane reaches the gate, not the time it was due.</p>
          </li>
          <li data-8b-motion="stepRise" data-8b-enter="90%">
            <span className="m-text-4">Every day</span>
            <p className="m-text">Cars on the road through Christmas, New Year and every long weekend, at the same fares.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
