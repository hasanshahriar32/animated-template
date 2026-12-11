import type { CSSProperties } from 'react';

/** learn: four session cards arriving scattered and tilted, then lining up (animation: scene:learn) */
export default function Learn() {
  return (
    <section id="learn" data-8b-section="learn">
      <div className="ln-head">
        <h2 className="m-text-3" style={{ '--len': "5" } as CSSProperties}>Learn<span className="m-stroke" aria-hidden="true" /></h2>
        <p className="m-text-5">Sessions for every age, all built around real specimens you are allowed to hold.</p>
      </div>
      <div className="ln-tray" data-8b-items=":scope > .ln-card">
        <article className="ln-card" style={{ '--learn-article-ln-card-translate-from': "-6vw", '--learn-article-ln-card-translate-from-2': "14vh", '--learn-article-ln-card-rotate-from': "-9deg", '--learn-article-ln-card-translate-from-m': "-2.7vw", '--learn-article-ln-card-translate-from-2-m': "6.3vh", '--learn-article-ln-card-rotate-from-m': "-4.05deg" } as CSSProperties}>
          <figure>
            <img src="https://images.unsplash.com/photo-1621293051751-6514b7f9515d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fGNoaWxkJTIwbWFnbmlmeWluZyUyMGdsYXNzfGVufDF8MHx8fDE3OTE0NTU2MTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" alt="A small girl in a knitted jumper looking through toy binoculars" width="1600" height="1084" loading="lazy" />
          </figure>
          <div className="ln-body">
            <h3 className="m-text-4">Tiny Naturalists</h3>
            <p className="m-text-2">Ages 2 to 5 · Tuesdays, 10:00</p>
            <p className="m-text">Songs, feathers to stroke and a touch table of shells. Forty minutes; grown-ups stay.</p>
            <a className="m-link" href="#contact">
              <span className="m-link__label">Book a place</span>
            </a>
          </div>
        </article>
        <article className="ln-card" style={{ '--learn-article-ln-card-translate-from': "5vw", '--learn-article-ln-card-translate-from-2': "-4vh", '--learn-article-ln-card-rotate-from': "7deg", '--learn-article-ln-card-translate-from-m': "2.25vw", '--learn-article-ln-card-translate-from-2-m': "-1.8vh", '--learn-article-ln-card-rotate-from-m': "3.15deg" } as CSSProperties}>
          <figure>
            <img src="https://images.unsplash.com/photo-1604615007504-0e9ee3895ade?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGNoaWxkJTIwbWFnbmlmeWluZyUyMGdsYXNzfGVufDF8MHx8fDE3OTE0NTU2MTN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=690&amp;q=60" alt="A magnifying glass beside a row of dried leaves, seed pods and bark" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="ln-body">
            <h3 className="m-text-4">Specimen Detectives</h3>
            <p className="m-text-2">Ages 6 to 11 · Saturdays, 11:00</p>
            <p className="m-text">A drawer, a hand lens and a mystery label to solve with a curator.</p>
            <a className="m-link" href="#contact">
              <span className="m-link__label">Book a place</span>
            </a>
          </div>
        </article>
        <article className="ln-card" style={{ '--learn-article-ln-card-translate-from': "-3vw", '--learn-article-ln-card-translate-from-2': "20vh", '--learn-article-ln-card-rotate-from': "-4deg", '--learn-article-ln-card-translate-from-m': "-1.35vw", '--learn-article-ln-card-translate-from-2-m': "9vh", '--learn-article-ln-card-rotate-from-m': "-1.8deg" } as CSSProperties}>
          <figure>
            <img src="https://images.unsplash.com/photo-1638570839101-795510e93242?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2hpbGQlMjBtYWduaWZ5aW5nJTIwZ2xhc3N8ZW58MXwwfHx8MTc5MTQ1NTYxM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=670&amp;q=60" alt="A young woman looking closely through a magnifying glass" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="ln-body">
            <h3 className="m-text-4">Young Curators</h3>
            <p className="m-text-2">Ages 12 to 16 · Wednesdays, 16:30</p>
            <p className="m-text">A term behind the scenes: catalogue a real drawer and write the labels for a case.</p>
            <a className="m-link" href="#contact">
              <span className="m-link__label">Apply for a term</span>
            </a>
          </div>
        </article>
        <article className="ln-card" style={{ '--learn-article-ln-card-translate-from': "7vw", '--learn-article-ln-card-translate-from-2': "8vh", '--learn-article-ln-card-rotate-from': "11deg", '--learn-article-ln-card-translate-from-m': "3.15vw", '--learn-article-ln-card-translate-from-2-m': "3.6vh", '--learn-article-ln-card-rotate-from-m': "4.95deg" } as CSSProperties}>
          <figure>
            <img src="https://images.unsplash.com/photo-1711934049444-36f551156cd1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2hpbGQlMjBtYWduaWZ5aW5nJTIwZ2xhc3N8ZW58MXwwfHx8MTc5MTQ1NTYxM3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=710&amp;q=60" alt="A boy in a striped shirt looking through binoculars outdoors" width="1600" height="1067" loading="lazy" />
          </figure>
          <div className="ln-body">
            <h3 className="m-text-4">School visits</h3>
            <p className="m-text-2">Every key stage · free</p>
            <p className="m-text">Taught sessions in the halls, with a handling box sent to your classroom first.</p>
            <a className="m-link" href="#contact">
              <span className="m-link__label">Plan a class visit</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
