/** process: sketch to stitch: first screen: the headline "Sketch to stitch" with intro and two buttons, then a pinned sideways strip of four photo steps (animation: scene:process-track) */
export default function Process() {
  return (
    <section id="process" data-8b-section="process: sketch to stitch">
      <div className="pr-stage">
        <div className="pr-track">
          <div className="pr-intro">
            <h1 className="m-text-2">Sketch<br />to stitch</h1>
            <p className="m-text-7">Every SCRAWL print starts as a doodle on somebody's knee. Four steps take it from paper to your back.</p>
            <p className="m-text-4">no robots, only pens</p>
            <div className="pr-actions">
              <a className="m-btn" href="#drops">
                <span className="m-btn__label">See the drops</span>
                <svg className="m-btn__icon" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M3 10h13M11 5l5 5-5 5" />
                </svg>
              </a>
              <a className="m-btn-2" href="#crew">
                <span className="m-btn-2__icon" aria-hidden="true">
                  <svg viewBox="0 0 20 20">
                    <path d="M7 5l8 5-8 5z" />
                  </svg>
                </span>
                <span className="m-btn-2__label">Meet the crew</span>
              </a>
            </div>
          </div>
          <ol className="pr-steps" data-8b-items=":scope > li" data-8b-fixed="4">
            <li className="pr-step">
              <span className="pr-num m-text-3">1</span>
              {" "}
              <figure className="pr-photo m-sticker">
                <img fetchPriority="high" src="https://images.unsplash.com/photo-1616627981431-ed306bb11ac0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2tldGNoYm9vayUyMGRyYXdpbmclMjBtYXJrZXJ8ZW58MXwwfHx8MTc5MTIzNjQzOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" alt="An open spiral sketchbook beside a box of oil pastels" width="800" height="533" />
              </figure>
              <h3 className="m-text-6">Open call</h3>
              <p className="m-text">Each month the crew sends in doodles: napkins, notebook margins, phone sketches.</p>
            </li>
            <li className="pr-step">
              <span className="pr-num m-text-3">2</span>
              {" "}
              <figure className="pr-photo m-sticker">
                <img src="https://images.unsplash.com/photo-1761403948893-c6438c52925a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2hpbGRyZW4lMjBkcmF3aW5ncyUyMHRhcGVkJTIwb24lMjB3YWxsfGVufDF8MHx8fDE3OTEyNzI0NTJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" alt="Colourful drawings pinned side by side on a wall" width="800" height="533" />
              </figure>
              <h3 className="m-text-6">Crew vote</h3>
              <p className="m-text">Everyone picks favourites. The loudest ten go to the studio wall.</p>
            </li>
            <li className="pr-step">
              <span className="pr-num m-text-3">3</span>
              {" "}
              <figure className="pr-photo m-sticker">
                <img src="https://images.unsplash.com/photo-1643216674491-33878507b402?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8c2NyZWVuJTIwcHJpbnRpbmd8ZW58MXwwfHx8MTc5MTIzNjQzOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" alt="Gloved hands pulling yellow ink across a screen-printing frame" width="800" height="530" />
              </figure>
              <h3 className="m-text-6">Screen print</h3>
              <p className="m-text">We pull every print by hand on heavy cotton, one colour at a time.</p>
            </li>
            <li className="pr-step">
              <span className="pr-num m-text-3">4</span>
              {" "}
              <figure className="pr-photo m-sticker">
                <img src="https://images.unsplash.com/photo-1598775378121-e24f7062c151?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8Y2xvdGhpbmclMjBzdG9yZSUyMGludGVyaW9yJTIwc3RyZWV0d2VhcnxlbnwxfDB8fHwxNzkxMjM2NDQwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" alt="A shop corner with a neon fitting-rooms sign and printed tees on a rail" width="800" height="533" />
              </figure>
              <h3 className="m-text-6">Friday drop</h3>
              <p className="m-text">The drop lands online and in the studio shop, with the artist's name on the tag.</p>
            </li>
          </ol>
          {" "}
          <svg className="pr-line" viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 50C80 0 160 100 250 50S420 0 500 50 670 100 750 50 920 0 1000 50" />
          </svg>
        </div>
      </div>
    </section>
  );
}
