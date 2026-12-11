/** method: four stages (measure, draw, build, hand over) as a 2×2 contact sheet of photos that the camera zooms across, beside the four step texts (animation: scene:method) */
export default function Method() {
  return (
    <section id="method" data-8b-section="method" aria-labelledby="method-title">
      <div className="mt-head">
        <div>
          <h2 id="method-title" className="m-text-3">From pencil to keys, with the same four people</h2>
          <p className="m-note" data-8b-motion="pencil"><svg viewBox="0 0 60 24" aria-hidden="true"><path d="M3 15c14-9 30-11 47-4M42 5l9 6-8 7" /></svg> no hand-offs, no strangers on site</p>
        </div>
        <p className="m-text">A renovation goes wrong in the gaps between a designer, a builder and the trades. We closed the gaps: one small team measures, draws, gets the permissions and builds, and you have one phone number for all of it.</p>
      </div>
      <div className="mt-body">
        <div className="mt-stick">
          <div className="mt-frame m-surface">
            <div className="mt-sheet" data-8b-items=":scope > figure" data-8b-fixed="4">
              <figure className="mt-shot">
                <div className="m-duo">
                  <img src="https://images.unsplash.com/photo-1709719263448-b93060a4a702?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YnVpbGRlciUyMG1lYXN1cmluZyUyMHdhbGwlMjB0YXBlfGVufDF8MHx8fDE3OTEzNjgwNzV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=310&q=60" alt="A builder in paint-spattered overalls holding a hard hat and a measuring tape" width="1600" height="1131" loading="lazy" />
                  <span className="m-duo__tone" aria-hidden="true" />
                </div>
                <figcaption className="m-note">1 · measure</figcaption>
              </figure>
              <figure className="mt-shot">
                <div className="m-duo">
                  <img src="https://images.unsplash.com/photo-1721244654210-a505a99661e9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8aGFuZCUyMGRyYXdpbmclMjBmbG9vciUyMHBsYW4lMjBwZW5jaWx8ZW58MXwwfHx8MTc5MTM2ODA3NHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=320&q=60" alt="A hand-drawn floor plan of a house with walls, stairs and doorways" width="1600" height="1089" loading="lazy" />
                  <span className="m-duo__tone" aria-hidden="true" />
                </div>
                <figcaption className="m-note">2 · draw</figcaption>
              </figure>
              <figure className="mt-shot">
                <div className="m-duo">
                  <img src="https://images.unsplash.com/photo-1736182615481-3795ea557614?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTl8fGtpdGNoZW4lMjByZW5vdmF0aW9uJTIwY29uc3RydWN0aW9ufGVufDF8MHx8fDE3OTEzNjgwNjd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=290&q=60" alt="A ground floor mid-renovation with plasterboard, a mitre saw and tools across the floor" width="1600" height="1200" loading="lazy" />
                  <span className="m-duo__tone" aria-hidden="true" />
                </div>
                <figcaption className="m-note">3 · build</figcaption>
              </figure>
              <figure className="mt-shot">
                <div className="m-duo">
                  <img src="https://images.unsplash.com/photo-1790924083649-146d1f683b1a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8b3BlbiUyMHBsYW4lMjBraXRjaGVuJTIwZGluaW5nJTIwcm9vbXxlbnwxfDB8fHwxNzkxMzY5MTk5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=390&q=60" alt="A finished open-plan kitchen with an island, a tall blue cupboard and a dining table" width="1600" height="893" loading="lazy" />
                  <span className="m-duo__tone" aria-hidden="true" />
                </div>
                <figcaption className="m-note">4 · hand over</figcaption>
              </figure>
            </div>
          </div>
        </div>
        <ol className="mt-steps" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="mt-step">
            <span className="mt-num" aria-hidden="true">1</span>
            {" "}
            <h3 className="m-text-4">Rooms, measured</h3>
            <p className="m-text">A free site visit. We measure every room, photograph every wall and ask how you actually live in the house: who cooks, where the coats end up, which door always sticks.</p>
            <p className="m-note">about 90 minutes, tea welcome</p>
          </li>
          <li className="mt-step">
            <span className="mt-num" aria-hidden="true">2</span>
            {" "}
            <h3 className="m-text-4">Plans, drawn</h3>
            <p className="m-text">Within two weeks you get scaled drawings on graph paper, three layouts to choose from and an itemised price. Planning, party-wall notices and building control are ours to handle.</p>
            <p className="m-note">changes on paper cost nothing</p>
          </li>
          <li className="mt-step">
            <span className="mt-num" aria-hidden="true">3</span>
            {" "}
            <h3 className="m-text-4">Walls, raised</h3>
            <p className="m-text">One site lead, one crew and a weekly diary with photos. The joiner who fits your kitchen is the one who drew its cabinets, so nothing is lost between the plan and the room.</p>
            <p className="m-note">site swept every evening</p>
          </li>
          <li className="mt-step">
            <span className="mt-num" aria-hidden="true">4</span>
            {" "}
            <h3 className="m-text-4">Keys, handed over</h3>
            <p className="m-text">We walk the finished rooms with you, clear every item on the snag list and leave the house cleaner than we found it, with the drawings, certificates and guarantees in one folder.</p>
            <p className="m-note">ten-year workmanship guarantee</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
