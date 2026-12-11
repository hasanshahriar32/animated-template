/** plans: split section: heading, paragraph and a photo on the left, three numbered steps and a button on the right */
export default function Plans() {
  return (
    <section id="plans" data-8b-section="plans" aria-labelledby="plans-title">
      <div className="pl-head">
        <div data-8b-motion="rise" data-8b-items=":scope > *">
          <h2 id="plans-title" className="m-text-2">A plan before a single hole is drilled</h2>
          <p className="m-text">Most rooms are lit by one light in the middle of the ceiling, because nobody planned otherwise. Our planners draw the light first and choose the lamps after.</p>
        </div>
        <figure className="pl-media">
          <img src="https://images.unsplash.com/photo-1628900941064-ba8df8b51e4a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8YXJjaGl0ZWN0JTIwZmxvb3IlMjBwbGFuJTIwZHJhd2luZyUyMGRlc2t8ZW58MXwwfHx8MTc5MTQwNzg3NHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=740&amp;q=60" width="4240" height="2384" alt="A lighting drawing of a room on a desk with a pen and material samples" loading="lazy" data-8b-motion="switchOn" />
        </figure>
      </div>
      <div className="pl-body">
        <ol className="pl-steps" data-8b-items=":scope > li" data-8b-fixed="3">
          <li className="pl-step" data-8b-motion="rule">
            <span className="pl-step__no m-text-2">1</span>
            {" "}
            <h3 className="m-text-4">Send us the room</h3>
            <p className="m-text">A floor plan or a sketch with measurements, two photos, and what you do in the room after dark.</p>
          </li>
          <li className="pl-step" data-8b-motion="rule">
            <span className="pl-step__no m-text-2">2</span>
            {" "}
            <h3 className="m-text-4">We draw the light</h3>
            <p className="m-text">Within a week you get a drawing marking every lamp, switch and socket, and a list that fits your budget.</p>
          </li>
          <li className="pl-step" data-8b-motion="rule">
            <span className="pl-step__no m-text-2">3</span>
            {" "}
            <h3 className="m-text-4">We hang it</h3>
            <p className="m-text">Order the list and our electrician fits it in a day, plug-in lamps placed and dimmers set.</p>
          </li>
        </ol>
        <div className="pl-cta">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Start a plan</span>
          </a>
          {" "}
          <p className="m-text-3">Free with orders over £600. Otherwise £90, which comes off the lamps you buy from the plan.</p>
        </div>
      </div>
    </section>
  );
}
