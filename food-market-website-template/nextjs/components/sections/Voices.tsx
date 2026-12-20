/** voices: an endless row of six quotes overheard at the tables, each with a place and a day (animation: scene:voices) */
export default function Voices() {
  return (
    <section id="voices" className="g-dark" data-8b-section="voices">
      <h2 className="m-text-3 vo-title l-wrap">Overheard at the long tables</h2>
      <div className="vo-viewport">
        <ul className="vo-track" data-8b-items="" data-8b-copies="1 children">
          <li className="vo-quote">
            <blockquote className="m-text-3">“I came for the skewers and stayed for the stranger who gave me half her bao.”</blockquote>
            <p className="m-text-4">Bench 3, a Friday</p>
          </li>
          <li className="vo-quote">
            <blockquote className="m-text-3">“Best car park in the city, and I say that as a traffic warden.”</blockquote>
            <p className="m-text-4">Queue for Luz, a Saturday</p>
          </li>
          <li className="vo-quote">
            <blockquote className="m-text-3">“We had our first date by the churro van. Our wedding dinner too.”</blockquote>
            <p className="m-text-4">The arches, a Sunday</p>
          </li>
          <li className="vo-quote">
            <blockquote className="m-text-3">“The dumpling queue is a social club with a menu at the end.”</blockquote>
            <p className="m-text-4">Steam Room line, a Friday</p>
          </li>
          <li className="vo-quote">
            <blockquote className="m-text-3">“My dog knows the way here better than I do.”</blockquote>
            <p className="m-text-4">Bench 11, a Saturday</p>
          </li>
          <li className="vo-quote">
            <blockquote className="m-text-3">“It smells like six countries at once and somehow they all agree.”</blockquote>
            <p className="m-text-4">Fire Row, a Sunday</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
