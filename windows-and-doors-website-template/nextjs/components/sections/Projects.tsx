/** projects: six recent jobs as photo cards in two columns, the right column stepped down, each with place, year and a short spec (animation: scene:projects) */
export default function Projects() {
  return (
    <section id="projects" data-8b-section="projects" aria-labelledby="projects-title">
      <div className="pj-head">
        <h2 className="m-text-3" id="projects-title">Recent openings around Sheffield</h2>
        <p className="m-text">Six jobs from the last few months. Ask for the address of one near you: most owners are happy to show it off.</p>
      </div>
      <ul className="pj-grid" data-8b-items="">
        <li className="pj-card">
          <figure className="m-photo pj-photo" data-8b-motion="part">
            <img src="https://images.unsplash.com/photo-1725623851404-c93f7b2ad483?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Z2xhc3MlMjBleHRlbnNpb24lMjBraXRjaGVuJTIwZ2FyZGVufGVufDF8MHx8fDE3OTE0NjY0ODJ8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" alt="A kitchen sink under a frameless corner window full of tall grasses" width="5444" height="3649" loading="lazy" />
          </figure>
          <div className="pj-meta">
            <h3 className="m-text-6">Corner glazing, Crookes</h3>
            <p className="m-text-4 pj-year">2026</p>
            <p className="m-text-4">Aluminium · two days on site</p>
          </div>
        </li>
        <li className="pj-card">
          <figure className="m-photo pj-photo is-tall" data-8b-motion="part">
            <img src="https://images.unsplash.com/photo-1786711383681-c8df91d437e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YmF5JTIwd2luZG93JTIwdGVycmFjZSUyMGhvdXNlfGVufDF8MXx8fDE3OTE0NjY1MzR8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A terrace of painted houses with tall bay windows" width="4210" height="6000" loading="lazy" />
          </figure>
          <div className="pj-meta">
            <h3 className="m-text-6">Bay sashes, Broomhall</h3>
            <p className="m-text-4 pj-year">2026</p>
            <p className="m-text-4">Timber · eleven sashes in four days</p>
          </div>
        </li>
        <li className="pj-card">
          <figure className="m-photo pj-photo" data-8b-motion="part">
            <img src="https://images.unsplash.com/photo-1766603636700-e9d80473f40f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bW9kZXJuJTIwaG91c2UlMjBsYXJnZSUyMGdsYXNzJTIwd2luZG93cyUyMGV4dGVyaW9yfGVufDF8MHx8fDE3OTE0NjY0NDN8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=800&amp;q=60" alt="A modern timber and render house with full-height windows facing a lawn" width="6000" height="3375" loading="lazy" />
          </figure>
          <div className="pj-meta">
            <h3 className="m-text-6">Garden elevation, Dore</h3>
            <p className="m-text-4 pj-year">2025</p>
            <p className="m-text-4">Aluminium · nine openings, one week</p>
          </div>
        </li>
        <li className="pj-card">
          <figure className="m-photo pj-photo is-tall" data-8b-motion="part">
            <img src="https://images.unsplash.com/photo-1784232816059-133717d2ac28?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZnJvbnQlMjBkb29yJTIwY29sb3VyZnVsfGVufDF8MXx8fDE3OTE0NjY0NDl8MA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=600&amp;q=60" alt="A bright blue front door with a fanlight in an old brick and stone frontage" width="4000" height="6000" loading="lazy" />
          </figure>
          <div className="pj-meta">
            <h3 className="m-text-6">Front door, Walkley</h3>
            <p className="m-text-4 pj-year">2025</p>
            <p className="m-text-4">Steel · one day on site</p>
          </div>
        </li>
        <li className="pj-card">
          <figure className="m-photo pj-photo" data-8b-motion="part">
            <img src="https://images.unsplash.com/photo-1690576770610-1d8ddceffcce?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c2t5bGlnaHQlMjByb29mJTIwd2luZG93JTIwaW50ZXJpb3J8ZW58MXwwfHx8MTc5MTQ2NjQ4OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" alt="Light falling through an open roof window into a dark loft" width="6000" height="4000" loading="lazy" />
          </figure>
          <div className="pj-meta">
            <h3 className="m-text-6">Loft roof lights, Hillsborough</h3>
            <p className="m-text-4 pj-year">2025</p>
            <p className="m-text-4">Three roof lights · two days</p>
          </div>
        </li>
        <li className="pj-card">
          <figure className="m-photo pj-photo" data-8b-motion="part">
            <img src="https://images.unsplash.com/photo-1768609239291-6c43254b0d98?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8c2xpZGluZyUyMGdsYXNzJTIwZG9vciUyMGdhcmRlbnxlbnwxfDB8fHwxNzkxNDY2NDQ1fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=680&amp;q=60" alt="A child running across a timber floor towards a wide low window" width="6000" height="4000" loading="lazy" />
          </figure>
          <div className="pj-meta">
            <h3 className="m-text-6">Picture window, Nether Edge</h3>
            <p className="m-text-4 pj-year">2025</p>
            <p className="m-text-4">Fixed pane, 3.2 m · one day</p>
          </div>
        </li>
      </ul>
    </section>
  );
}
