import type { CSSProperties } from 'react';

/** glazes: four glaze rows whose names are huge; the section's ground and text colour turn into each glaze as its row reaches the middle (animation: scene:glazes) */
export default function Glazes() {
  return (
    <section id="glazes" data-8b-section="glazes" aria-labelledby="glazes-title">
      <div className="gl-head cols">
        <h2 className="gl-title m-text-2" id="glazes-title">Four glazes, mixed in the back room</h2>
        <p className="gl-lead m-text">We weigh and sieve every bucket ourselves. Each glaze is food safe, tested in the dishwasher and fired on our own clay body.</p>
      </div>
      <ul className="gl-list" data-8b-items=":scope > .gl-row" data-8b-fixed="4">
        <li className="gl-row" style={{ '--gl-ground': "var(--color-5)", '--gl-ink': "var(--color-3)" } as CSSProperties}>
          <h3 className="gl-name m-text-2" style={{ '--len': "6" } as CSSProperties}>Cobalt</h3>
          <p className="gl-note m-text">A deep, glossy blue that breaks pale where it thins over the rims. The glaze most of our restaurant plates wear.</p>
          <p className="gl-spec m-text-4">Gloss · dinner plates, bowls</p>
          <figure className="gl-photo">
            <img src="https://images.unsplash.com/photo-1639146266039-6c8f7d738b51?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y29iYWx0JTIwYmx1ZSUyMGdsYXplJTIwYm93bHxlbnwxfDF8fHwxNzkxNDE0NDYzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=330&q=60" alt="A stack of bowls in shades of cobalt and pale blue" width="1600" height="1967" loading="lazy" />
          </figure>
        </li>
        <li className="gl-row" style={{ '--gl-ground': "var(--color-6)", '--gl-ink': "var(--color-3)" } as CSSProperties}>
          <h3 className="gl-name m-text-2" style={{ '--len': "8" } as CSSProperties}>Iron red</h3>
          <p className="gl-note m-text">Rust that turns orange on edges and almost black where it pools. Every piece comes out of the kiln a little different.</p>
          <p className="gl-spec m-text-4">Satin · vases, serving dishes</p>
          <figure className="gl-photo">
            <img src="https://images.unsplash.com/photo-1674390521253-79caf82d0ceb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cmVkJTIwY2VyYW1pYyUyMHZhc2V8ZW58MXwxfHx8MTc5MTQxNDQ3M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" alt="An orange-red glazed vase on a dark background" width="1600" height="2400" loading="lazy" />
          </figure>
        </li>
        <li className="gl-row" style={{ '--gl-ground': "var(--color-7)", '--gl-ink': "var(--color-2)" } as CSSProperties}>
          <h3 className="gl-name m-text-2" style={{ '--len': "7" } as CSSProperties}>Celadon</h3>
          <p className="gl-note m-text">A pale green-grey you can see the clay through, glassy and calm. Teacups, rice bowls and anything for a slow breakfast.</p>
          <p className="gl-spec m-text-4">Gloss · cups, small bowls</p>
          <figure className="gl-photo">
            <img src="https://images.unsplash.com/photo-1768677675311-ad831e8d4be0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Z3JlZW4lMjBjZXJhbWljJTIwYm93bHxlbnwxfDF8fHwxNzkxNDE0NDc0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" alt="A pale blue-green bowl holding dark tea" width="1600" height="2137" loading="lazy" />
          </figure>
        </li>
        <li className="gl-row" style={{ '--gl-ground': "var(--color-8)", '--gl-ink': "var(--color-3)" } as CSSProperties}>
          <h3 className="gl-name m-text-2" style={{ '--len': "7" } as CSSProperties}>Tenmoku</h3>
          <p className="gl-note m-text">Near-black brown with a bronze shine on the shoulders. Heavy, quiet and the best background for food we know.</p>
          <p className="gl-spec m-text-4">Gloss · sharing plates, jugs</p>
          <figure className="gl-photo">
            <img src="https://images.unsplash.com/photo-1706655855916-81abe7b19601?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8YnJvd24lMjBnbGF6ZWQlMjBjZXJhbWljfGVufDF8MXx8fDE3OTE0MTQ0NzV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" alt="Close view of a dark brown glazed vase" width="1600" height="2133" loading="lazy" />
          </figure>
        </li>
      </ul>
    </section>
  );
}
