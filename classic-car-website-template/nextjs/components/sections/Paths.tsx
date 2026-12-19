/** paths: three repair paths as big words with text, time and photo (Preserve, Repair, Restore) */
export default function Paths() {
  return (
    <section id="paths" data-8b-section="paths">
      <div className="pa__head">
        <h2 className="pa__title m-text-3" data-8b-motion="ink">Not every car needs a restoration</h2>
        <p className="pa__intro m-text-5" data-8b-motion="rise">After the survey we recommend one of three paths. Each word below carries as much ink as the work it stands for.</p>
      </div>
      <ol className="pa__list" data-8b-items="">
        <li className="pa__row pa__row--preserve">
          <p className="pa__word m-text-3">Preserve</p>
          <div className="pa__body" data-8b-motion="rise">
            <p className="m-text">Patina kept, mechanics made safe, paint left alone. For cars whose history is the point and whose scars are part of the story.</p>
            <p className="pa__time m-text-2">Usually two to four months</p>
          </div>
          <figure className="pa__ph" data-8b-motion="strip">
            <img src="https://images.unsplash.com/photo-1790700907553-9bd5a7b81063?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2FyJTIwYm9keSUyMHNoZWxsJTIwc3RyaXBwZWR8ZW58MXwwfHx8MTc5MTU1NjgzMHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="A dusty classic car with its original chrome mirror and faded paint" width="3259" height="2185" loading="lazy" />
          </figure>
        </li>
        <li className="pa__row pa__row--repair">
          <p className="pa__word m-text-3">Repair</p>
          <div className="pa__body" data-8b-motion="rise">
            <p className="m-text">The right fix for what is failing: sills, brakes, a tired gearbox, a wiring loom that smells hot. Nothing more than the car needs.</p>
            <p className="pa__time m-text-2">Usually four to eight months</p>
          </div>
          <figure className="pa__ph" data-8b-motion="strip">
            <img src="https://images.unsplash.com/photo-1632931165550-54428c629a73?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2xhc3NpYyUyMGNhciUyMHJlc3RvcmF0aW9uJTIwd29ya3Nob3B8ZW58MXwwfHx8MTc5MTU1Njc2N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="Two mechanics working under a green classic car in the workshop" width="3072" height="2048" loading="lazy" />
          </figure>
        </li>
        <li className="pa__row pa__row--restore">
          <p className="pa__word m-text-3">Restore</p>
          <div className="pa__body" data-8b-motion="rise">
            <p className="m-text">Back to bare metal and up again through all four stages. The car leaves better made than the day it left the factory.</p>
            <p className="pa__time m-text-2">Usually twelve to twenty months</p>
          </div>
          <figure className="pa__ph" data-8b-motion="strip">
            <img src="https://images.unsplash.com/photo-1628503073158-ec0c881af0e2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGNsYXNzaWMlMjBjYXIlMjByZXN0b3JhdGlvbiUyMHdvcmtzaG9wfGVufDF8MHx8fDE3OTE1NTY3Njd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="A white classic saloon finished and waiting in the workshop" width="6960" height="4640" loading="lazy" />
          </figure>
        </li>
      </ol>
    </section>
  );
}
