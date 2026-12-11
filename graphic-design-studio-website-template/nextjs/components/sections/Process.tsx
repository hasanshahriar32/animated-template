/** process: a held poster sheet that is printed in four passes beside four steps (animation: scene:process) */
export default function Process() {
  return (
    <section id="process" data-8b-section="process" className="process">
      <div className="process__layout">
        <div className="process__aside">
          <figure className="process__sheet">
            <div className="process__paper">
              <svg className="process__poster" viewBox="0 0 400 520" role="img" aria-label="A poster of circles and bars in two inks with crop marks">
                {" "}
                <g className="process__sketch">
                  {" "}
                  <circle cx="200" cy="205" r="128" pathLength="1" />
                  {" "}
                  <rect x="48" y="372" width="304" height="96" pathLength="1" />
                  {" "}
                  <path d="M48 60H352M48 340H352M200 40V480" pathLength="1" />
                  {" "}
                </g>
                {" "}
                <g className="process__plate1">
                  {" "}
                  <circle cx="200" cy="205" r="128" />
                  {" "}
                  <rect x="48" y="372" width="304" height="44" />
                  {" "}
                </g>
                {" "}
                <g className="process__plate2" transform="translate(5 4)">
                  {" "}
                  <path d="M88 205a112 112 0 0 0 224 0z" />
                  {" "}
                  <rect x="48" y="300" width="132" height="14" />
                  {" "}
                  <text x="48" y="462">open day</text>
                  {" "}
                </g>
                {" "}
                <g className="process__trim">
                  {" "}
                  <path d="M24 34V14M34 24H14M376 34V14M366 24H386M24 486V506M34 496H14M376 486V506M366 496H386" pathLength="1" />
                  {" "}
                  <circle cx="200" cy="22" r="7" pathLength="1" />
                  {" "}
                  <path d="M200 10V34M188 22H212" pathLength="1" />
                  {" "}
                </g>
                {" "}
              </svg>
            </div>
            <figcaption className="m-text-3">proof for our own open day, printed in four passes</figcaption>
          </figure>
        </div>
        <div className="process__steps">
          <h2 className="m-text-2 process__title" data-8b-motion="register">how a job goes to print</h2>
          <ol className="process__list" data-8b-items=":scope > .process__step">
            <li className="process__step">
              <span className="process__num m-text-3">step 1</span>
              <h3 className="m-text-6">brief over coffee</h3>
              <p className="m-text">We read everything you have, then ask the awkward questions until the job fits on one page. You leave with a sketch on a napkin, not a mood board.</p>
            </li>
            <li className="process__step">
              <span className="process__num m-text-3">step 2</span>
              <h3 className="m-text-6">sketch in one ink</h3>
              <p className="m-text">Layouts in a single colour first, so the structure carries the idea before colour can hide a weak one.</p>
            </li>
            <li className="process__step">
              <span className="process__num m-text-3">step 3</span>
              <h3 className="m-text-6">add the second ink</h3>
              <p className="m-text">Colour goes where it earns attention: one word, one shape, one edge. Then we print a proof and argue about it.</p>
            </li>
            <li className="process__step">
              <span className="process__num m-text-3">step 4</span>
              <h3 className="m-text-6">trim, test, hand over</h3>
              <p className="m-text">Files, guidelines and a box of proofs on your desk, plus a print run from our room if you want one.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
