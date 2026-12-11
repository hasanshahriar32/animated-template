/** opening: dark first screen: a three-line h1 stepping in like stairs, a lead, four facts, a booking button and a street photo (animation: scene:start) */
export default function Start() {
  return (
    <section id="start" data-8b-section="opening">
      <div className="start__two on-dark">
        <h1 className="m-text-3 start__stairs">
          <span className="start__line">Sheffield climbs</span>
          <span className="start__line">seven hills.</span>
          <span className="start__line">You just pedal.</span>
        </h1>
        <p className="m-text-5 start__lead">Every Kickstand bike adds up to 250 watts the moment your foot turns the crank. Walkley, Crookes, the long drag up Ecclesall Road: they all ride like the riverside.</p>
        <ul className="start__facts m-text-4">
          <li>Assist to 15.5 mph, then it is all you</li>
          <li>About 80 km on one battery</li>
          <li>Batteries swapped free at any stand</li>
          <li>Helmet, lock and lights in every hire</li>
        </ul>
        <div className="start__actions">
          <a className="m-btn-2" href="#contact">
            <span className="m-btn__label">Book a bike</span>
          </a>
          {" "}
          <a className="m-link" href="#fleet">See the four bikes</a>
        </div>
        <figure className="start__street">
          <img fetchPriority="high" src="https://images.unsplash.com/photo-1576154048140-9d508976d5b2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHN0ZWVwJTIwdGVycmFjZWQlMjBzdHJlZXR8ZW58MXwwfHx8MTc5MTU2NzYwMHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1060&amp;q=60" width="1600" height="1071" alt="A steep cobbled back street climbing between terraced houses" />
          {" "}
          <figcaption className="m-text-4">A one-in-six back street, ridden seated</figcaption>
        </figure>
      </div>
    </section>
  );
}
