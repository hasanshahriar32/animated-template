/** practice: a pinned wheel: eight parts of the practice around the heading "Sit down. Stay." (animation: scene:practice) */
export default function Practice() {
  return (
    <section id="practice" className="practice" data-8b-section="practice">
      <div className="practice__stage">
        <div className="practice__center" data-8b-box="practice-c@section">
          <h2 className="m-text-3 practice__title">Sit down.<br />Stay.</h2>
          <p className="m-text-6 practice__note">The whole practice, in eight parts.</p>
        </div>
        <ul className="practice__wheel" data-8b-items="" data-8b-fixed="8">
          <li className="practice__item">
            <span className="practice__ray" aria-hidden="true">
              <span className="practice__line" />
            </span>
            {" "}
            <div className="practice__pos">
              <div className="practice__label" data-8b-box="practice-l1@section">
                <h3 className="m-text-2">Sitting</h3>
                <p className="m-text-6">on a cushion, a stool or a chair</p>
              </div>
            </div>
          </li>
          <li className="practice__item">
            <span className="practice__ray" aria-hidden="true">
              <span className="practice__line" />
            </span>
            {" "}
            <div className="practice__pos">
              <div className="practice__label" data-8b-box="practice-l2@section">
                <h3 className="m-text-2">Breathing</h3>
                <p className="m-text-6">counting, then not counting</p>
              </div>
            </div>
          </li>
          <li className="practice__item">
            <span className="practice__ray" aria-hidden="true">
              <span className="practice__line" />
            </span>
            {" "}
            <div className="practice__pos">
              <div className="practice__label" data-8b-box="practice-l3@section">
                <h3 className="m-text-2">Listening</h3>
                <p className="m-text-6">to the bell, the rain, the room</p>
              </div>
            </div>
          </li>
          <li className="practice__item">
            <span className="practice__ray" aria-hidden="true">
              <span className="practice__line" />
            </span>
            {" "}
            <div className="practice__pos">
              <div className="practice__label" data-8b-box="practice-l4@section">
                <h3 className="m-text-2">Walking</h3>
                <p className="m-text-6">slow laps of the shore path</p>
              </div>
            </div>
          </li>
          <li className="practice__item">
            <span className="practice__ray" aria-hidden="true">
              <span className="practice__line" />
            </span>
            {" "}
            <div className="practice__pos">
              <div className="practice__label" data-8b-box="practice-l5@section">
                <h3 className="m-text-2">Eating</h3>
                <p className="m-text-6">one bowl, taken in silence</p>
              </div>
            </div>
          </li>
          <li className="practice__item">
            <span className="practice__ray" aria-hidden="true">
              <span className="practice__line" />
            </span>
            {" "}
            <div className="practice__pos">
              <div className="practice__label" data-8b-box="practice-l6@section">
                <h3 className="m-text-2">Working</h3>
                <p className="m-text-6">an hour of sweeping and chopping</p>
              </div>
            </div>
          </li>
          <li className="practice__item">
            <span className="practice__ray" aria-hidden="true">
              <span className="practice__line" />
            </span>
            {" "}
            <div className="practice__pos">
              <div className="practice__label" data-8b-box="practice-l7@section">
                <h3 className="m-text-2">Resting</h3>
                <p className="m-text-6">the afternoon is yours</p>
              </div>
            </div>
          </li>
          <li className="practice__item">
            <span className="practice__ray" aria-hidden="true">
              <span className="practice__line" />
            </span>
            {" "}
            <div className="practice__pos">
              <div className="practice__label" data-8b-box="practice-l8@section">
                <h3 className="m-text-2">Asking</h3>
                <p className="m-text-6">plain talks, every question welcome</p>
              </div>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
