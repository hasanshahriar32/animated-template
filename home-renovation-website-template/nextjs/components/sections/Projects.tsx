/** projects: five finished rooms on a horizontal track that turn from blue duotone to full colour, with place, type and duration (demo: Chorlton, Didsbury, Levenshulme, Whalley Range, Burnage) (animation: scene:projects) */
export default function Projects() {
  return (
    <section id="projects" data-8b-section="projects" aria-labelledby="projects-title">
      <div className="pj-pin">
        <div className="pj-intro">
          <h2 id="projects-title" className="m-text-3">Finished rooms</h2>
          <p className="m-text">Five houses from last year. Each room was a pencil drawing on our graph paper before it was a room, and each one came out the way it was drawn.</p>
          <p className="m-note" data-8b-motion="pencil">drawn in blue, built in colour <svg viewBox="0 0 60 24" aria-hidden="true"><path d="M3 15c14-9 30-11 47-4M42 5l9 6-8 7" /></svg></p>
        </div>
        <div className="pj-track" data-8b-items=":scope > .pj-card">
          <figure className="pj-card">
            <div className="m-duo-2">
              <img src="https://images.unsplash.com/photo-1724217601708-d72dff632f8a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fG5ldyUyMGtpdGNoZW4lMjB3b29kJTIwaW50ZXJpb3J8ZW58MXwxfHx8MTc5MTM2ODA3N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="A pine kitchen with a timber ceiling, open shelves and a window over the sink" width="1067" height="1600" loading="lazy" />
              <span className="m-duo__tone" aria-hidden="true" />
            </div>
            <figcaption className="pj-cap">
              <h3 className="m-text-4">The pine kitchen</h3>
              <p className="m-text-5">Chorlton · kitchen in a 1905 terrace · 9 weeks</p>
              <p className="m-note">kept the original boards</p>
            </figcaption>
          </figure>
          <figure className="pj-card">
            <div className="m-duo-2">
              <img src="https://images.unsplash.com/photo-1753272702593-772c7c854913?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fGxvZnQlMjBjb252ZXJzaW9uJTIwYmVkcm9vbXxlbnwxfDF8fHwxNzkxMzY5MTk4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="A loft bedroom with white walls and sunlight pouring through a large skylight" width="900" height="1600" loading="lazy" />
              <span className="m-duo__tone" aria-hidden="true" />
            </div>
            <figcaption className="pj-cap">
              <h3 className="m-text-4">Bedroom under the skylight</h3>
              <p className="m-text-5">Didsbury · loft conversion with en-suite · 12 weeks</p>
              <p className="m-note">stairs drawn three times</p>
            </figcaption>
          </figure>
          <figure className="pj-card">
            <div className="m-duo-2">
              <img src="https://images.unsplash.com/photo-1782805180061-3d131e792074?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8YmF0aHJvb20lMjBncmVlbiUyMHRpbGVzfGVufDF8MXx8fDE3OTEzNjgxMDF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="A bathroom with green tiles, a marble wall, a round mirror and a dark vanity unit" width="1067" height="1600" loading="lazy" />
              <span className="m-duo__tone" aria-hidden="true" />
            </div>
            <figcaption className="pj-cap">
              <h3 className="m-text-4">The green bathroom</h3>
              <p className="m-text-5">Levenshulme · bathroom moved upstairs · 5 weeks</p>
              <p className="m-note">tiles set out on paper first</p>
            </figcaption>
          </figure>
          <figure className="pj-card">
            <div className="m-duo-2">
              <img src="https://images.unsplash.com/photo-1662242053595-27486f9ec2fd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dmljdG9yaWFuJTIwaG91c2UlMjBpbnRlcmlvciUyMHJlbm92YXRlZHxlbnwxfDF8fHwxNzkxMzY5MTk4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" alt="A restored front room with tall sash windows, a timber fireplace and a polished wooden floor" width="1067" height="1600" loading="lazy" />
              <span className="m-duo__tone" aria-hidden="true" />
            </div>
            <figcaption className="pj-cap">
              <h3 className="m-text-4">Front room, sashes restored</h3>
              <p className="m-text-5">Whalley Range · windows, plaster and floor · 7 weeks</p>
              <p className="m-note">every sash rehung by hand</p>
            </figcaption>
          </figure>
          <figure className="pj-card">
            <div className="m-duo-2">
              <img src="https://images.unsplash.com/photo-1789381566177-d8878d6f9f59?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fG9wZW4lMjBwbGFuJTIwa2l0Y2hlbiUyMGRpbmluZyUyMHJvb218ZW58MXwwfHx8MTc5MTM2OTE5OXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1030&q=60" alt="A bright kitchen-diner with white units, black pendant lights and a long wooden table" width="1600" height="1067" loading="lazy" />
              <span className="m-duo__tone" aria-hidden="true" />
            </div>
            <figcaption className="pj-cap">
              <h3 className="m-text-4">The long kitchen-diner</h3>
              <p className="m-text-5">Burnage · 260 sq ft rear extension · 16 weeks</p>
              <p className="m-note">the back wall is now a steel</p>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
