/** post: mail-in route: an introduction and four numbered stops on one horizontal track with a growing hairline (animation: scene:post) */
export default function Post() {
  return (
    <section id="post" className="l-cut" data-8b-section="post">
      <div className="post__wrap">
        <div className="post__stage" data-8b-box="post-stage@section">
          <div className="post__track" data-8b-box="post-track@section">
            <div className="post__intro">
              <h2 className="m-text-3"><span>Post it to us.</span> <span className="m-tone">Most people do.</span></h2>
              <p className="m-text">Half of our watches arrive by post from across the UK. The route is the same every time, and you can follow it from your inbox.</p>
              <p className="m-text">
                <a className="m-link" href="#contact">Ask for a postal kit</a>
              </p>
            </div>
            <ol className="post__stops" data-8b-items="">
              <li className="post__stop m-surface">
                <figure className="post__photo">
                  <img src="https://images.unsplash.com/photo-1770068753173-be09b0fdb43c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHdhdGNoJTIwYm94fGVufDF8MHx8fDE3OTE0NzEyMTR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=630&q=60" alt="A wristwatch resting in an open black presentation box" width="1600" height="1067" loading="lazy" />
                </figure>
                <div className="post__text">
                  <span className="post__step m-text-6">Step 1</span>
                  <h3 className="m-text-5">Pack it</h3>
                  <p className="m-text">We send a padded case, a tamper seal and a prepaid label. A small box and plenty of paper works too.</p>
                </div>
              </li>
              <li className="post__stop m-surface">
                <figure className="post__photo">
                  <img src="https://images.unsplash.com/photo-1623091558965-2a339b98698f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d2F0Y2glMjBib3h8ZW58MXwwfHx8MTc5MTQ3MTIxNHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=770&q=60" alt="A gold watch in a red presentation box on a dark table" width="1600" height="879" loading="lazy" />
                </figure>
                <div className="post__text">
                  <span className="post__step m-text-6">Step 2</span>
                  <h3 className="m-text-5">Post it, insured</h3>
                  <p className="m-text">Special Delivery, insured up to £2,500 and tracked to our bench. Above that, we book a courier.</p>
                </div>
              </li>
              <li className="post__stop m-surface">
                <figure className="post__photo">
                  <img src="https://images.unsplash.com/photo-1789238959604-908d95334e96?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHdhdGNobWFrZXJ8ZW58MXwwfHx8MTc5MTQ3MTEyN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=750&q=60" alt="An open movement with its winding stem beside metal watchmaking tools" width="1600" height="900" loading="lazy" />
                </figure>
                <div className="post__text">
                  <span className="post__step m-text-6">Step 3</span>
                  <h3 className="m-text-5">A quote in 48 hours</h3>
                  <p className="m-text">We open it, photograph what we find and send a fixed price. Nothing is touched until you reply.</p>
                </div>
              </li>
              <li className="post__stop m-surface">
                <figure className="post__photo">
                  <img src="https://images.unsplash.com/photo-1778088651812-636b0780f0dc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fHdhdGNoJTIwb24lMjB3cmlzdCUyMGRhcmt8ZW58MXwxfHx8MTc5MTQ3MTIxMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="A wristwatch with a white dial worn on a wrist, in black and white" width="1200" height="1600" loading="lazy" />
                </figure>
                <div className="post__text">
                  <span className="post__step m-text-6">Step 4</span>
                  <h3 className="m-text-5">Back on your wrist</h3>
                  <p className="m-text">Three to five weeks later it comes home by Special Delivery, timed, sealed and guaranteed for two years.</p>
                </div>
              </li>
            </ol>
          </div>
          <div className="post__line" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
