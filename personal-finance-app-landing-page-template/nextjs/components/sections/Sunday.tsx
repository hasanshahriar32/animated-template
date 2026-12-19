/** weekly-check-in: a photo cut into seven weekday strips that settle into one picture, beside three steps of the Sunday check-in (animation: scene:sunday) */
export default function Sunday() {
  return (
    <section id="sunday" data-8b-section="weekly-check-in">
      <div className="sunday__grid">
        <div className="sunday__visual">
          <figure className="sunday__photo">
            <img src="https://images.unsplash.com/photo-1713865471790-809cf16c1582?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fHdvbWFuJTIwcmVhZGluZyUyMGNvdWNoJTIwbW9ybmluZ3xlbnwxfDB8fHwxNzkxNDYyNjc4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" alt="A woman on a tan leather sofa with a coffee in one hand and her phone in the other" width="1600" height="1067" loading="lazy" />
            {" "}
            <div className="sunday__strips" aria-hidden="true" data-8b-copies="6 children">
              <span className="sunday__strip">
                <img src="https://images.unsplash.com/photo-1713865471790-809cf16c1582?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fHdvbWFuJTIwcmVhZGluZyUyMGNvdWNoJTIwbW9ybmluZ3xlbnwxfDB8fHwxNzkxNDYyNjc4fDA&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=660&amp;q=60" alt="" width="1600" height="1067" loading="lazy" />
              </span>
            </div>
          </figure>
          <ol className="sunday__days m-text-5" aria-hidden="true" data-8b-items="" data-8b-fixed="7">
            <li>Mon</li>
            <li>Tue</li>
            <li>Wed</li>
            <li>Thu</li>
            <li>Fri</li>
            <li>Sat</li>
            <li>Sun</li>
          </ol>
        </div>
        <div className="sunday__text">
          <h2 className="m-text-3">Five minutes on Sunday.</h2>
          <p className="m-text-6">The weekly check-in asks three questions, then gets out of your way.</p>
          <ol className="sunday__steps" data-8b-items="">
            <li className="step">
              <span className="step__num">1</span>
              <div>
                <h3 className="m-text-4">Look back</h3>
                <p className="m-text">Where did last week go? Every lane’s ins and outs on one screen.</p>
              </div>
            </li>
            <li className="step">
              <span className="step__num">2</span>
              <div>
                <h3 className="m-text-4">Nudge</h3>
                <p className="m-text">Short on groceries? Drag $20 from Free to Everyday. No guilt, just a new plan.</p>
              </div>
            </li>
            <li className="step">
              <span className="step__num">3</span>
              <div>
                <h3 className="m-text-4">Set the week</h3>
                <p className="m-text">Allot works out this week’s safe-to-spend and pins it to your home screen.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
