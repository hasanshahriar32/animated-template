/** projects: black panel with one featured job (photo, text, four fact rows) and two smaller job cards (animation: scene:strike) */
export default function Projects() {
  return (
    <section id="projects" className="m-surface-3 is-dark" data-8b-section="projects" aria-labelledby="projects-title">
      <div className="pj-head">
        <h2 className="m-text-3" id="projects-title"><span className="is-muted">Recent jobs,</span> struck and signed off.</h2>
        <p className="m-text">The scaffold is the part nobody keeps. What stays is the building it let the trades reach — cleaned, re-roofed, rebuilt.</p>
      </div>
      <article className="pj-feature">
        <figure className="pj-frame">
          <img src="https://images.unsplash.com/photo-1767522248570-713dbe026b71?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGJyaWNrJTIwdGVycmFjZSUyMGhvdXNlcyUyMGZhY2FkZXxlbnwxfDF8fHwxNzkxNDY1NTM1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" width="1600" height="2400" alt="A street of tall Georgian brick townhouses with sash windows, their fronts clean after restoration" loading="lazy" />
          <div className="pj-wrap" aria-hidden="true">
            <i data-8b-copies="41" />
          </div>
        </figure>
        <div className="pj-info">
          <div>
            <h3 className="m-text-4">Georgian terrace, Leeds city centre</h3>
            <p className="m-text">A full-height independent scaffold across four listed townhouses for stone cleaning, sash repairs and repointing — tied through the window openings, without one new hole in the brickwork.</p>
          </div>
          <dl className="pj-facts" data-8b-items="" data-8b-motion="lift">
            <div>
              <dt className="m-text-6">Client</dt>
              <dd className="m-text-7">Kirkstall Restoration</dd>
            </div>
            <div>
              <dt className="m-text-6">Scaffold</dt>
              <dd className="m-text-7">Independent tube and fittings, five lifts</dd>
            </div>
            <div>
              <dt className="m-text-6">Protection</dt>
              <dd className="m-text-7">Pavement gantry, debris netting, sheeting</dd>
            </div>
            <div>
              <dt className="m-text-6">On hire</dt>
              <dd className="m-text-7">Fourteen weeks, two alterations</dd>
            </div>
          </dl>
        </div>
      </article>
      <ul className="pj-more" data-8b-items="">
        <li className="pj-card m-surface-4" data-8b-motion="rise">
          <figure>
            <img src="https://images.unsplash.com/photo-1789929921931-40979e840149?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cmVzdG9yZWQlMjBjaHVyY2glMjBmYWNhZGV8ZW58MXwwfHx8MTc5MTQ2NTUzOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=660&q=60" width="1600" height="1067" alt="A stone chapel with arched windows and a newly laid slate roof under a blue sky" loading="lazy" />
          </figure>
          <div>
            <h3 className="m-text-5">Chapel re-roof, Horsforth</h3>
            <p className="m-text-7">A birdcage scaffold inside the nave and a temporary roof over it, so the slaters could strip and relay in any weather.</p>
            <p className="pj-meta m-text-6">Temporary roof · 11 weeks</p>
          </div>
        </li>
        <li className="pj-card m-surface-4" data-8b-motion="rise">
          <figure>
            <img src="https://images.unsplash.com/photo-1761227390482-bccb032eeea6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTV8fHNjYWZmb2xkaW5nfGVufDF8MHx8fDE3OTE0NjU0MDF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=660&q=60" width="1600" height="1067" alt="A new apartment block with deep-set windows, its upper floors still wrapped in sheeted scaffold" loading="lazy" />
          </figure>
          <div>
            <h3 className="m-text-5">Apartments, Holbeck</h3>
            <p className="m-text-7">Twelve storeys of system scaffold with a hoist run and a loading bay on every third lift, altered floor by floor as the cladding went on.</p>
            <p className="pj-meta m-text-6">System scaffold · 31 weeks</p>
          </div>
        </li>
      </ul>
    </section>
  );
}
