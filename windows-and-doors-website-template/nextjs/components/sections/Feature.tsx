import type { CSSProperties } from 'react';

/** feature: a project of the month: a photo in a slot between the words Wide and open that grows to fill the screen, then a card rises onto it (animation: scene:feature) */
export default function Feature() {
  return (
    <section id="feature" data-8b-section="feature" aria-labelledby="feature-title">
      <div className="ft-stage">
        <figure className="ft-photo">
          <img src="https://images.unsplash.com/photo-1774437290632-f4e91d831537?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Z2FyZGVuJTIwcm9vbSUyMGdsYXNzJTIwZG9vcnN8ZW58MXwwfHx8MTc5MTQ2NjUzMnww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A white living room opening onto a planted courtyard through a corner of floor-to-ceiling sliding glass" width="6036" height="3772" loading="lazy" />
        </figure>
        <h2 className="m-text-2 ft-title" id="feature-title" style={{ '--len': "10" } as CSSProperties}><span className="ft-word">Wide</span> <span className="ft-slot" aria-hidden="true" /> <span className="ft-word">open</span></h2>
        <article className="m-surface ft-card">
          <p className="m-text-4">Project of the month</p>
          <h3 className="m-text-6">Courtyard room, Nether Edge</h3>
          <p className="m-text-7">Three slim sliding panels turn the corner of the room, 5.4 metres of glass with no post where the panes meet. On a warm day the room simply becomes the courtyard.</p>
          <ul className="ft-specs m-text-4" data-8b-items="">
            <li>Aluminium, anthracite</li>
            <li>Low-iron glass</li>
            <li>Two days on site</li>
          </ul>
          {" "}
          <a className="m-link" href="#contact">
            <span className="m-link__label">Start a project like this</span>
          </a>
        </article>
      </div>
    </section>
  );
}
