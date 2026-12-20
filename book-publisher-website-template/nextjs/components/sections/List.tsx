import type { CSSProperties } from 'react';

/** spring-list: four books, each in a band with a photo shown through a fixed window and a giant title (demo: four titles from March to June) (animation: scene:window) */
export default function List() {
  return (
    <section id="list" data-8b-section="spring-list" aria-labelledby="list-title">
      <div className="list__head">
        <h2 className="m-text-2" id="list-title" data-8b-motion="rise" data-8b-split="lines">The spring list</h2>
        <p>Four new books between March and June. Pre-order from us and your copy is posted a week before the shops get theirs.</p>
      </div>
      <div className="list__books" data-8b-items="">
        <article className="book">
          <div className="book__window">
            <img className="book__photo" src="https://images.unsplash.com/photo-1590913228794-16272b22e364?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c2FsdCUyMG1hcnNoJTIwd2ludGVyfGVufDF8MXx8fDE3OTE0NzE0NjJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=390&q=60" width="3456" height="5184" alt="Shallow salt pans stretching to a low horizon under a pale sky" />
          </div>
          <h3 className="book__title m-text-7" style={{ '--len': "13" } as CSSProperties}>The Salt Year</h3>
          <div className="book__meta">
            <p className="m-text-6">Ines Aaltonen</p>
            <p className="m-text-5">A novel, translated from the Finnish by Mark Reddy. 312 pages, £14.99, out 12 March.</p>
            {" "}
            <a className="m-link" href="#contact">Pre-order</a>
          </div>
        </article>
        <article className="book">
          <div className="book__window">
            <img className="book__photo" src="https://images.unsplash.com/photo-1788982036924-9c115b4c601a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8bGl0JTIwd2luZG93JTIwYXQlMjBuaWdodHxlbnwxfDF8fHwxNzkxNDcxNDYzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=390&q=60" width="3064" height="5456" alt="One warmly lit window in a dark block of flats at night" />
          </div>
          <h3 className="book__title m-text-7" style={{ '--len': "11" } as CSSProperties}>Small Hours</h3>
          <div className="book__meta">
            <p className="m-text-6">Dele Okafor</p>
            <p className="m-text-5">Essays on night shifts, insomnia and the people awake while everyone else sleeps. 208 pages, £12.99, out 9 April.</p>
            {" "}
            <a className="m-link" href="#contact">Pre-order</a>
          </div>
        </article>
        <article className="book">
          <div className="book__window">
            <img className="book__photo" src="https://images.unsplash.com/photo-1778251071942-b53666ae2539?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8eWVsbG93JTIwZmllbGQlMjBmcm9tJTIwdHJhaW58ZW58MXwxfHx8MTc5MTQ3MTQ2NXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=390&q=60" width="3000" height="4000" alt="A passenger looking out of a train window at a yellow field" />
          </div>
          <h3 className="book__title m-text-7" style={{ '--len': "24" } as CSSProperties}>A Field Guide to Leaving</h3>
          <div className="book__meta">
            <p className="m-text-6">Harriet Moss</p>
            <p className="m-text-5">A debut novel about a woman who sells the family farm and takes the slow train north. 276 pages, £14.99, out 7 May.</p>
            {" "}
            <a className="m-link" href="#contact">Pre-order</a>
          </div>
        </article>
        <article className="book">
          <div className="book__window">
            <img className="book__photo" src="https://images.unsplash.com/photo-1782837164094-017b5bb7a52c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8a2l0Y2hlbiUyMHRhYmxlJTIwbmlnaHQlMjBsYW1wfGVufDF8MXx8fDE3OTE0NzE0Njd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=390&q=60" width="4000" height="6000" alt="A round paper lantern glowing above a table in a dark room" />
          </div>
          <h3 className="book__title m-text-7" style={{ '--len': "11" } as CSSProperties}>Paper Moons</h3>
          <div className="book__meta">
            <p className="m-text-6">Lucía Ferrer</p>
            <p className="m-text-5">Poems in a bilingual edition, translated from the Spanish by Tom Ellery. 96 pages, £10.99, out 4 June.</p>
            {" "}
            <a className="m-link" href="#contact">Pre-order</a>
          </div>
        </article>
      </div>
    </section>
  );
}
