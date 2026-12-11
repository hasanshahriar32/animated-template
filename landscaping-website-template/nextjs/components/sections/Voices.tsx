import type { CSSProperties } from 'react';

/** voices: three client quotes on panels with a small photo, dealt out from one pile (animation: scene:voices) */
export default function Voices() {
  return (
    <section id="voices" data-8b-section="voices" aria-labelledby="voices-title">
      <div className="l-head">
        <h2 className="m-text-3" id="voices-title" data-8b-motion="rise" data-8b-split="lines">What it is like to have us around</h2>
        <p className="m-text-5">From people whose gardens we made, and still look after.</p>
      </div>
      <ul className="vc__list" data-8b-items=":scope > .vc__card" data-8b-fixed="3">
        <li className="vc__card" style={{ '--voices-li-vc-card-rotate-from': "-7deg" } as CSSProperties}>
          <figure className="vc__panel vc__panel--1 m-plot">
            <blockquote>
              <p className="m-text-5">“They talked us out of a lawn we did not need and into a meadow we now cannot stop walking through.”</p>
            </blockquote>
            <figcaption className="vc__who">
              <span className="m-text-6">Priya and Tom Hale</span>
              <span className="m-text-4 vc__place">Kingston near Lewes</span>
            </figcaption>
          </figure>
          <div className="vc__thumb">
            <img src="https://images.unsplash.com/photo-1654073324856-3bd171d1f5fe?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Z2FyZGVuJTIwYmVuY2glMjBwbGFudGluZ3xlbnwxfDB8fHwxNzkxNDEwNjk0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=270&q=60" alt="A white bench under a rose arch in a summer garden" width="4000" height="3000" loading="lazy" />
          </div>
        </li>
        <li className="vc__card" style={{ '--voices-li-vc-card-rotate-from': "4deg" } as CSSProperties}>
          <figure className="vc__panel vc__panel--2 m-plot">
            <blockquote>
              <p className="m-text-5">“Four years on, the same two gardeners still come every month. The garden is better each spring than the last.”</p>
            </blockquote>
            <figcaption className="vc__who">
              <span className="m-text-6">Margaret Ellison</span>
              <span className="m-text-4 vc__place">Ditchling</span>
            </figcaption>
          </figure>
          <div className="vc__thumb">
            <img src="https://images.unsplash.com/photo-1723049492083-de2b02c48e81?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y290dGFnZSUyMGdhcmRlbiUyMGZsb3dlcnN8ZW58MXwwfHx8MTc5MTQxMDY3NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=270&q=60" alt="A cottage garden path between full borders of pale flowers" width="5979" height="4271" loading="lazy" />
          </div>
        </li>
        <li className="vc__card" style={{ '--voices-li-vc-card-rotate-from': "9deg" } as CSSProperties}>
          <figure className="vc__panel vc__panel--3 m-plot">
            <blockquote>
              <p className="m-text-5">“We expected a building site for three months. They were gone in seven weeks and left the hedge full of nests.”</p>
            </blockquote>
            <figcaption className="vc__who">
              <span className="m-text-6">Owen Ward</span>
              <span className="m-text-4 vc__place">Seaford</span>
            </figcaption>
          </figure>
          <div className="vc__thumb">
            <img src="https://images.unsplash.com/photo-1615478494918-1a49c8ecd568?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y291cnR5YXJkJTIwZ2FyZGVufGVufDF8MHx8fDE3OTE0MTA2Nzl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=280&q=60" alt="A narrow back garden with a stone path, low hedges and a blue shed" width="3872" height="2592" loading="lazy" />
          </div>
        </li>
      </ul>
    </section>
  );
}
