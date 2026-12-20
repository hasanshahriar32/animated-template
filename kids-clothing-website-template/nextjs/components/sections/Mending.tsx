/** free-mending: a torn knee is mended as you scroll: a darned patch grows over the photo while a red line runs down three steps (animation: scene:mend-mask) */
export default function Mending() {
  return (
    <section id="mending" data-8b-section="free-mending" aria-labelledby="mending-title">
      <div className="mend-stage-room">
        <div className="mend-stage">
          <div className="m-capsule-2 mend-frame">
            <img className="mend-before" src="https://images.unsplash.com/photo-1729763468518-1520a8096afa?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cGF0Y2hlZCUyMGplYW5zfGVufDF8MHx8fDE3OTE0NjI0ODZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=970&q=60" alt="Torn knee of a pair of faded jeans" width="5456" height="3632" loading="lazy" />
            {" "}
            <img className="mend-after" src="https://images.unsplash.com/photo-1674077342040-13f35b491571?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8dmlzaWJsZSUyMG1lbmRpbmd8ZW58MXwwfHx8MTc5MTQ2Mjc5OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=970&q=60" alt="Hands darning a red patch onto a grey knitted elbow" width="6000" height="4000" loading="lazy" />
            {" "}
            <span className="mend-ring" aria-hidden="true" />
          </div>
          <div className="mend-copy">
            <h2 id="mending-title" className="m-text-3">Mended for life</h2>
            <p className="m-text-5 mend-lead">Bring back anything with our label and we will patch it, darn it or put in a new zip. Children choose the patch.</p>
            <div className="mend-track">
              <ol className="mend-steps" data-8b-items="">
                <li className="mend-step">
                  <span className="m-text-4 mend-step__no">1</span>
                  <h3 className="m-text-6">Bring it in</h3>
                  <p className="m-text mend-step__line">Drop it at the shop, or post it to us in any envelope.</p>
                </li>
                <li className="mend-step">
                  <span className="m-text-4 mend-step__no">2</span>
                  <h3 className="m-text-6">We mend it</h3>
                  <p className="m-text mend-step__line">Within a week, by hand or on the old machine in the back room.</p>
                </li>
                <li className="mend-step">
                  <span className="m-text-4 mend-step__no">3</span>
                  <h3 className="m-text-6">Back to play</h3>
                  <p className="m-text mend-step__line">Collect it, or we post it home at no cost.</p>
                </li>
              </ol>
              {" "}
              <span className="mend-progress" aria-hidden="true" />
            </div>
            <p className="m-text mend-credit">Grown out of it instead? Bring it back for £5 credit and we will find it a new home.</p>
          </div>
        </div>
        <div className="mend-stage-room-space" aria-hidden="true" hidden />
      </div>
    </section>
  );
}
