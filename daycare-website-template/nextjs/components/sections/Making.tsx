import type { CSSProperties } from 'react';

/** making: a slab with the making table text and six craft photos that roll out like dough (animation: scene:making) */
export default function Making() {
  return (
    <section id="making" data-8b-section="making" aria-labelledby="making-title">
      <div className="l-wrap mk-slab m-surface-4">
        <div className="mk-copy">
          <h2 id="making-title" className="m-text-3">The making table</h2>
          <p className="m-text-6">Dough, clay, paint and glue, every single day. We keep the mess at child height, the aprons by the door and the finished things on the shelf by the coats.</p>
          <ul aria-label="On the table this week" data-8b-items=":scope > li">
            <li className="m-badge">Salt dough</li>
            <li className="m-badge">Finger paint</li>
            <li className="m-badge">Clay coils</li>
          </ul>
        </div>
        <ul className="mk-table" data-8b-items=":scope > .mk-item">
          <li className="mk-item" style={{ '--making-li-mk-item-rotate-from': "-18deg" } as CSSProperties}>
            <figure className="m-frame">
              <img src="https://images.unsplash.com/photo-1666710988451-ba4450498967?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cHJlc2Nob29sJTIwY2hpbGRyZW4lMjBwYWludGluZ3xlbnwxfDF8fHwxNzkxNDU0MzcxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="Small hands covered in red and blue paint on a painted plate" width="1807" height="2768" loading="lazy" />
            </figure>
            <p className="m-badge-2">Finger paint</p>
          </li>
          <li className="mk-item" style={{ '--making-li-mk-item-rotate-from': "12deg" } as CSSProperties}>
            <figure className="m-frame">
              <img src="https://images.unsplash.com/photo-1629477482090-9ae97eecc277?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8a2lkcyUyMGhhbmRzJTIwcGxheSUyMGRvdWdofGVufDF8Mnx8fDE3OTE0NTQxNTJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="Coloured clay coils bent into arches standing on a table" width="3839" height="4092" loading="lazy" />
            </figure>
            <p className="m-badge-2">Clay arches</p>
          </li>
          <li className="mk-item" style={{ '--making-li-mk-item-rotate-from': "-7deg" } as CSSProperties}>
            <figure className="m-frame">
              <img src="https://images.unsplash.com/photo-1585106851177-35d96b9c8761?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2hpbGQlMjBwbGF5aW5nJTIwd2l0aCUyMHBsYXlkb3VnaHxlbnwxfDF8fHwxNzkxNDU0MTUwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=160&amp;q=60" alt="A child pressing a pink cutter into yellow dough" width="4000" height="6000" loading="lazy" />
            </figure>
            <p className="m-badge-2">Cutter shapes</p>
          </li>
          <li className="mk-item" style={{ '--making-li-mk-item-rotate-from': "16deg" } as CSSProperties}>
            <figure className="m-frame">
              <img src="https://images.unsplash.com/photo-1648810402687-1a6f60fa3bb9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2hpbGQlMjBwbGF5aW5nJTIwd2l0aCUyMHBsYXlkb3VnaHxlbnwxfDF8fHwxNzkxNDU0MTUwfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=180&amp;q=60" alt="Lumps of red, green and blue dough on a wooden table" width="4160" height="6240" loading="lazy" />
            </figure>
            <p className="m-badge-2">Dough lumps</p>
          </li>
          <li className="mk-item" style={{ '--making-li-mk-item-rotate-from': "-12deg" } as CSSProperties}>
            <figure className="m-frame">
              <img src="https://images.unsplash.com/photo-1554728432-3816d7bb55f2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dG9kZGxlciUyMG1vZGVsaW5nJTIwY2xheXxlbnwxfDB8fHwxNzkxNDU0MTUxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=290&amp;q=60" alt="A girl rolling blue modelling clay at a table" width="7952" height="5304" loading="lazy" />
            </figure>
            <p className="m-badge-2">Clay snakes</p>
          </li>
          <li className="mk-item" style={{ '--making-li-mk-item-rotate-from': "8deg" } as CSSProperties}>
            <figure className="m-frame">
              <img src="https://images.unsplash.com/photo-1784063452458-2e0f0f2ef1c8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cHJlc2Nob29sJTIwY2hpbGRyZW4lMjBwYWludGluZ3xlbnwxfDF8fHwxNzkxNDU0MzcxfDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=160&amp;q=60" alt="A child painting with watercolours on paper on the floor" width="4000" height="6000" loading="lazy" />
            </figure>
            <p className="m-badge-2">Watercolour</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
