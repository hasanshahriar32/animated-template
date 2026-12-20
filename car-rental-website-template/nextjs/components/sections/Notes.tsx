/** notes: six traveller notes in a row that runs sideways while the section is held, with a red road line drawing along the foot (animation: scene:notes-track) */
export default function Notes() {
  return (
    <section id="notes" data-8b-section="notes" aria-labelledby="notes-title">
      <div className="notes__pin" data-8b-box="notes-pin@section">
        <div className="notes__head">
          <h2 className="m-text-4" id="notes-title" data-8b-motion="light" data-8b-split="words">Notes left in the glovebox</h2>
          <p className="m-text-7">Every car carries a card for a line about the trip. A few from this year, with the names we were allowed to keep.</p>
        </div>
        <ul className="notes__track" data-8b-items="" data-8b-box="notes-track@section">
          <li className="m-surface notes__note">
            <blockquote className="notes__quote">
              <p>The car was at the foot of the escalator before our bags were. We were on the lake road by nine.</p>
            </blockquote>
            <p className="m-text-6">Hannah and Joe Whitfield</p>
            <p className="m-text-7">Open top · Lavaux, three days</p>
          </li>
          <li className="m-surface notes__note">
            <blockquote className="notes__quote">
              <p>We changed our minds about Italy at breakfast. By lunch the vignette was on the glass and the route was in the screen.</p>
            </blockquote>
            <p className="m-text-6">Marco Ferrante</p>
            <p className="m-text-7">Grand tourer · Aosta, a day</p>
          </li>
          <li className="m-surface notes__note">
            <blockquote className="notes__quote">
              <p>Snow from Martigny upwards, and four boots and two snowboards in the back. Nobody had to think about any of it.</p>
            </blockquote>
            <p className="m-text-6">The Andersson family</p>
            <p className="m-text-7">All-terrain · Verbier, a week</p>
          </li>
          <li className="m-surface notes__note">
            <blockquote className="notes__quote">
              <p>Silent over the Furka at six in the morning. The charging card worked at every stop, which I did not expect.</p>
            </blockquote>
            <p className="m-text-6">Priya Raman</p>
            <p className="m-text-7">Electric · three passes, a weekend</p>
          </li>
          <li className="m-surface notes__note">
            <blockquote className="notes__quote">
              <p>A flight four hours late, and the same driver still waiting with a coffee. That is the whole review.</p>
            </blockquote>
            <p className="m-text-6">Olivier Dumas</p>
            <p className="m-text-7">Grand tourer · airport, two days</p>
          </li>
          <li className="m-surface notes__note">
            <blockquote className="notes__quote">
              <p>Our driver knew which hairpin to stop at for the photograph. Our daughter still has it as her phone background.</p>
            </blockquote>
            <p className="m-text-6">Grace and Ken Ito</p>
            <p className="m-text-7">With a driver · Grimsel, a day</p>
          </li>
        </ul>
        {" "}
        <span className="notes__road" aria-hidden="true" />
      </div>
    </section>
  );
}
