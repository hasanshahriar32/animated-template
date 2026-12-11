import type { CSSProperties } from 'react';

/** stands: dark band with a night photo and a line of letters A to E over it, then five stand rows */
export default function Stands() {
  return (
    <section id="stands" data-8b-section="stands" className="on-dark">
      <header className="l-head l-wrap">
        <span className="m-rule" data-8b-motion="rule" data-8b-enter="90%" />
        {" "}
        <div className="l-head__row">
          <h2 className="m-text-3 l-head__title"><span className="m-mark-2" aria-hidden="true" data-8b-motion="roll" data-8b-enter="90%"><span className="m-mark__plus" /></span>Five stands, one line</h2>
          <p className="m-text-4 l-head__note" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">Collect at one stand and leave the bike at any other. Every stand swaps batteries and keeps helmets in three sizes.</p>
        </div>
      </header>
      <figure className="stands__strip">
        <img src="https://images.unsplash.com/photo-1595510305533-184dbe886f11?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8YmlrZSUyMHJhY2slMjBzdHJlZXR8ZW58MXwwfHx8MTc5MTU2NzYwNXww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1280&amp;q=60" width="1600" height="1067" alt="Bicycle racks under a lit timber canopy at night" loading="lazy" />
        {" "}
        <span className="stands__tint" aria-hidden="true" />
        {" "}
        <div className="stands__line l-wrap" aria-hidden="true">
          <span className="stands__dash" />
          <span className="m-text-3">A</span>
          <span className="m-text-3">B</span>
          <span className="m-text-3">C</span>
          <span className="m-text-3">D</span>
          <span className="m-text-3">E</span>
          <span className="stands__dot" />
        </div>
      </figure>
      <ol className="stands__list l-wrap" data-8b-items=":scope > li">
        <li className="stands__row" data-8b-motion="rise" style={{ '--rise-delay': "0s" } as CSSProperties} data-8b-enter="90%">
          <span className="m-text-6 stands__code">A</span>
          <h3 className="m-text-6">Station Arches</h3>
          <p className="m-text">1 Example Street, S1 0ZZ. Opposite the station's front steps; our office and workshop.</p>
          <p className="m-text-4 stands__meta">Every day 8:00–20:00 · all four bikes</p>
        </li>
        <li className="stands__row" data-8b-motion="rise" style={{ '--rise-delay': "0.08s" } as CSSProperties} data-8b-enter="90%">
          <span className="m-text-6 stands__code">B</span>
          <h3 className="m-text-6">Kelham Island</h3>
          <p className="m-text">Alma Street, by the weir footbridge. The start of the Five Weirs ride.</p>
          <p className="m-text-4 stands__meta">Every day 8:00–20:00 · Town, Pocket, Hauler</p>
        </li>
        <li className="stands__row" data-8b-motion="rise" style={{ '--rise-delay': "0.16s" } as CSSProperties} data-8b-enter="90%">
          <span className="m-text-6 stands__code">C</span>
          <h3 className="m-text-6">Division Street</h3>
          <p className="m-text">In the yard behind the old fire station, a minute from West Street tram stop.</p>
          <p className="m-text-4 stands__meta">Every day 9:00–19:00 · Town, Pocket</p>
        </li>
        <li className="stands__row" data-8b-motion="rise" style={{ '--rise-delay': "0.24s" } as CSSProperties} data-8b-enter="90%">
          <span className="m-text-6 stands__code">D</span>
          <h3 className="m-text-6">Endcliffe Park</h3>
          <p className="m-text">At the park gates on Rustlings Road, where the Porter valley climb begins.</p>
          <p className="m-text-4 stands__meta">Every day 8:00–19:00 · Town, Climber, Hauler</p>
        </li>
        <li className="stands__row" data-8b-motion="rise" style={{ '--rise-delay': "0.32s" } as CSSProperties} data-8b-enter="90%">
          <span className="m-text-6 stands__code">E</span>
          <h3 className="m-text-6">Hillsborough</h3>
          <p className="m-text">Beside the Middlewood Road tram stop, the nearest stand to the reservoirs.</p>
          <p className="m-text-4 stands__meta">Every day 9:00–18:00 · Town, Climber</p>
        </li>
      </ol>
    </section>
  );
}
