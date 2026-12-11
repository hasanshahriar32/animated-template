/** trades: three trade panels that stack like blocks, each with a photo, a badge, a title, a paragraph, four jobs and a link (demo: repair and repointing, ashlar and steps, lettering and ornament) (animation: scene:trades) */
export default function Trades() {
  return (
    <section id="trades" className="l-panel" data-8b-section="trades" aria-labelledby="trades-title">
      <div className="tr-head l-wrap">
        <h2 className="m-text-2" id="trades-title" data-8b-motion="lines" data-8b-split="lines">Three trades at one banker</h2>
        <p className="m-text-5">Most jobs need all three: a wall repaired, a new step cut to match it, a name carved where it will still be read in a hundred years.</p>
      </div>
      <ol className="tr-list" data-8b-items=":scope > li" data-8b-fixed="3">
        <li className="tr-panel">
          <article className="tr-card">
            <figure className="tr-photo">
              <img src="https://images.unsplash.com/photo-1626471671222-9d89fe4c2668?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bWFzb25yeSUyMHJlc3RvcmF0aW9uJTIwc2NhZmZvbGRpbmd8ZW58MXwwfHx8MTc5MTQwODYyNHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=920&q=60" width="1600" height="1067" alt="Masons on a scaffold beside a carved stone facade under repair" loading="lazy" />
              {" "}
              <span className="m-badge">Restoration</span>
            </figure>
            <div className="tr-body">
              <div>
                <h3 className="tr-name m-text-2">Repair &amp; repointing</h3>
                <p className="m-text">We cut out decayed stone and piece in new to match the bed, the colour and the tooling of the old. Joints are raked out by hand and repointed in lime, never cement.</p>
              </div>
              <ul className="tr-jobs m-text-4" data-8b-items=":scope > li">
                <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>Indents and piecing-in</li>
                <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>Lime repointing and grouting</li>
                <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>Gentle cleaning by steam, never grit</li>
                <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>Drawings for listed building consent</li>
              </ul>
              {" "}
              <a className="m-link" href="#contact">
                <span className="m-link__label">Ask about a repair</span>
              </a>
            </div>
          </article>
        </li>
        <li className="tr-panel">
          <article className="tr-card">
            <figure className="tr-photo">
              <img src="https://images.unsplash.com/photo-1758414335865-17baa986b85b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c3RvbmUlMjBzdGVwcyUyMGdhcmRlbnxlbnwxfDF8fHwxNzkxNDA4NjY4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=760&q=60" width="1600" height="2400" alt="Stone garden steps rising between beds of lavender" loading="lazy" />
              {" "}
              <span className="m-badge">New work</span>
            </figure>
            <div className="tr-body">
              <div>
                <h3 className="tr-name m-text-2">Ashlar, steps &amp; dressings</h3>
                <p className="m-text">Sawn and hand-dressed stone for extensions, porches and gardens, cut from templates we take on site so every piece fits the opening it was made for.</p>
              </div>
              <ul className="tr-jobs m-text-4" data-8b-items=":scope > li">
                <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>Window and door surrounds</li>
                <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>Copings, sills and kerbs</li>
                <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>Garden steps, walls and paving</li>
                <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>Fireplaces and hearths</li>
              </ul>
              {" "}
              <a className="m-link" href="#contact">
                <span className="m-link__label">Send us your drawings</span>
              </a>
            </div>
          </article>
        </li>
        <li className="tr-panel">
          <article className="tr-card">
            <figure className="tr-photo">
              <img src="https://images.unsplash.com/photo-1703258574645-060c9a9cf918?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c3RvbmUlMjBjYXJ2aW5nJTIwY2hpc2VsfGVufDF8MXx8fDE3OTE0MDg2MDN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=760&q=60" width="1600" height="2400" alt="A carver working a pale stone block with mallet and chisel" loading="lazy" />
              {" "}
              <span className="m-badge">Carving</span>
            </figure>
            <div className="tr-body">
              <div>
                <h3 className="tr-name m-text-2">Lettering &amp; ornament</h3>
                <p className="m-text">Inscriptions, house names, memorials and date stones cut by hand in V-section, and carved ornament renewed where the weather has taken the old away.</p>
              </div>
              <ul className="tr-jobs m-text-4" data-8b-items=":scope > li">
                <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>Memorials and headstones</li>
                <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>House names and plaques</li>
                <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>Foundation and date stones</li>
                <li><svg className="m-mark" viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24H40" /></svg>Finials, corbels and crockets</li>
              </ul>
              {" "}
              <a className="m-link" href="#lettering">
                <span className="m-link__label">Commission an inscription</span>
              </a>
            </div>
          </article>
        </li>
      </ol>
    </section>
  );
}
