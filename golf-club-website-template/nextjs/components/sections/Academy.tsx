/** academy: the head professional's lead line and bio, four lesson types with prices, a photo and a Book a lesson button */
export default function Academy() {
  return (
    <section id="academy" data-8b-section="academy">
      <div className="ac-grid grid12 wrap">
        <figure className="ac-photo" data-8b-motion="unroll">
          <img src="https://images.unsplash.com/photo-1623113807896-3b3a7fc2aec0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z29sZiUyMGxlc3NvbiUyMGNvYWNofGVufDF8MHx8fDE3OTE1NzExNzV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=950&q=60" width="1600" height="1200" alt="A coach with a golf bag watches a player finish his swing on a clifftop course above the sea" loading="lazy" />
        </figure>
        <div className="ac-text">
          <h2 className="ac-label m-text-2">Academy</h2>
          <p className="ac-lead m-text-3" data-8b-motion="rise" data-8b-split="lines">Iona Carrick has taught at Sandlow for eleven years. Every lesson starts by reading the wind.</p>
          <p className="ac-bio m-text">Our head professional teaches on a 300-yard practice ground and a short-game area with two greens and a bunker built from the course's own sand. Lessons are filmed, and you take the video home.</p>
          <ul className="ac-lessons" data-8b-items="" data-8b-motion="rule">
            <li>
              <h3 className="m-text-5">Single lesson</h3>
              <p className="m-text-2">45 minutes on the practice ground</p>
              <p className="ac-price m-text-5">£48</p>
            </li>
            <li>
              <h3 className="m-text-5">Playing lesson</h3>
              <p className="m-text-2">Nine holes with Iona, strategy and shot choice</p>
              <p className="ac-price m-text-5">£110</p>
            </li>
            <li>
              <h3 className="m-text-5">Beginners' course</h3>
              <p className="m-text-2">Five evenings, clubs provided</p>
              <p className="ac-price m-text-5">£150</p>
            </li>
            <li>
              <h3 className="m-text-5">Junior Saturdays</h3>
              <p className="m-text-2">Ages 8 to 16, every Saturday morning in term</p>
              <p className="ac-price m-text-5">£6</p>
            </li>
          </ul>
          <p>
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a lesson</span>
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
