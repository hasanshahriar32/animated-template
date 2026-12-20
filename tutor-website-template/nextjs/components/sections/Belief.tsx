/** belief: dark photo card with a two-line statement and two paragraphs (animation: scene:belief) */
export default function Belief() {
  return (
    <section id="belief" data-8b-section="belief" aria-labelledby="belief-title">
      <div className="wrap">
        <div className="be-card">
          <figure className="be-window">
            <img src="https://images.unsplash.com/photo-1756032433560-56547efed550?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c3R1ZGVudCUyMGRlc2slMjB3aW5kb3clMjBldmVuaW5nfGVufDF8MHx8fDE3OTE0NzQyODl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1390&amp;q=60" alt="A student working alone at a desk, seen through a dark wooden doorway" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="be-text">
            <h2 className="be-title m-text-3" id="belief-title"><span className="be-line">Confidence is built,</span> <span className="be-line">not found.</span></h2>
            <div className="be-cols">
              <p className="m-text">A student who says “I’m just bad at maths” has usually had a hundred small moments of being lost in a room of thirty. We replace them with small moments of getting it, one week at a time.</p>
              <p className="m-text">That is why we keep the same tutor all year: trust is what lets a fifteen-year-old say “I don’t get it” out loud.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
