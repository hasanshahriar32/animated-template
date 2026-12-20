/** voices: four shopkeeper quotes on boards that travel sideways while the page scrolls (animation: scene:voices) */
export default function Voices() {
  return (
    <section id="voices" data-8b-section="voices">
      <div className="vc-stage-room">
        <div className="vc-stage">
          <h2 className="vc-title m-text-3" data-8b-motion="shade">What the shopkeepers say</h2>
          <ul className="vc-track" data-8b-items="" data-8b-box="voices-track@section">
            <li className="vc-board">
              <p className="vc-shop m-text-6" data-8b-box="voices-shop@section">Quist's Bakery</p>
              <blockquote className="vc-quote">
                <p className="m-text-5">“She spent a morning watching how people walk past before she drew a letter. The new fascia stops them at the door.”</p>
              </blockquote>
              <p className="vc-who m-text-7">Mara Quist, owner · fascia and window lettering</p>
            </li>
            <li className="vc-board">
              <p className="vc-shop m-text-6" data-8b-box="voices-shop@section">Oyelaran Opticians</p>
              <blockquote className="vc-quote">
                <p className="m-text-5">“Nine winters on, the gold in our window still catches the low sun the way it did the day she finished.”</p>
              </blockquote>
              <p className="vc-who m-text-7">Daniel Oyelaran · gilded window</p>
            </li>
            <li className="vc-board">
              <p className="vc-shop m-text-6" data-8b-box="voices-shop@section">The Ashdown wedding</p>
              <blockquote className="vc-quote">
                <p className="m-text-5">“A hundred and forty envelopes, and every guest thought theirs was the only one she wrote.”</p>
              </blockquote>
              <p className="vc-who m-text-7">Priya Ashdown · wedding stationery</p>
            </li>
            <li className="vc-board">
              <p className="vc-shop m-text-6" data-8b-box="voices-shop@section">Stade Ironmongery</p>
              <blockquote className="vc-quote">
                <p className="m-text-5">“We wanted the old sign on the side wall back, not a new one. She found a green we had stopped believing in.”</p>
              </blockquote>
              <p className="vc-who m-text-7">Cath Byrne · ghost-sign restoration</p>
            </li>
          </ul>
        </div>
        <div className="vc-stage-room-space" aria-hidden="true" hidden />
      </div>
    </section>
  );
}
