/** blind-set: the sample set: six numbered vials seen through six round openings that widen into the whole photo (animation: scene:blind-set) */
export default function BlindSet() {
  return (
    <section id="blind-set" data-8b-section="blind-set" aria-labelledby="blind-title">
      <div className="bs-copy">
        <h2 className="bs-title m-text-2" id="blind-title" data-8b-motion="rise" data-8b-split="lines">The Blind Set</h2>
        <p className="m-text-5">Six vials of 2 ml, numbered and sealed.</p>
        <p className="bs-text m-text">A card inside names them only when you tear it. Smell for a week, keep notes, then open the card, or never open it at all.</p>
        <p className="bs-price">
          <span className="m-text-6">£38</span>
          <span className="m-text-4">credited against your first full bottle</span>
        </p>
        {" "}
        <a data-8b-placeholder="email" className="m-btn" href="mailto:bench@resincabinet.example?subject=The%20Blind%20Set">
          <span className="m-btn__label">Order the Blind Set</span>
          <span className="m-btn__dot" aria-hidden="true" />
        </a>
      </div>
      <div className="bs-visual">
        <div className="bs-photo">
          <img src="https://images.unsplash.com/photo-1559964396-7e83e6308bab?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c21hbGwlMjBnbGFzcyUyMHZpYWxzJTIwc2V0fGVufDF8MHx8fDE3OTE0NDAwMzR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=950&q=60" width="1600" height="1200" alt="Rows of small capped glass vials on a pale table" loading="lazy" />
        </div>
        <ol className="bs-slots" data-8b-items=":scope > li" data-8b-fixed="6" aria-label="The six vials">
          <li>
            <span className="m-text-6">1</span>
            <span className="m-text-4">Resin</span>
          </li>
          <li>
            <span className="m-text-6">2</span>
            <span className="m-text-4">Smoke</span>
          </li>
          <li>
            <span className="m-text-6">3</span>
            <span className="m-text-4">Green</span>
          </li>
          <li>
            <span className="m-text-6">4</span>
            <span className="m-text-4">Skin</span>
          </li>
          <li>
            <span className="m-text-6">5</span>
            <span className="m-text-4">Salt</span>
          </li>
          <li>
            <span className="m-text-6">6</span>
            <span className="m-text-4">Wood</span>
          </li>
        </ol>
      </div>
    </section>
  );
}
