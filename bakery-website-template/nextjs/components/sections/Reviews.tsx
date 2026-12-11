/** reviews: two tilted ribbons of customer quotes, three on each, running as continuous rows (animation: scene:scissor) */
export default function Reviews() {
  return (
    <section id="reviews" data-8b-section="reviews">
      <h2 className="sr-only">What the regulars say</h2>
      <div className="rv__band rv__band--a">
        <div className="rv__track" data-loop="">
          <ul className="rv__row" data-8b-items=":scope > li">
            <li className="m-text-6 rv__quote">
              <span>“The cardamom knot ruined every other bun for me.” <span className="rv__who">Priya, Tuesdays</span></span>
            </li>
            <li className="m-text-6 rv__quote">
              <span>“I order at 11 pm in my pajamas and it’s warm at 7.” <span className="rv__who">Marcus</span></span>
            </li>
            <li className="m-text-6 rv__quote">
              <span>“They know my kid’s name and his cookie.” <span className="rv__who">Dana</span></span>
            </li>
          </ul>
        </div>
      </div>
      <div className="rv__band rv__band--b">
        <div className="rv__track" data-loop="">
          <ul className="rv__row" data-8b-items=":scope > li">
            <li className="m-text-6 rv__quote">
              <span>“The babka did not survive the walk home.” <span className="rv__who">Theo</span></span>
            </li>
            <li className="m-text-6 rv__quote">
              <span>“Best focaccia this side of the river. I checked.” <span className="rv__who">Lou</span></span>
            </li>
            <li className="m-text-6 rv__quote">
              <span>“Our office meetings start on time now.” <span className="rv__who">Ren, office platters</span></span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
