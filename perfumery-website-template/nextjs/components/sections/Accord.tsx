import type { CSSProperties } from 'react';

/** accord: one photo of resin on bark that splits down the middle and slides apart to frame a finished bottle (animation: scene:accord) */
export default function Accord() {
  return (
    <section id="accord" data-8b-section="accord" aria-labelledby="accord-title">
      <div className="ac-head">
        <h2 className="ac-title m-text-2" id="accord-title" data-8b-motion="rise" data-8b-split="lines"><span className="ac-title__a">The</span> Accord</h2>
        <p className="m-text-3" data-8b-motion="settle" data-8b-enter="90%">
          <span style={{ '--m-text-3-i': "0" } as CSSProperties}>Material</span>
          <span style={{ '--m-text-3-i': "1" } as CSSProperties}>and scent</span>
          <span style={{ '--m-text-3-i': "2" } as CSSProperties}>are one thing /</span>
        </p>
      </div>
      <div className="ac-frame">
        <div className="ac-gap">
          <img src="https://images.unsplash.com/photo-1709662074692-5a6e790cd311?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGVyZnVtZSUyMHRlc3RpbmclMjBzdHJpcHxlbnwxfDF8fHwxNzkxNDM5OTM1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=830&q=60" width="1600" height="2400" alt="A finished bottle of amber extrait on the bench" loading="lazy" />
        </div>
        <div className="ac-half ac-half--l">
          <img src="https://images.unsplash.com/photo-1651847296846-38bd1ee301ef?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cmVzaW4lMjB0ZWFycyUyMHRyZWUlMjBiYXJrfGVufDF8MHx8fDE3OTE0NDAwNTR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1290&q=60" width="1600" height="1067" alt="A bead of amber resin swelling from a cut in pine bark" loading="lazy" />
        </div>
        <div className="ac-half ac-half--r">
          <img src="https://images.unsplash.com/photo-1651847296846-38bd1ee301ef?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8cmVzaW4lMjB0ZWFycyUyMHRyZWUlMjBiYXJrfGVufDF8MHx8fDE3OTE0NDAwNTR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1290&q=60" width="1600" height="1067" alt="" loading="lazy" />
        </div>
      </div>
      <div className="ac-text">
        <p className="m-text-6">A perfume is not a picture of a place. It is a little of the place itself: resin bled from bark, petals pressed before noon, a root left to dry for three summers.</p>
        <p className="m-text-6">Once it leaves the bench, a scent carries its origin without describing it. That is why we never print the story on the label, and why you meet it on a strip first.</p>
      </div>
    </section>
  );
}
