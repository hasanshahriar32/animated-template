/** process: four ordering steps beside a sticky photo that develops from grey to colour with a proof outline (animation: scene:process) */
export default function Process() {
  return (
    <section id="process" data-8b-section="process">
      <div className="wrap">
        <div className="process__head cols">
          <p className="m-text-3">How an order runs</p>
          <h2 className="m-text-2">From file to doorstep in ten working days.</h2>
        </div>
        <div className="process__body">
          <div className="process__media">
            <div className="process__frame">
              <img src="https://images.unsplash.com/photo-1725127723482-a38cba8673ce?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTR8fGJyYW5kZWQlMjBtYWlsZXIlMjBib3h8ZW58MXwwfHx8MTc5MTQ3NDQ2OHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=560&amp;q=60" width="800" height="1000" alt="A pink printed mailer box on a wooden table" loading="lazy" />
              {" "}
              <span className="process__proof" aria-hidden="true" />
              {" "}
              <span className="m-badge process__tag">Proof approved</span>
            </div>
          </div>
          <div className="process__steps">
            <span className="process__rail" aria-hidden="true">
              <span className="process__fill" />
            </span>
            {" "}
            <ol className="process__list" data-8b-items="">
              <li className="process__step">
                <span className="m-badge">1</span>
                <h3 className="m-text-4">Pick a style and size</h3>
                <p className="m-text">Start from one of 40 stock sizes or send us your product's measurements. We cut to the millimetre, so nothing rattles.</p>
              </li>
              <li className="process__step">
                <span className="m-badge">2</span>
                <h3 className="m-text-4">Send your artwork</h3>
                <p className="m-text">A PDF, an Illustrator file or a photo of a sketch. We check every file by hand and fix bleed and dielines for free.</p>
              </li>
              <li className="process__step">
                <span className="m-badge">3</span>
                <h3 className="m-text-4">Approve a printed proof</h3>
                <p className="m-text">A real box on your board, posted within three days. Change anything you like before the run starts.</p>
              </li>
              <li className="process__step">
                <span className="m-badge">4</span>
                <h3 className="m-text-4">We print, pack and post</h3>
                <p className="m-text">Your run is printed, folded flat, bundled in tens and on a tracked van by day ten.</p>
              </li>
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
