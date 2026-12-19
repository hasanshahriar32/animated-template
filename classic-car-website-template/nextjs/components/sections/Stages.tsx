/** stages: four numbered stages held on one screen, each with a photo, name, text and four-item list (strip and survey, metal, paint, build) (animation: scene:stages) */
export default function Stages() {
  return (
    <section id="stages" data-8b-section="stages">
      <div className="st__head">
        <h2 className="st__title m-text-3" data-8b-motion="ink">Four stages, in order</h2>
        <p className="st__intro m-text-5" data-8b-motion="rise">A full restoration runs the same way every time, and you see each stage in photographs before the next one starts.</p>
      </div>
      <div className="st__track">
        <ol className="st__steps" data-8b-items="">
          <li className="st__step">
            <figure className="st__photo">
              <img src="https://images.unsplash.com/photo-1557087413-5b2a972b011a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGNsYXNzaWMlMjBjYXIlMjByZXN0b3JhdGlvbiUyMHdvcmtzaG9wfGVufDF8MHx8fDE3OTE1NTY3Njd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="A red saloon raised on a two-post lift with its wheels off, ready to be stripped" width="4583" height="3437" loading="lazy" />
            </figure>
            <p className="st__num m-text-3">01</p>
            <h3 className="st__name m-text-3">
              <span className="st__ink">Strip and survey</span>
            </h3>
            <div className="st__body">
              <p className="m-text">The car comes down to its shell. Every part is bagged, tagged and photographed, the shell is blasted, and you get a written survey with costs before anything is cut.</p>
              <ul className="st__items m-text-2">
                <li>Full teardown</li>
                <li>Parts catalogue</li>
                <li>Media blasting</li>
                <li>Written survey</li>
              </ul>
            </div>
          </li>
          <li className="st__step">
            <figure className="st__photo">
              <img src="https://images.unsplash.com/photo-1681399559824-c4139f379eb5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8d2VsZGluZyUyMGNhciUyMHBhbmVsfGVufDF8MHx8fDE3OTE1NTY3Njh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=720&q=60" alt="A welder in a mask joining steel, sparks across the bench" width="5810" height="3878" loading="lazy" />
            </figure>
            <p className="st__num m-text-3">02</p>
            <h3 className="st__name m-text-3">
              <span className="st__ink">Metal</span>
            </h3>
            <div className="st__body">
              <p className="m-text">Rot is cut out, never covered. New steel is shaped on the wheel and let in by hand, and the shell sits on a jig so every gap is set to the factory's figures.</p>
              <ul className="st__items m-text-2">
                <li>Rust repair</li>
                <li>Panel fabrication</li>
                <li>Chassis jig</li>
                <li>Lead loading</li>
              </ul>
            </div>
          </li>
          <li className="st__step">
            <figure className="st__photo">
              <img src="https://images.unsplash.com/photo-1632605157148-6313421c504b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8c2FuZGluZyUyMGNhciUyMGJvZHklMjBwcmltZXJ8ZW58MXwwfHx8MTc5MTU1NjgyOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=720&q=60" alt="Gloved hands masking a freshly painted blue panel" width="5616" height="3744" loading="lazy" />
            </figure>
            <p className="st__num m-text-3">03</p>
            <h3 className="st__name m-text-3">
              <span className="st__ink">Paint</span>
            </h3>
            <div className="st__body">
              <p className="m-text">Epoxy primer on bare steel, guide coats and block sanding between layers. Colour is matched to the original code, or to the paint we find hiding under the trim.</p>
              <ul className="st__items m-text-2">
                <li>Bare-metal primer</li>
                <li>Colour matching</li>
                <li>Block sanding</li>
                <li>Cut and polish</li>
              </ul>
            </div>
          </li>
          <li className="st__step">
            <figure className="st__photo">
              <img src="https://images.unsplash.com/photo-1759832217256-244b5bc54882?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2xhc3NpYyUyMGNhciUyMGVuZ2luZSUyMGJheXxlbnwxfDB8fHwxNzkxNTU2NzcyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=720&q=60" alt="A rebuilt classic engine with polished chrome rocker cover" width="6000" height="4000" loading="lazy" />
            </figure>
            <p className="st__num m-text-3">04</p>
            <h3 className="st__name m-text-3">
              <span className="st__ink">Build</span>
            </h3>
            <div className="st__body">
              <p className="m-text">Engine, gearbox and axle are rebuilt on the bench, the cabin is trimmed in leather and Wilton, and the car is wired loom by loom. The brightwork goes on last.</p>
              <ul className="st__items m-text-2">
                <li>Engine rebuild</li>
                <li>Trim and upholstery</li>
                <li>Electrics</li>
                <li>Chrome and glass</li>
              </ul>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
