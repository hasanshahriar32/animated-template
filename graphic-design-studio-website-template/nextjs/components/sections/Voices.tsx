/** voices: three client quotes with name and business */
export default function Voices() {
  return (
    <section id="voices" data-8b-section="voices" className="voices">
      <h2 className="m-text-2 voices__title" data-8b-motion="register">said over the proofs</h2>
      <ul className="voices__list" data-8b-items=":scope > .voices__item">
        <li className="voices__item">
          <blockquote>
            <p className="m-text-4 voices__quote" data-8b-motion="register">“They talked us out of a gradient and into a second ink. Best decision of the whole rebrand.”</p>
          </blockquote>
          <p className="m-text-3 voices__credit" data-8b-motion="feed" data-8b-items=":scope > *">
            <span>Mara Lind</span>
            <span>Harbour Bakery</span>
          </p>
        </li>
        <li className="voices__item">
          <blockquote>
            <p className="m-text-4 voices__quote" data-8b-motion="register">“Our posters went missing from bus shelters within a week. We decided to take that as a compliment.”</p>
          </blockquote>
          <p className="m-text-3 voices__credit" data-8b-motion="feed" data-8b-items=":scope > *">
            <span>Sem Achterberg</span>
            <span>Low Tide Jazz</span>
          </p>
        </li>
        <li className="voices__item">
          <blockquote>
            <p className="m-text-4 voices__quote" data-8b-motion="register">“The catalogue finally looks like the rivers it is about: a bit muddy, very alive.”</p>
          </blockquote>
          <p className="m-text-3 voices__credit" data-8b-motion="feed" data-8b-items=":scope > *">
            <span>Noor Haddad</span>
            <span>Atlas of Small Rivers</span>
          </p>
        </li>
      </ul>
    </section>
  );
}
