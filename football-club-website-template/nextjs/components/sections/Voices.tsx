/** voices: a looping row of six parent and volunteer quote cards */
export default function Voices() {
  return (
    <section id="voices" data-8b-section="voices" aria-labelledby="voices-title">
      <div className="voices__head">
        <h2 className="m-text-2" id="voices-title" data-8b-motion="shift"><span className="line">From the</span> <span className="line">touchline</span></h2>
      </div>
      <div className="voices__row">
        <ul className="voices__track" data-8b-motion="marquee" data-8b-items=":scope > .voices__card">
          <li className="voices__card">
            <blockquote className="m-text-7 voices__quote">
              <p>“My daughter went from hiding behind my legs to captaining the under 11 girls in two seasons.”</p>
            </blockquote>
            <p className="m-text-4 voices__who">Aisha Rahman</p>
            <p className="m-text-6 voices__role">Parent, under 11 girls</p>
          </li>
          <li className="voices__card">
            <blockquote className="m-text-7 voices__quote">
              <p>“Nobody ever asked if he was good enough. They only asked if he’d brought his shin pads.”</p>
            </blockquote>
            <p className="m-text-4 voices__who">Mark Feeney</p>
            <p className="m-text-6 voices__role">Parent, under 9 reds</p>
          </li>
          <li className="voices__card">
            <blockquote className="m-text-7 voices__quote">
              <p>“I joined at six and now I coach the minis. The clubhouse tea is still terrible.”</p>
            </blockquote>
            <p className="m-text-4 voices__who">Ellis Barker</p>
            <p className="m-text-6 voices__role">Former player, Mini Colts coach</p>
          </li>
          <li className="voices__card">
            <blockquote className="m-text-7 voices__quote">
              <p>“Equal minutes sounded soft to me. Then I watched every kid on that pitch get better.”</p>
            </blockquote>
            <p className="m-text-4 voices__who">Joanne Whitaker</p>
            <p className="m-text-6 voices__role">Parent, under 12 blues</p>
          </li>
          <li className="voices__card">
            <blockquote className="m-text-7 voices__quote">
              <p>“The best Saturday mornings of my week, and I’m only the one who washes the bibs.”</p>
            </blockquote>
            <p className="m-text-4 voices__who">Priya Shah</p>
            <p className="m-text-6 voices__role">Volunteer kit manager</p>
          </li>
          <li className="voices__card">
            <blockquote className="m-text-7 voices__quote">
              <p>“They lent us boots on day one and never once made it awkward.”</p>
            </blockquote>
            <p className="m-text-4 voices__who">Daniel Okoro</p>
            <p className="m-text-6 voices__role">Parent, under 7 Mini Colts</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
