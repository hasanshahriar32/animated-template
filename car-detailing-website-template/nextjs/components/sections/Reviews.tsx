/** reviews: six owner quotes on cards that stand as a descending staircase and level into one row on a sideways track (animation: scene:reviews-stair) */
export default function Reviews() {
  return (
    <section id="reviews" className="reviews" data-8b-section="reviews">
      <div className="reviews__track-wrap">
        <div className="reviews__stage">
          <div className="reviews__head">
            <div className="reviews__head-text">
              <p className="m-cap" data-8b-motion="bracket" data-8b-enter="90%">
                <span className="m-cap__bracket" aria-hidden="true">[</span>
                <span className="m-cap__label">Owners</span>
                <span className="m-cap__bracket" aria-hidden="true">]</span>
              </p>
              <h2 className="m-text-2">Owners, in their words.</h2>
            </div>
            {" "}
            <a className="m-link" href="#contact">
              <span className="m-link__label">Book an inspection</span>
            </a>
          </div>
          <ul className="reviews__track" data-8b-items=":scope > .reviews__card">
            <li className="reviews__card">
              <blockquote>
                <p className="m-text-4 reviews__quote">“I had been told the paint on my 911 was too thin to touch. They measured it, showed me the numbers and found a way. It looks like 1989 again.”</p>
              </blockquote>
              <p className="reviews__who">
                <span className="m-text">Daniel Okafor</span>
                <span className="m-text-3">1989 911 Carrera</span>
              </p>
            </li>
            <li className="reviews__card">
              <blockquote>
                <p className="m-text-4 reviews__quote">“A photo every evening. By Wednesday I could see my reflection in the bonnet; by Friday I could see the street lamps in it.”</p>
              </blockquote>
              <p className="reviews__who">
                <span className="m-text">Hannah Reid</span>
                <span className="m-text-3">2019 Range Rover</span>
              </p>
            </li>
            <li className="reviews__card">
              <blockquote>
                <p className="m-text-4 reviews__quote">“Two years on, the coating still beads like the day I collected it. I wash it every other Sunday and that is all.”</p>
              </blockquote>
              <p className="reviews__who">
                <span className="m-text">Marcus Bell</span>
                <span className="m-text-3">2021 estate, daily driver</span>
              </p>
            </li>
            <li className="reviews__card">
              <blockquote>
                <p className="m-text-4 reviews__quote">“The cabin smelled of nothing when I got it back. No perfume, no gloss on the leather — just clean, which is what I asked for.”</p>
              </blockquote>
              <p className="reviews__who">
                <span className="m-text">Priya Nair</span>
                <span className="m-text-3">2014 Volvo V70</span>
              </p>
            </li>
            <li className="reviews__card">
              <blockquote>
                <p className="m-text-4 reviews__quote">“One car at a time really means it. Nobody else’s car was in the room, and nobody rushed mine.”</p>
              </blockquote>
              <p className="reviews__who">
                <span className="m-text">Tom Hargreaves</span>
                <span className="m-text-3">1972 MGB GT</span>
              </p>
            </li>
            <li className="reviews__card">
              <blockquote>
                <p className="m-text-4 reviews__quote">“They talked me out of the most expensive package. That is why I went back with the second car.”</p>
              </blockquote>
              <p className="reviews__who">
                <span className="m-text">Elena Rossi</span>
                <span className="m-text-3">2018 hatchback</span>
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
