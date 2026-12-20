/** gilding: a gilt glass pane that turns round, with a photo, and five steps of glass gilding (animation: scene:gilding) */
export default function Gilding() {
  return (
    <section id="gilding" data-8b-section="gilding">
      <div className="gl-stage">
        <div className="gl-pane">
          <p className="gl-word m-text-6">Gilt</p>
          <p className="gl-note m-text-4">23½ carat · water gilded</p>
          {" "}
          <span className="gl-sheen" aria-hidden="true" />
        </div>
        <figure className="gl-photo m-photo">
          <img src="https://images.unsplash.com/photo-1625945771023-514c4a28ac02?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Z29sZCUyMGxlYWYlMjBsZXR0ZXJpbmd8ZW58MXwwfHx8MTc5MTU1Njk4MHww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=230&amp;q=60" alt="Gold leaf letters with a dark block shade on a black ground" width="1600" height="1067" loading="lazy" />
        </figure>
      </div>
      <div className="gl-copy">
        <h2 className="m-text-3" data-8b-motion="shade">Gold, painted backwards</h2>
        <p className="m-text-5">Glass gilding is worked from inside the window and in reverse, so every letter reads right only when the pane turns to the street.</p>
        <ol className="gl-steps" data-8b-items="">
          <li className="gl-step">
            <span className="gl-no m-text-6">1</span>
            <div>
              <h3 className="gl-step-name m-text-5">Set out in reverse</h3>
              <p className="m-text">The layout is drawn, flipped and taped to the outside of the glass.</p>
            </div>
          </li>
          <li className="gl-step">
            <span className="gl-no m-text-6">2</span>
            <div>
              <h3 className="gl-step-name m-text-5">Water size and leaf</h3>
              <p className="m-text">A gelatine size floats each leaf of gold onto the glass.</p>
            </div>
          </li>
          <li className="gl-step">
            <span className="gl-no m-text-6">3</span>
            <div>
              <h3 className="gl-step-name m-text-5">Burnish</h3>
              <p className="m-text">Cotton wool and a second size bring up the mirror shine.</p>
            </div>
          </li>
          <li className="gl-step">
            <span className="gl-no m-text-6">4</span>
            <div>
              <h3 className="gl-step-name m-text-5">Outline and shade</h3>
              <p className="m-text">Enamel lines and shades are painted behind the gold.</p>
            </div>
          </li>
          <li className="gl-step">
            <span className="gl-no m-text-6">5</span>
            <div>
              <h3 className="gl-step-name m-text-5">Back up</h3>
              <p className="m-text">A final coat seals the leaf from damp and window cleaners.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  );
}
