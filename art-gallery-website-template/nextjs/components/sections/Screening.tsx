/** screening: 3x3 ruled credits grid with a film still in the middle that opens to the full screen (animation: scene:screening) */
export default function Screening() {
  return (
    <section id="screening" data-8b-section="screening" aria-labelledby="screening-title">
      <div className="sc-stage">
        <figure className="sc-still">
          <img src="https://images.unsplash.com/photo-1608234773664-743b2156d136?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8Y2luZW1hdGljJTIwZmlsbSUyMHN0aWxsJTIwbmlnaHR8ZW58MXwwfHx8MTc5MTIzNjM5N3ww&amp;ixlib=rb-4.1.0&amp;auto=format&amp;fit=crop&amp;w=1600&amp;q=60" alt="A woman in a white dress standing on a dark road in the beam of car headlights" width="1600" height="900" loading="lazy" />
        </figure>
        <div className="sc-grid">
          <div className="sc-cell" data-area="tc">
            <h2 className="m-text-4 sc-title" id="screening-title">
              <span>Head</span>
              <span className="m-text-4__b">lights</span>
            </h2>
          </div>
          <div className="sc-cell" data-area="tl">
            <p className="m-text-5">Midnight screening</p>
            <p className="m-text-6">Friday 16 October</p>
          </div>
          <div className="sc-cell" data-area="tr">
            <p className="m-text-5">A film by Lev Aranda</p>
            <p className="m-text-6">2026 · 92 minutes</p>
          </div>
          <div className="sc-cell" data-area="ml">
            <p className="m-text-5">Projection Hall</p>
            <p className="m-text-6">Ground floor</p>
          </div>
          <div className="sc-cell" data-area="mr">
            <p className="m-text-5">Doors 23:30</p>
            <p className="m-text-6">Film at 00:00</p>
          </div>
          <div className="sc-cell" data-area="bl">
            <p className="m-text-3">A woman walks the same country road every night until a car stops. Shot entirely by headlight, with no other lamp on set.</p>
          </div>
          <div className="sc-cell" data-area="bc">
            <a className="m-btn-3" href="#pass">
              <span className="m-btn-3__label">Book a seat</span>
            </a>
          </div>
          <div className="sc-cell" data-area="br">
            <p className="m-text-5">Free with the Night Pass</p>
            <p className="m-text-6">€9 at the door</p>
          </div>
        </div>
      </div>
    </section>
  );
}
